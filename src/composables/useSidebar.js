import { computed, ref } from 'vue'

/** 侧边栏折叠状态：升级点之一，刷新后保持用户上一次的选择 */
const STORAGE_KEY = 'sidebarCollapsed'

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

const collapsed = ref(readStored())

export function useSidebar() {
  function toggleSidebar() {
    collapsed.value = !collapsed.value
    try {
      localStorage.setItem(STORAGE_KEY, collapsed.value ? '1' : '0')
    } catch {
    }
  }

  return {
    collapsed: computed(() => collapsed.value),
    toggleSidebar
  }
}
