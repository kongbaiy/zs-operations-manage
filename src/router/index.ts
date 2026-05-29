import { getAccessToken, getLoginPath } from '@packages/utils'

import { createRouter, createWebHistory } from 'vue-router'

import assetsManage from './assets-manage'
import organizationalManagement from './organizational-management'
import recodeManage from './recoderManage'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // 是否应该禁止尾部斜杠。默认为假
  strict: true,
  scrollBehavior: () => ({ left: 0, top: 0 }),
  routes: [
    assetsManage,
    organizationalManagement,

    {
      path: '/',
      redirect: '/assets-manage/postage-manage',
    },

    {
      path: '/:pathMatch(.*)*',
      component: () => import('./not-fund/404.vue'),
    },
    {
      path: '/401',
      component: () => import('./not-fund/401.vue'),
    },

    {
        path: '/auth-redirect',
        component: () => import('@lightsoft/web-components-vue3/dist/zs-auth-redirect.js'),
    },

    recodeManage,
  ],
})

router.beforeEach((to, _from, next) => {
  const accessToken = getAccessToken() || {}

  if (!Reflect.ownKeys(accessToken).length && to.path !== '/auth-redirect') {
    window.location.href = getLoginPath()
  } else {
    next()
  }
})

export default router
