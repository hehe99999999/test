import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'

const APP_TITLE = '个人空间'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // 前进/后退恢复原滚动位置，普通跳转回到顶部
  scrollBehavior: (to, from, savedPosition) => savedPosition || { top: 0, left: 0 }
})

// 统一由路由驱动页面标题（如「密码管理 - 个人空间」）
router.afterEach((to) => {
  const title = to.meta && to.meta.title
  document.title = title ? `${title} - ${APP_TITLE}` : APP_TITLE
})

export default router
