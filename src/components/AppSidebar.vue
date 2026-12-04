<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DArrowLeft } from '@element-plus/icons-vue'
import { useAvatar } from '@/composables/useAvatar'
import { useMenu } from '@/composables/useMenu'
import { useProfile } from '@/composables/useProfile'
import { useSidebar } from '@/composables/useSidebar'

const route = useRoute()
const router = useRouter()
const { avatar } = useAvatar()
const { profile } = useProfile()
const { menus } = useMenu()
const { collapsed, toggleSidebar } = useSidebar()

/** 高亮由当前路由决定，不再自己维护一份 active 状态 */
const activeKey = computed(() => (route.meta && route.meta.menuKey) || '')

function go(path) {
  if (route.path !== path) router.push(path)
}
</script>

<template>
  <aside class="sidebar" :class="{ collapsed }">
    <div class="user-profile">
      <img :src="avatar" class="avatar-large" alt="头像">
      <div class="username">{{ profile.name }}</div>
    </div>

    <ul class="menu-list">
      <li
        v-for="item in menus"
        :key="item.key"
        :data-title="item.title"
        :class="{ active: activeKey === item.key }"
        @click="go(item.path)"
      >
        <img :src="item.icon" :alt="item.title">
        <span>{{ item.title }}</span>
      </li>
    </ul>

    <div class="collapse-btn" @click="toggleSidebar" title="折叠/展开侧边栏">
      <el-icon><DArrowLeft /></el-icon>
    </div>
  </aside>
</template>
