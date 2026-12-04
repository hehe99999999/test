<script setup>
import { useToast } from '@/composables/useToast'

const { toastMessage, toastVisible } = useToast()
</script>

<template>
  <div class="toast" :class="{ show: toastVisible }" role="status" aria-live="polite">
    {{ toastMessage }}
  </div>
</template>
