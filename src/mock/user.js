/**
 * 用户相关接口的本地实现。
 * 每个 handler 返回后端风格的响应信封：
 *   成功 { code: 200, msg: '获取成功', data: {...} }
 *   失败 { code: 401, msg: '旧密码错误！', data: null }
 * 由 src/api/client.js 统一拆信封：成功取 data，失败抛 ApiError(msg)。
 */
import { getDb, patchDb } from './db'

const ok = (data = {}, msg = '获取成功') => ({ code: 200, msg, data })
const fail = (code, msg) => ({ code, msg, data: null })

/** 演示用验证码，和真实短信验证码一样的 6 位数字 */
const DEMO_SMS_CODE = '123456'

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (event) => resolve(event.target.result)
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsDataURL(file)
  })
}

/**
 * 演示用故障开关：在浏览器控制台执行
 *   localStorage.setItem('mock-fail', 'profile')
 * 下一次读取资料会返回 code 500，用来观察错误态与「重试」按钮；
 * 删除该键（localStorage.removeItem('mock-fail')）即恢复。
 */
function mockFail(target) {
  try {
    return localStorage.getItem('mock-fail') === target
  } catch {
    return false
  }
}

export const userMockRoutes = {
  'GET /user/profile': async () => {
    if (mockFail('profile')) return fail(500, '服务器开小差了（演示错误）')
    return ok(getDb().profile)
  },

  'PUT /user/profile': async (patch = {}) => {
    const hasGender = Object.prototype.hasOwnProperty.call(patch, 'gender')
    if (hasGender && !['male', 'female'].includes(patch.gender)) {
      return fail(422, '性别取值不合法')
    }

    const hasPhone = Object.prototype.hasOwnProperty.call(patch, 'phone')
    if (hasPhone && !/^[0-9*]{7,}$/.test(String(patch.phone))) {
      return fail(422, '手机号格式不正确')
    }

    const next = patchDb({ profile: patch }).profile
    return ok(next, '保存成功')
  },

  'POST /user/avatar': async (form) => {
    const file = form && typeof form.get === 'function' ? form.get('file') : null
    if (!file) return fail(422, '没有收到图片文件')
    if (!String(file.type || '').startsWith('image/')) return fail(415, '只能上传图片文件')
    if (file.size > 5 * 1024 * 1024) return fail(413, '图片不能超过 5MB')

    const url = await readAsDataURL(file)
    // 真实后端这里会返回 OSS/静态资源地址；mock 直接把 dataURL 当 URL 用
    return ok({ url }, '上传成功')
  },

  'POST /user/password': async (payload = {}) => {
    const oldPassword = String(payload.oldPassword || '')
    const newPassword = String(payload.newPassword || '')

    if (!oldPassword || !newPassword) return fail(400, '密码不能为空！')
    if (oldPassword === newPassword) return fail(400, '新密码不能与旧密码相同！')
    // 演示错误分支：旧密码填 wrong 时返回 401，用来验证后端的失败提示
    if (oldPassword === 'wrong') return fail(401, '旧密码错误！')

    return ok({}, '密码修改成功')
  },

  'POST /user/password/code': async ({ phone } = {}) => {
    if (!phone) return fail(422, '手机号不能为空')
    return ok({ ttl: 60, hint: DEMO_SMS_CODE }, '验证码已发送')
  },

  'POST /user/password/reset': async ({ code } = {}) => {
    if (String(code || '').trim() !== DEMO_SMS_CODE) return fail(400, '验证码错误！')
    return ok({}, '密码重置成功')
  },

  'DELETE /user': async () => {
    patchDb({ deactivated: true })
    return ok({}, '注销成功')
  },

  'GET /user/settings': async () => ok(getDb().settings),

  'PUT /user/settings': async (patch = {}) => {
    const language = patch.language
    if (language !== undefined && !['zh', 'en'].includes(language)) {
      return fail(422, '语言取值不合法')
    }
    return ok(patchDb({ settings: patch }).settings, '保存成功')
  }
}
