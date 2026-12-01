<template>
  <h2>{{ title }}</h2>
  <slot>
    默认插槽的默认内容
  </slot>
</template>

<script setup lang="ts">
defineProps(['title'])
</script>

<style scoped>

</style>