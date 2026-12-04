import { request } from './client'

/** 侧边栏菜单：GET /menu → { items: [{ key, title, path, icon }] } */
export async function fetchMenus() {
  const data = await request('/menu')
  return data?.items ?? []
}
