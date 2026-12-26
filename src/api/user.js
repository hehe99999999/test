import request from './request'

export const getProfile = () => request.get('/user/profile')
export const updatePassword = (data) => request.post('/user/password', data)
export const saveAvatarApi = (avatarUrl) => request.post('/user/avatar', { avatarUrl })
export const deactivateAccount = () => request.post('/user/deactivate')
export const switchLanguage = (lang) => request.post('/user/language', { lang })
export const resetPassword = (code) => request.post('/user/reset-password', { code })
