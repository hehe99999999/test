import { menuItems } from '@/data/menu'

/** 菜单下发：真实系统里菜单通常由后端按角色返回，这里用同一份配置模拟 */
export const menuMockRoutes = {
  'GET /menu': async () => ({ code: 200, msg: '获取成功', data: { items: menuItems } })
}
