import { readonly, ref } from 'vue'

const DEFAULT_MESSAGE = '操作提示'
const DEFAULT_DURATION = 2500

const message = ref(DEFAULT_MESSAGE)
const visible = ref(false)
let hideTimer = null

/**
 * 全局轻提示。
 * 原版在 iframe 内部自己维护一份 toast；改成路由后由 MainLayout 统一挂载一次，
 * 任何页面调用 showToast() 都会复用同一个 DOM 节点。
 */
export function showToast(text = DEFAULT_MESSAGE, duration = DEFAULT_DURATION) {
  message.value = text
  visible.value = true
  if (hideTimer) clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    visible.value = false
    hideTimer = null
  }, duration)
}

export function useToast() {
  return {
    toastMessage: readonly(message),
    toastVisible: readonly(visible),
    showToast
  }
}
