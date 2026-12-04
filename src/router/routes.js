import { DEFAULT_HOME_PATH, menuItems } from '@/data/menu'

/** 账号管理页的 Tab 配置：既用于页签导航，也用于生成子路由 */
export const accountTabs = [
  { key: 'basic', label: '基本资料', component: () => import('@/views/account/BasicInfoTab.vue') },
  { key: 'avatar', label: '修改头像', component: () => import('@/views/account/AvatarTab.vue') },
  { key: 'password', label: '密码管理', component: () => import('@/views/account/PasswordTab.vue') },
  { key: 'deactivate', label: '注销账号', component: () => import('@/views/account/DeactivateTab.vue') },
  { key: 'language', label: '语言', component: () => import('@/views/account/LanguageTab.vue') }
].map((tab) => ({
  ...tab,
  path: `/account/${tab.key}`,
  name: `account-${tab.key}`
}))

/**
 * 忘记密码是独立页面，不挂在 Tab 导航里
 */
const forgotPasswordRoute = {
  path: 'forgot',
  name: 'account-forgot',
  component: () => import('@/views/account/ForgotPasswordTab.vue'),
  meta: { title: '找回密码' }
}

/** 一级菜单页：全部复用同一个占位页组件
 * 7 个菜单复用同一个 PlaceholderView
 * 标题取自路由 meta */
const menuRoutes = menuItems.map((item) => ({
  path: item.path.replace(/^\//, ''),
  name: `page-${item.key}`,
  component: () => import('@/views/PlaceholderView.vue'),
  meta: { title: item.title, menuKey: item.key }
}))

export const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: DEFAULT_HOME_PATH,
    children: [
      ...menuRoutes,
      {
        path: 'account',
        component: () => import('@/views/AccountView.vue'),
        redirect: accountTabs[0].path,
        meta: { title: '账号管理' },
        children: [
          ...accountTabs.map((tab) => ({
            path: tab.key,
            name: tab.name,
            component: tab.component,
            meta: { title: tab.label }
          })),
          forgotPasswordRoute
        ]
      },
      {
        path: ':pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/views/NotFoundView.vue'),
        meta: { title: '页面不存在' }
      }
    ]
  }
]
