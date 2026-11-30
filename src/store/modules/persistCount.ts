import {defineStore} from "pinia";

export const usePersistCountStore = defineStore('persistCount', {
    state: ()=> {
      return {
          sum: 6
      }
    },

    getters: {

    },

    actions: {

    },
    // Pinia 持久化插件，解决 Pinia 默认刷新页面数据丢失的问题
    persist: true
});