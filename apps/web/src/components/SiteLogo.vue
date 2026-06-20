<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink to="/" class="logo">
    <span class="a">Shader</span><span class="b">Gradient</span>
  </RouterLink>
</template>

<style scoped lang="scss">
.logo {
  display: inline-block;
  font-size: 0.92rem;
  letter-spacing: 0.01em;
  padding-bottom: 3px;
  border-bottom: 1px solid currentColor;

  .a {
    font-weight: 600;
  }

  .b {
    font-weight: 600;
    opacity: 0.55;
  }
}
</style>
