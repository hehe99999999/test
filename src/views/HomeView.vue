<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowDown, DArrowLeft } from '@element-plus/icons-vue'
import { menuItems } from '../data/menu'

const DEFAULT_AVATAR = '/resource/头像.png'
const route = useRoute()
const router = useRouter()

const collapsed = ref(false)
const avatar = ref(DEFAULT_AVATAR)

// 根据当前路由匹配菜单标题，用于高亮
const activeMenu = computed(() => {
  const item = menuItems.find(m => m.path === route.path)
  return item ? item.title : ''
})
// 面包屑：账号页显示"账号管理"，其余显示菜单标题
const breadcrumbText = computed(() => {
  if (route.name === 'account') return '账号管理'
  return menuItems.find(m => m.path === route.path)?.title || '首页'
})

function toggleSidebar() {
  collapsed.value = !collapsed.value
}

function changeTab(item) {
  router.push(item.path)
}

function handleMessage(event) {
  if (event.data?.type === 'AVATAR_UPDATED') {
    avatar.value = event.data.avatarUrl
    localStorage.setItem('userAvatar', event.data.avatarUrl)
  }
}

onMounted(() => {
  const savedAvatar = localStorage.getItem('userAvatar')
  if (savedAvatar) avatar.value = savedAvatar
  window.addEventListener('message', handleMessage)
})
onBeforeUnmount(() => window.removeEventListener('message', handleMessage))
</script>

<template>
  <div class="app-shell">
    <header class="top-bar">
      <div class="logo">重庆理工大学(学生)</div>
      <div class="top-right">
        <span class="invite">输入邀请码</span>
        <div class="user-info" @click="router.push('/account')">
          <img :src="avatar" class="avatar-img" alt="头像">
          <span>贺梓涵</span>
          <el-icon class="user-chevron"><ArrowDown /></el-icon>
        </div>
      </div>
    </header>

    <div class="main-container">
      <aside class="sidebar" :class="{ collapsed }">
        <div class="user-profile">
          <img :src="avatar" class="avatar-large" alt="头像">
          <div class="username">贺梓涵</div>
        </div>

        <ul class="menu-list">
          <li
            v-for="item in menuItems"
            :key="item.title"
            :data-title="item.title"
            :class="{ active: activeMenu === item.title }"
            @click="changeTab(item)"
          >
            <img :src="item.icon" :alt="item.title">
            <span>{{ item.title }}</span>
          </li>
        </ul>

        <div class="collapse-btn" @click="toggleSidebar">
          <el-icon><DArrowLeft /></el-icon>
        </div>
      </aside>

      <main class="content-area">
        <div class="breadcrumb">{{ breadcrumbText }}</div>
        <div class="content-body">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>
