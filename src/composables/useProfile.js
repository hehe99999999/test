import { reactive, readonly, ref } from 'vue'
import { fetchProfile, saveProfile } from '@/api/user'
import { profile as seedProfile } from '@/data/profile'

/**
 * 用户资料共享状态（模块级单例）。
 * 初值用 data/profile.js 的种子数据，保证首屏顶栏立即有内容；
 * 随后从接口刷新，加载失败时保留种子数据并提供重试。
 */
const data = reactive({ ...seedProfile })
const loading = ref(false)
const saving = ref(false)
const error = ref('')
let loaded = false

export function useProfile() {
  async function load({ force = false } = {}) {
    if (loading.value) return
    if (loaded && !force) return

    loading.value = true
    error.value = ''
    try {
      const next = await fetchProfile()
      Object.assign(data, next)
      loaded = true
    } catch (err) {
      error.value = err?.message || '资料加载失败，请稍后重试'
      // 保留种子数据，页面仍然可用
    } finally {
      loading.value = false
    }
  }

  /**
   */
  async function update(patch) {
    const previous = { ...data }
    Object.assign(data, patch)
    saving.value = true
    try {
      const next = await saveProfile(patch)
      Object.assign(data, next)
      return next
    } catch (err) {
      Object.assign(data, previous)
      throw err
    } finally {
      saving.value = false
    }
  }

  return {
    profile: data,
    loading: readonly(loading),
    saving: readonly(saving),
    error: readonly(error),
    load,
    update
  }
}
