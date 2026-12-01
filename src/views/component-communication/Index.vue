<template>
  <el-divider>props进行父子双向通信</el-divider>
  <Father/>

  <el-divider>自定义事件子传父</el-divider>
  <Father2/>
</template>

<script setup lang="ts">
  import Father from "@/views/component-communication/01_props/Father.vue";
  import Father2 from "@/views/component-communication/02_custom-event/Father.vue";

  defineOptions({name: 'ComponentCommunication'})
</script>

<style scoped>

</style>