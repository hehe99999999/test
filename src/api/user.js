import { request } from './client'

/** 用户资料：GET /user/profile → { name, studentId, gender, phone, unit, unitCode } */
export function fetchProfile() {
  return request('/user/profile')
}

/** 修改资料：PUT /user/profile，只提交需要改的字段 */
export function saveProfile(patch) {
  return request('/user/profile', { method: 'PUT', body: patch })
}

/** 上传头像：POST /user/avatar（multipart）→ { url } */
export function uploadAvatar(file) {
  const form = new FormData()
  form.append('file', file)
  return request('/user/avatar', { method: 'POST', body: form })
}

/** 修改密码：POST /user/password → {} */
export function changePassword(payload) {
  return request('/user/password', { method: 'POST', body: payload })
}

/** 发送找回密码验证码：POST /user/password/code → { ttl } */
export function sendResetCode(phone) {
  return request('/user/password/code', { method: 'POST', body: { phone } })
}

/** 重置密码：POST /user/password/reset → {} */
export function resetPassword(payload) {
  return request('/user/password/reset', { method: 'POST', body: payload })
}

/** 注销账号：DELETE /user → {} */
export function deactivateAccount() {
  return request('/user', { method: 'DELETE' })
}

/** 读取设置：GET /user/settings → { language } */
export function fetchSettings() {
  return request('/user/settings')
}

/** 修改设置（语言）：PUT /user/settings → { language } */
export function updateSettings(patch) {
  return request('/user/settings', { method: 'PUT', body: patch })
}
