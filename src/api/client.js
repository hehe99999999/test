/**
 * 统一请求入口
 *
 * 约定（与常见后端一致，HTTP 状态码不决定成败）：
 *   成功：{ code: 200, msg: '获取成功', data: {...} }
 *   失败：{ code: 401, msg: '旧密码错误！', data: null }
 */

/** 视为成功的业务码 */
const SUCCESS_CODES = new Set(['200', '0'])

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false'
const IS_DEV = import.meta.env.DEV

export const isMockMode = () => USE_MOCK

export class ApiError extends Error {
  constructor(message, { code = 'UNKNOWN', status = 0, payload } = {}) {
    super(message)
    this.name = 'ApiError'
    /** 后端业务码，可能为数字或字符串 */
    this.code = code
    /** HTTP 状态码；业务错误返回 200 时这里仍是 200 */
    this.status = status
    this.payload = payload
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** 模拟真实网络抖动，让 loading 状态在界面上看得见 */
const mockLatency = () => 180 + Math.floor(Math.random() * 220)

const normalizeCode = (code) => String(code ?? '').trim()

let mockRoutesPromise = null
function loadMockRoutes() {
  if (!mockRoutesPromise) {
    mockRoutesPromise = import('@/mock/index.js').then((mod) => mod.mockRoutes)
  }
  return mockRoutesPromise
}

/**
 * 拆信封：成功返回 data，失败抛 ApiError。
 * @param {{ code?: any, msg?: string, message?: string, data?: any }} body
 * @param {number} httpStatus
 */
function unwrap(body, httpStatus = 0) {
  // 不是标准信封（例如直接返回数组或字符串）就原样返回，方便对接不规范的接口
  if (!body || typeof body !== 'object' || body.code === undefined) return body

  const code = normalizeCode(body.code)
  if (SUCCESS_CODES.has(code)) return body.data

  throw new ApiError(body.msg || body.message || `请求失败（code: ${body.code}）`, {
    code: body.code,
    status: httpStatus,
    payload: body
  })
}

/**
 * @param {string} path 形如 '/user/profile'
 * @param {{ method?: string, body?: any, headers?: Record<string,string> }} [options]
 */
export async function request(path, { method = 'GET', body, headers } = {}) {
  const verb = method.toUpperCase()
  const startedAt = Date.now()

  if (USE_MOCK) {
    const routes = await loadMockRoutes()
    const handler = routes[`${verb} ${path}`]
    if (!handler) {
      throw new ApiError(`mock 未实现接口：${verb} ${path}`, { code: 404, status: 404 })
    }

    await sleep(mockLatency())
    const envelope = await handler(body)

    if (IS_DEV) {
      console.debug(`[mock] ${verb} ${path} ${Date.now() - startedAt}ms`, envelope)
    }
    return unwrap(envelope, 200)
  }

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData
  const response = await fetch(`${BASE_URL}${path}`, {
    method: verb,
    headers: isFormData ? headers : { 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body)
  })

  const payload = await response.json().catch(() => null)

  if (IS_DEV) {
    console.debug(`[api] ${verb} ${path} HTTP ${response.status} ${Date.now() - startedAt}ms`, payload)
  }

  // 有业务码就按业务码判断，否则退回 HTTP 状态码
  if (payload && typeof payload === 'object' && payload.code !== undefined) {
    return unwrap(payload, response.status)
  }

  if (!response.ok) {
    throw new ApiError(`请求失败（HTTP ${response.status}）`, {
      code: response.status,
      status: response.status,
      payload
    })
  }

  return payload ? payload.data : undefined
}
