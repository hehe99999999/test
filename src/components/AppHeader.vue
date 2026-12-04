<script setup>
import { ArrowDown } from '@element-plus/icons-vue'
import { useAvatar } from '@/composables/useAvatar'
import { useProfile } from '@/composables/useProfile'

const { avatar } = useAvatar()
const { profile } = useProfile()
</script>

<template>
  <header class="top-bar">
    <div class="logo">重庆理工大学(学生)</div>

    <div class="top-right">
      <span class="invite">输入邀请码</span>

      <router-link class="user-info" to="/account" title="账号管理">
        <img :src="avatar" class="avatar-img" alt="头像">
        <span>{{ profile.name }}</span>
        <el-icon class="user-chevron"><ArrowDown /></el-icon>
      </router-link>
    </div>
  </header>
</template>
