<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="not-found-code">404</div>
    <h1 class="not-found-title">页面不存在</h1>
    <p class="not-found-desc">链接可能已失效，或该页面还没有开发。</p>
    <el-button type="primary" plain @click="router.push('/home')">返回首页</el-button>
  </div>
</template>
