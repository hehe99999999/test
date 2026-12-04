<script setup>
import { ref } from 'vue'
import { uploadAvatar } from '@/api/user'
import { useAvatar } from '@/composables/useAvatar'
import { useToast } from '@/composables/useToast'

const { avatar, setAvatar } = useAvatar()
const { showToast } = useToast()

const avatarUpload = ref(null)
// 预览态先独立保存，点「保存头像」才上传并写回全局头像
const avatarPreview = ref(avatar.value)
const selectedFile = ref(null)
const uploading = ref(false)

function chooseAvatar() {
  avatarUpload.value?.click()
}

function onAvatarChange(event) {
  const file = event.target.files && event.target.files[0]
  if (!file) return

  selectedFile.value = file
  const reader = new FileReader()
  reader.onload = (loadEvent) => {
    avatarPreview.value = loadEvent.target.result
  }
  reader.readAsDataURL(file)
}

async function saveAvatar() {
  if (uploading.value) return
  uploading.value = true
  try {
    if (selectedFile.value) {
      // 走了真实的「上传」流程：mock 会校验类型/大小并返回一个地址
      const { url } = await uploadAvatar(selectedFile.value)
      setAvatar(url)
      avatarPreview.value = url
      selectedFile.value = null
    } else {
      setAvatar(avatarPreview.value)
    }
    showToast('头像保存成功！')
  } catch (err) {
    showToast(err?.message || '头像上传失败，请稍后重试')
  } finally {
    uploading.value = false
  }
}
</script>

<template>
  <div class="tab-panel">
    <div class="avatar-container">
      <img :src="avatarPreview" class="avatar-preview" alt="头像预览">

      <input
        ref="avatarUpload"
        type="file"
        accept="image/*"
        style="display: none;"
        @change="onAvatarChange"
      >

      <button class="btn-primary" :disabled="uploading" @click="chooseAvatar">选择图片</button>
      <button class="btn-primary" :disabled="uploading" @click="saveAvatar">
        {{ uploading ? '上传中…' : '保存头像' }}
      </button>
    </div>
  </div>
</template>
