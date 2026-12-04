/**
 * Mock 的"数据库"：内存对象 + localStorage 持久化，
 * 这样刷新页面后修改过的资料 / 语言仍然在，演示效果更接近真实后端。
 */
import { profile as seedProfile } from '@/data/profile'

const STORAGE_KEY = 'mock-db-v1'

const seed = {
  profile: { ...seedProfile },
  settings: { language: 'zh' },
  deactivated: false
}

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return clone(seed)
    const saved = JSON.parse(raw)
    return {
      profile: { ...seed.profile, ...(saved.profile || {}) },
      settings: { ...seed.settings, ...(saved.settings || {}) },
      deactivated: Boolean(saved.deactivated)
    }
  } catch {
    return clone(seed)
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

let db = read()

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  } catch {
    // 存储不可用或超限时退化为纯内存，不影响功能
  }
}

export function getDb() {
  return db
}

export function patchDb(patch) {
  db = {
    ...db,
    ...patch,
    profile: { ...db.profile, ...(patch.profile || {}) },
    settings: { ...db.settings, ...(patch.settings || {}) }
  }
  persist()
  return db
}

/** 仅供演示/调试：重置 mock 数据 */
export function resetDb() {
  db = clone(seed)
  persist()
  return db
}
