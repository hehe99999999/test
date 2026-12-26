import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AccountView from '../components/AccountView.vue'
import PlaceholderPage from '../components/PlaceholderPage.vue'

const routes = [
  {
    path: '/',
    component: HomeView,
    children: [
      // 默认首页
      { path: '', name: 'home', component: PlaceholderPage, props: { title: '首页' } },
      // 账号管理
      { path: 'account', name: 'account', component: AccountView },
      // 其余菜单统一走占位页
      { path: 'common', name: 'common', component: PlaceholderPage, props: { title: '常用' } },
      { path: 'apps', name: 'apps', component: PlaceholderPage, props: { title: '应用中心' } },
      { path: 'courses', name: 'courses', component: PlaceholderPage, props: { title: '课程' } },
      { path: 'micro', name: 'micro', component: PlaceholderPage, props: { title: '微专业报名' } },
      { path: 'notes', name: 'notes', component: PlaceholderPage, props: { title: '笔记' } },
      { path: 'cloud', name: 'cloud', component: PlaceholderPage, props: { title: '云盘' } }
    ]
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
