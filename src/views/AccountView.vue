<script setup>
import { UserFilled } from '@element-plus/icons-vue'
import { accountTabs } from '@/router/routes'
</script>

<template>
  <div class="account-view">
    <div class="tabs-header">
      <div class="tab-title">
        <span class="title-icon"><el-icon><UserFilled /></el-icon></span>
        账号管理
      </div>

      <!-- 页签本身就是路由链接：地址栏随 Tab 变化，F5 刷新仍停在当前 Tab -->
      <ul class="tabs-nav">
        <router-link
          v-for="tab in accountTabs"
          :key="tab.key"
          :to="tab.path"
          custom
          v-slot="{ navigate, isActive, href }"
        >
          <li
            :class="{ active: isActive }"
            role="link"
            tabindex="0"
            @click="navigate"
            @keydown.enter.prevent="navigate"
            @keydown.space.prevent="navigate"
          >
            <a :href="href" @click.stop="navigate">{{ tab.label }}</a>
          </li>
        </router-link>
      </ul>
    </div>

    <!--
      子路由渲染 + KeepAlive：与原版一致，切换 Tab 再切回来，
      已输入的密码、已选的性别等表单状态不会丢失。
    -->
    <router-view v-slot="{ Component, route }">
      <transition name="tab-fade" mode="out-in">
        <keep-alive>
          <component :is="Component" :key="route.path" />
        </keep-alive>
      </transition>
    </router-view>
  </div>
</template>
