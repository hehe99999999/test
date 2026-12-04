<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

/**
 * 面包屑由 matched 链路生成：
 *   /password  → 账号管理 / 密码管理
 *   /home      → 首页
 * 每级标题都来自路由 meta.title，不需要在模板里写死文案。
 */
const crumbs = computed(() =>
  route.matched
    .filter((record) => record.meta && record.meta.title)
    .map((record) => ({ title: record.meta.title, path: record.path }))
)
</script>

<template>
  <nav class="breadcrumb" aria-label="面包屑导航">
    <template v-for="(crumb, index) in crumbs" :key="crumb.path">
      <span v-if="index > 0" class="breadcrumb-sep">/</span>
      <router-link
        v-if="index < crumbs.length - 1"
        :to="crumb.path"
        class="breadcrumb-link"
      >{{ crumb.title }}</router-link>
      <span v-else class="breadcrumb-current">{{ crumb.title }}</span>
    </template>
  </nav>
</template>
