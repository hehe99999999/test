/**
 * 新增一个模块只需要在这里加一项：
 *   { key: 'exam', title: '考试', path: '/exam', icon: '/resource/考试.png' }
 * 侧边栏、路由表、面包屑、页面标题会同时生效，不需要改任何模板。
 */
export const menuItems = [
  { key: 'home', title: '首页', path: '/home', icon: '/resource/首页.png' },
  { key: 'common', title: '常用', path: '/common', icon: '/resource/常用.png' },
  { key: 'apps', title: '应用中心', path: '/apps', icon: '/resource/应用中心.png' },
  { key: 'courses', title: '课程', path: '/courses', icon: '/resource/课程.png' },
  { key: 'micro-major', title: '微专业报名', path: '/micro-major', icon: '/resource/微专业报名.png' },
  { key: 'notes', title: '笔记', path: '/notes', icon: '/resource/笔记.png' },
  { key: 'cloud', title: '云盘', path: '/cloud', icon: '/resource/云盘.png' }
]

export const DEFAULT_HOME_PATH = menuItems[0].path
