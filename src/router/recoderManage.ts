import { t } from '@packages/locales'
import type { RouteRecordRaw } from 'vue-router'

const recodeManage: RouteRecordRaw = {
  path: '/recode-manage',
  redirect: '/recode-manage/list',
  component: () => import('@/layout/default.vue'),
  meta: {
    auth: true,
    title: t('system.route.recoderManage'),
    menuId: 'recodersManageRoot',
    isMenu: true,
  },
  children: [
    {
      path: 'list',
      name: 'recoderManageList',
      component: () => import('@/views/recoder-manage/login-list/index.vue'),
      meta: { title: t('system.route.loginLogs'), menuId: 'loginLogs' },
    },
    {
      path: 'logs',
      name: 'recoderManageLogs',
      component: () => import('@/views/recoder-manage/logs-list/index.vue'),
      meta: { title: t('system.route.handlerLogs'), menuId: 'handlerLogs' },
    },
  ],
}

export default recodeManage
