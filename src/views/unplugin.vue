<template>
  <el-button>按需自动导入模板中的 el-* 组件</el-button>
  <ComponentC/>
  {{count}}
</template>

<script setup lang="ts">

// 以下 import 均由 unplugin-* 插件自动注入，无需手写：
// import {ElMessage} from 'element-plus'        → AutoImport + ElementPlusResolver 注入
// import {ref} from 'vue'                        → AutoImport + 'vue' 预设注入
// import {useRouter} from 'vue-router'           → AutoImport + 'vue-router' 预设注入
// import {ElButton} from 'element-plus'         → Components + ElementPlusResolver 注入（模板标签）
// import ComponentC from "@/components/..."      → Components + dirs 扫描注入（本地组件）


const count = ref(10)
const router = useRouter();
console.log(router.currentRoute.value.path)
ElMessage.success("操作成功")

</script>

<style scoped>

</style>