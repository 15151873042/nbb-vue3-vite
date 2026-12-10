<template>
  <el-divider>简单keepAlive示例</el-divider>
  <el-button @click="showComponentA = !showComponentA">切换显示组件</el-button>
  <KeepAlive>
    <ComponentA v-if="showComponentA"/>
    <ComponentB v-else/>
  </KeepAlive>


  <el-divider>keepAlive结合路由示例</el-divider>
  <el-button @click="handlePush('keepAliveA')">去keepAliveA页面</el-button>
  <el-button @click="handlePush('keepAliveB')">去keepAliveB页面</el-button>
  <router-view v-slot="{ Component }">
    <KeepAlive :include="['KeepAliveViewA']">
      <component :is="Component"/>
    </KeepAlive>
  </router-view>

</template>

<script setup lang="ts">
import ComponentA from "@/components/ComponentA.vue";
import ComponentB from "@/components/ComponentB.vue";
import {ref} from "vue";
import {useRouter} from "vue-router";

defineOptions({name: 'KeepAliveView'})

  const showComponentA = ref(true)

  const router = useRouter()

  const handlePush = (routerName: string) => {
    router.push({name: routerName})

  }
</script>

<style scoped>

</style>