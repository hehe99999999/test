<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import AppBreadcrumb from '@/components/AppBreadcrumb.vue'
import AppToast from '@/components/AppToast.vue'
import { useMenu } from '@/composables/useMenu'
import { useProfile } from '@/composables/useProfile'

const route = useRoute()
const { load: loadProfile } = useProfile()
const { loadMenus } = useMenu()

/**
 * 顶层布局只渲染一次（顶栏 + 侧边栏常驻），内容区交给子路由
 * 账号页内部的 Tab 切换由 AccountView 自己处理过渡
 */
const viewKey = computed(() => {
  const firstLevel = route.matched[1]
  return firstLevel ? firstLevel.path : route.path
})

onMounted(() => {
  // 进入应用时拉一次资料与菜单：失败也不阻塞页面，各处会保留种子数据
  loadProfile()
  loadMenus()
})
</script>

<template>
  <div class="app-shell">
    <AppHeader />

    <div class="main-container">
      <AppSidebar />

      <main class="content-area">
        <AppBreadcrumb />

        <div class="content-body">
          <router-view v-slot="{ Component }">
            <transition name="page-fade" mode="out-in">
              <component :is="Component" :key="viewKey" />
            </transition>
          </router-view>
        </div>
      </main>
    </div>

    <AppToast />
  </div>
</template>
