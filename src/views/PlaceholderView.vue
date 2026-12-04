<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PagePlaceholder from '@/components/PagePlaceholder.vue'

const route = useRoute()

/** 7个菜单页共用一个视图组件，标题来自路由 meta */
const title = computed(() => (route.meta && route.meta.title) || '首页')
</script>

<template>
  <PagePlaceholder :title="title" />
</template>
