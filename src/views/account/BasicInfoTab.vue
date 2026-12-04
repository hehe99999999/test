<script setup>
import { onMounted, ref } from 'vue'
import { useProfile } from '@/composables/useProfile'
import { useToast } from '@/composables/useToast'

const { profile, loading, saving, error, load, update } = useProfile()
const { showToast } = useToast()

const gender = ref(profile.gender)

onMounted(async () => {
  await load({ force: true })
  gender.value = profile.gender
})

async function retry() {
  await load({ force: true })
  gender.value = profile.gender
}

async function onGenderChange(value) {
  try {
    await update({ gender: value })
    showToast('性别已保存')
  } catch (err) {
    gender.value = profile.gender
    showToast(err?.message || '保存失败，请稍后重试')
  }
}
</script>

<template>
  <div class="tab-panel">
    <!-- 加载失败：给出原因和重试入口 -->
    <div v-if="error" class="state-block state-error">
      <p class="state-text">{{ error }}</p>
      <button class="btn-primary" @click="retry">重试</button>
    </div>

    <!-- 加载中：骨架屏 -->
    <div v-else-if="loading" class="state-block">
      <el-skeleton :rows="4" animated />
    </div>

    <template v-else>
      <div class="form-row">
        <label>姓名</label><span>{{ profile.name }}</span>
      </div>

      <div class="form-row">
        <label>id</label><span>{{ profile.studentId }}</span>
      </div>

      <div class="form-row">
        <label>性别</label>
        <el-radio-group
          v-model="gender"
          class="radio-group"
          :disabled="saving"
          @change="onGenderChange"
        >
          <el-radio value="male">男</el-radio>
          <el-radio value="female">女</el-radio>
        </el-radio-group>
        <span v-if="saving" class="field-hint">保存中…</span>
      </div>

      <div class="form-row">
        <label>手机号</label>
        <span>
          {{ profile.phone }}
          <a href="javascript:void(0)" class="modify-link">修改</a>
        </span>
      </div>

      <div class="form-row">
        <label>单位</label>
        <a href="javascript:void(0)" class="modify-link">+ 添加单位</a>
      </div>

      <div class="unit-list">
        <div class="unit-item">
          <div class="unit-name">{{ profile.unit }}</div>
          <div class="unit-desc">{{ profile.unitCode }}</div>
        </div>
      </div>
    </template>
  </div>
</template>
