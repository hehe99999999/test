import { computed, ref } from 'vue'
import { DEFAULT_AVATAR } from '@/data/profile'

const STORAGE_KEY = 'userAvatar'

function readStoredAvatar() {
  try {
    return localStorage.getItem(STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

/**
 * 模块级单例：顶栏、侧边栏、账号管理页共享同一份头像状态。
 * 原版靠 iframe + postMessage 在两份 DOM 之间同步，引入路由后同处一棵组件树，
 * 直接共享响应式状态即可，少一次消息传递。
 */
const avatarUrl = ref(readStoredAvatar() || DEFAULT_AVATAR)

export function setAvatar(url) {
  avatarUrl.value = url || DEFAULT_AVATAR
  try {
    localStorage.setItem(STORAGE_KEY, avatarUrl.value)
  } catch {
    // 浏览器禁用存储或容量不足时忽略：内存态已更新，界面依然同步
  }
}

export function useAvatar() {
  return {
    avatar: computed(() => avatarUrl.value),
    setAvatar
  }
}
