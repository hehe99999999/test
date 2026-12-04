/**
 * mock 数据路由表
 */
import { menuMockRoutes } from './menu'
import { userMockRoutes } from './user'

/** key 为 "METHOD /path"，与 src/api 里的调用一一对应 */
export const mockRoutes = {
  ...userMockRoutes,
  ...menuMockRoutes
}
