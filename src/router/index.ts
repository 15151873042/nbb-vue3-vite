import {createRouter, createWebHistory} from 'vue-router'
import {App} from "vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('../views/Index.vue'),
      meta: {
        description: '首页'
      }
    },
    {
      path: '/sse',
      name: 'SSE',
      meta: {
        description: 'SSE 示例页面'
      },
      component: () => import('../views/SSE.vue')
    },
    {
      path: '/asyncComponent',
      name: 'asyncComponent',
      meta: {
        description: '异步组件'
      },
      component: () => import('../views/AsyncComponent.vue')
    },
    {
      path: '/dynamicComponent',
      name: 'dynamicComponent',
      meta: {
        description: '动态组件'
      },
      component: () => import('../views/DynamicComponent.vue')
    },
    {
      path: '/keepAlive',
      name: 'keepAlive',
      meta: {
        description: '缓存组件'
      },
      component: () => import('../views/keepAlive/KeepAlive.vue'),
      children: [
        {
          path: '/a',
          name: 'keepAliveA',
          component: () => import('../views/keepAlive/A.vue')
        },
        {
          path: '/b',
          name: 'keepAliveB',
          component: () => import('../views/keepAlive/B.vue')
        }
      ]
    },
    {
      path: '/pinia',
      component: () => import('../views/Pinia.vue')
    },
    {
      path: '/component-communication',
      meta: {
        description: '组件通信'
      },
      component: () => import('../views/component-communication/Index.vue')
    },
    {
      path: '/slot',
      component: () => import('../views/slots/Index.vue')
    },
    {
      path: '/unplugin-xxx',
      component: () => import('../views/unplugin.vue')
    },
    {
      path: '/useVue',
      component: () => import('../views/UseVue.vue')
    },
  ]
})

export const setupRouter = (app: App<Element>) => {
  app.use(router);
}

export default router