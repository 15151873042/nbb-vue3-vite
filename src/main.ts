import {createApp} from 'vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import App from './App.vue'
import { version } from '../package.json'
import {setupStore} from "@/store";
import {setupRouter} from "@/router";
const app =createApp(App)

setupRouter(app)
setupStore(app)

app.use(ElementPlus)

app.mount('#app')

console.log(`%c当前项目版本号: ${version}`, 'color: #42b883; font-size: 16px; font-weight: bold;')



// const modules = import.meta.glob('./views/*.vue')
// for (const path in modules) {
//     console.log(path, modules[path])
// }