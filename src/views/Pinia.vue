<template>
  <el-divider>普通pinia</el-divider>
  <p>{{countStore.sum}}</p>
  <p>{{sum}}</p>
  <p>{{countStore.doubleSum}}</p>
  <el-button @click="handleAdd">点击+3</el-button>

  <el-divider>pinia持久化到localStorage</el-divider>
  {{persistCountStore.sum}}
  <el-button @click="handlePersistAdd">点击+1</el-button>

</template>

<script setup lang="ts">
import {usePersistCountStore} from "@/store/modules/persistCount";
import {useCountStore} from "@/store/modules/Count";
import {storeToRefs} from "pinia";

defineOptions({name: 'Store'})
const countStore = useCountStore();
const {sum} = storeToRefs(countStore)
const persistCountStore = usePersistCountStore();


const handleAdd = () => {
  countStore.increment()
  countStore.sum += 1
  sum.value += 1
}

const handlePersistAdd = () => {
  persistCountStore.sum += 1
}

</script>

<style scoped>

</style>