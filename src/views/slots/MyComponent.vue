<template>
  <el-container>
    <el-header>
      <slot name="header" :headerMsg="headerInfo">
        {{headerInfo}}
      </slot>
    </el-header>
    <el-main>
      <slot name="default" :mainMsg="mainInfo">
        {{mainInfo}}
      </slot>
    </el-main>
    <el-footer>
      <slot name="footer" :footerMsg="footerInfo">
        {{footerInfo}}
      </slot>
    </el-footer>
  </el-container>
</template>


<script setup lang="ts">

  import {ref} from "vue";

  const headerInfo = ref('顶栏容器')
  const mainInfo = ref('主要区域容器')
  const footerInfo = ref('底部区域容器')
</script>

<style scoped>

</style>