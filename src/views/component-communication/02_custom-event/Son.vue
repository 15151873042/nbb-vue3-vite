<template>
  <div style="background-color: lightcyan">
    <p>我是子组件</p>
    <p>我有一个礼物是：{{ toy }}</p>
    <el-button @click="handleSendToy">发送礼物给父亲</el-button>
    <el-button @click="handleUpdateToy">修改礼物名称</el-button>
  </div>
</template>


<script setup lang="ts">
import {ref} from "vue";

const emit = defineEmits(['send-toy'])

let toy = ref('奥特曼')

const handleSendToy = () => {
  emit('send-toy', toy.value)
}

const handleUpdateToy = () => {
  toy.value += '!'
}
</script>

<style scoped>

</style>