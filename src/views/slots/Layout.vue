<template>
  <header>
    <slot name="header"></slot>
  </header>
  <main>
  <slot></slot>
  </main>
  <footer>
    <slot name="footer"></slot>
  </footer>
</template>

<script setup lang="ts">
defineProps(['title'])
</script>

<style scoped>

</style>