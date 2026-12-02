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

  <el-divider>作用域插槽</el-divider>
  <Games>
    <template v-slot="{game1s, game2s}">
      <ul>
        <li v-for="item in game1s" :key="item.id">{{ item.name }}</li>
      </ul>
      <ol>
        <li v-for="item in game2s" :key="item.id">{{ item.name }}</li>
      </ol>
    </template>
  </Games>

  <el-divider>具名作用域插槽</el-divider>
  <MyComponent>
    <template v-slot:header="{headerMsg}">
      <h1>{{headerMsg}}!!!</h1>
    </template>
    <template v-slot="xxx">
      <h2>{{xxx.mainMsg}}!!!</h2>
    </template>
    <template #footer="yyy">
      <h3>{{yyy.footerMsg}}!!!</h3>
    </template>
  </MyComponent>
</template>

<script setup lang="ts">
import {ref} from "vue";
import Category from "@/views/slots/Category.vue";
import Layout from "@/views/slots/Layout.vue";
import Games from "@/views/slots/Games.vue";
import MyComponent from "@/views/slots/MyComponent.vue";

const hobby = ref(['篮球', '足球', '跑步'])
</script>


<style scoped>

</style>