<template>
  <h1>游戏列表</h1>
  <slot :game1s="game1List" :game2s="game2List">
    <p v-for="item in game1List" :key="item.id" style="background-color: lightpink">{{ item.name }}</p>
    <p v-for="item in game2List" :key="item.id" style="background-color: lightcyan">{{ item.name }}</p>
  </slot>
</template>

<script setup lang="ts">

import {ref} from "vue";

const game1List = ref([
  { id: 1, name: '游戏1'},
  { id: 2, name: '游戏2'},
  { id: 3, name: '游戏3'},
  { id: 4, name: '游戏4'},
])

const game2List = ref([
  { id: 1, name: '游戏a'},
  { id: 2, name: '游戏b'},
  { id: 3, name: '游戏c'},
  { id: 4, name: '游戏d'},
])
</script>


<style scoped>

</style>