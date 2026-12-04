<script setup>
import { ref } from 'vue'
import { changePassword } from '@/api/user'
import { useToast } from '@/composables/useToast'

const { showToast } = useToast()

const oldPwd = ref('')
const newPwd = ref('')
const confirmPwd = ref('')
const submitting = ref(false)

/**
 *   1. 密码不能为空！
 *   2. 新密码不能与旧密码相同！
 *   3. 两次输入的新密码不一致！
 *   4. 密码修改成功！
 * 前三步是纯前端判断（省一次请求），通过后交给接口，失败提示来自服务端错误码。
 */
async function modifyPassword() {
  if (submitting.value) return

  const oldPassword = oldPwd.value
  const newPassword = newPwd.value
  const confirmPassword = confirmPwd.value

  if (!oldPassword || !newPassword || !confirmPassword) return showToast('密码不能为空！')
  if (oldPassword === newPassword) return showToast('新密码不能与旧密码相同！')
  if (newPassword !== confirmPassword) return showToast('两次输入的新密码不一致！')

  submitting.value = true
  try {
    await changePassword({ oldPassword, newPassword })
    showToast('密码修改成功！')
    oldPwd.value = ''
    newPwd.value = ''
    confirmPwd.value = ''
  } catch (err) {
    showToast(err?.message || '密码修改失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="tab-panel">
    <div class="pwd-form">
      <div class="input-group">
        <label>旧密码：</label>
        <el-input v-model="oldPwd" type="password" placeholder="请输入旧密码" />
      </div>

      <div class="input-group">
        <label>新密码：</label>
        <el-input v-model="newPwd" type="password" placeholder="请输入新密码" />
      </div>

      <div class="input-group">
        <label>确认新密码：</label>
        <el-input v-model="confirmPwd" type="password" placeholder="请再次输入新密码" />
      </div>

      <div class="pwd-actions">
        <button class="btn-primary" :disabled="submitting" @click="modifyPassword">
          {{ submitting ? '提交中…' : '确认修改' }}
        </button>
        <router-link to="/account/forgot">忘记密码？</router-link>
      </div>
    </div>
  </div>
</template>
