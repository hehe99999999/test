<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { resetPassword, sendResetCode } from '@/api/user'
import { useProfile } from '@/composables/useProfile'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const { profile } = useProfile()
const { showToast } = useToast()

const verificationCode = ref('')
const sending = ref(false)
const submitting = ref(false)
const countdown = ref(0)
let countdownTimer = null

const codeButtonText = computed(() => {
  if (sending.value) return '发送中…'
  if (countdown.value > 0) return `${countdown.value}s 后重发`
  return '获取验证码'
})

async function sendCode() {
  if (sending.value || countdown.value > 0) return
  sending.value = true
  try {
    const { ttl, hint } = await sendResetCode(profile.phone)
    showToast(`验证码已发送（演示验证码：${hint}）`)
    startCountdown(ttl || 60)
  } catch (err) {
    showToast(err?.message || '验证码发送失败，请稍后重试')
  } finally {
    sending.value = false
  }
}

function startCountdown(seconds) {
  countdown.value = seconds
  if (countdownTimer) clearInterval(countdownTimer)
  countdownTimer = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) {
      clearInterval(countdownTimer)
      countdownTimer = null
    }
  }, 1000)
}

async function submitReset() {
  if (submitting.value) return
  if (!verificationCode.value.trim()) return showToast('请输入验证码')

  submitting.value = true
  try {
    await resetPassword({ code: verificationCode.value })
    showToast('密码已重置！')
    router.push('/account/password')
  } catch (err) {
    showToast(err?.message || '重置失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}

/** 原版点「返回」回到密码管理 Tab，这里用路由返回同一个页面 */
function backToPassword() {
  router.push('/account/password')
}

onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})
</script>

<template>
  <div class="tab-panel">
    <div class="pwd-form">
      <h3>找回密码</h3>

      <div class="input-group">
        <label>手机号：</label>
        <input type="text" :value="profile.phone" disabled>
      </div>

      <div class="input-group">
        <label>验证码：</label>
        <input v-model="verificationCode" type="text" placeholder="模拟验证码">
        <button
          class="btn-secondary code-btn"
          :disabled="sending || countdown > 0"
          @click="sendCode"
        >{{ codeButtonText }}</button>
      </div>

      <div class="pwd-actions">
        <button class="btn-primary" :disabled="submitting" @click="submitReset">
          {{ submitting ? '提交中…' : '重置密码' }}
        </button>
        <button class="btn-secondary" @click="backToPassword">返回</button>
      </div>
    </div>
  </div>
</template>
