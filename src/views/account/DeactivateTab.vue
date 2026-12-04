<script setup>
import { ref } from 'vue'
import { WarningFilled } from '@element-plus/icons-vue'
import { deactivateAccount } from '@/api/user'
import { useToast } from '@/composables/useToast'

const { showToast } = useToast()

const modalVisible = ref(false)
const submitting = ref(false)

function openModal() {
  modalVisible.value = true
}

function closeModal() {
  if (submitting.value) return
  modalVisible.value = false
}

async function confirmDeactivate() {
  if (submitting.value) return
  submitting.value = true
  try {
    await deactivateAccount()
    showToast('账号已注销 (演示)')
    modalVisible.value = false
  } catch (err) {
    showToast(err?.message || '注销失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="tab-panel">
    <div class="danger-zone">
      <h3><el-icon><WarningFilled /></el-icon> 危险操作</h3>
      <p>注销账号后，您的所有数据将被清空且无法恢复，请谨慎操作。</p>
      <button class="btn-danger" @click="openModal">注销账号</button>
    </div>

    <!-- 注销二次确认弹窗 -->
    <el-dialog
      v-model="modalVisible"
      title="二次确认"
      width="400px"
      align-center
      append-to-body
      class="deactivate-dialog"
    >
      <p class="dialog-message">确定要注销当前账号吗？此操作不可逆！</p>
      <template #footer>
        <div class="modal-actions">
          <button class="btn-secondary" :disabled="submitting" @click="closeModal">取消</button>
          <button class="btn-danger" :disabled="submitting" @click="confirmDeactivate">
            {{ submitting ? '注销中…' : '确定注销' }}
          </button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
