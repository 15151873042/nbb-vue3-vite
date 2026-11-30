import {defineStore} from "pinia";

export const useCountStore = defineStore('count', {
    state: ()=> {
      return {
          sum: 6
      }
    },

    getters: {
        doubleSum(){
            return this.sum * 2
        },
        doubleSum2: (state) => {
            return state.sum * 2;
        }
    },

    actions: {
        increment() {
            this.sum++
        },

        decrement() {
            this.sum--
        }

    }
});