<template>
  <el-divider>默认插槽</el-divider>
  <Category title="分类">
    <ul>
      <li v-for="item in hobby" :key="item">{{ item }}</li>
    </ul>
  </Category>

  <el-divider>具名插槽</el-divider>
  <Layout>
    <template v-slot:header>
      <h1>我是header</h1>
    </template>

      <!-- 隐式的默认插槽 -->
      <p>我是main</p>
      <p>我是main</p>

    <template #footer>
      <p>我是footer</p>
    </template>
  </Layout>
</template>

<script setup lang="ts">
import {ref} from "vue";
import Category from "@/views/slots/Category.vue";
import Layout from "@/views/slots/Layout.vue";

const hobby = ref(['篮球', '足球', '跑步'])
</script>


<style scoped>

</style>