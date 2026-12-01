<template>
  <div style="background-color: lightcyan">
    <p>我是子组件</p>
    <p>收到父亲的汽车是：{{ car }}</p>
    <p>我有一个礼物是：{{ toy }}</p>
    <el-button @click="sendCustomEvent">发送礼物给父亲</el-button>
    <el-button @click="handleUpdateToy">修改礼物名称</el-button>
  </div>
</template>


<script setup lang="ts">
import {ref} from "vue";

const props = defineProps(['car', 'sendToy'])

let toy = ref('奥特曼')

const sendCustomEvent = () => {
  props.sendToy(toy.value)
}

const handleUpdateToy = () => {
  toy.value += '!'
}
</script>

<style scoped>

</style>