import { ref } from 'vue'
import { fetchMenus } from '@/api/menu'
import { menuItems } from '@/data/menu'
import router from '@/router'

/**
 * 侧边栏菜单：先用本地配置渲染（首屏不闪），再从接口刷新。
 * 如果后端返回的菜单里有当前路由表不存在的地址，直接过滤掉，避免点进 404。
 */
const menus = ref(menuItems)
const error = ref('')
let loaded = false

function isRoutable(path) {
  try {
    return router.resolve(path).matched.length > 0
  } catch {
    return false
  }
}

export function useMenu() {
  async function loadMenus({ force = false } = {}) {
    if (loaded && !force) return
    try {
      const items = await fetchMenus()
      if (Array.isArray(items) && items.length) {
        const valid = items.filter(
          (item) => item && item.key && item.title && item.path && isRoutable(item.path)
        )
        if (valid.length) menus.value = valid
      }
      loaded = true
    } catch (err) {
      error.value = err?.message || '菜单加载失败，已使用本地配置'
    }
  }

  return { menus, error, loadMenus }
}
