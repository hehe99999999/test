<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchSettings, updateSettings } from '@/api/user'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const { showToast } = useToast()

const selectedLang = ref('zh')
const saving = ref(false)

onMounted(async () => {
  // 读取已保存的语言，读不到就保持默认"简体中文"
  try {
    const settings = await fetchSettings()
    if (settings && ['zh', 'en'].includes(settings.language)) {
      selectedLang.value = settings.language
    }
  } catch {
  }
})

/** 与原版一致，保存后回到「基本资料」 */
async function saveLanguage() {
  if (saving.value) return
  saving.value = true
  try {
    await updateSettings({ language: selectedLang.value })
    showToast(selectedLang.value === 'en' ? 'Language switched to English!' : '语言已切换！')
    router.push('/account/basic')
  } catch (err) {
    showToast(err?.message || '保存失败，请稍后重试')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="tab-panel">
    <div class="language-selector">
      <h3>选择语言</h3>

      <el-radio-group v-model="selectedLang" class="language-options">
        <el-radio value="zh" class="lang-option">简体中文</el-radio>
        <el-radio value="en" class="lang-option">English</el-radio>
      </el-radio-group>

      <button class="btn-primary" style="margin-top: 20px;" :disabled="saving" @click="saveLanguage">
        {{ saving ? '保存中…' : '保存并切换' }}
      </button>
    </div>
  </div>
</template>
