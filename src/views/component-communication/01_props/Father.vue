<template>
  <div style="background-color: lightpink; padding-bottom:10px">
    <p>我是父组件</p>
    <p v-show="toy">收到儿子的礼物是：{{ toy }}</p>
    <Son :car="car" :send-toy="handleSendToy"/>
  </div>
</template>


<script setup lang="ts">
import Son from "./Son.vue";
import {ref} from "vue";


const car = ref("吉利")
let toy = ref('')

const handleSendToy = (value: string) => {
  toy.value = value
}
</script>

<style scoped>

</style>