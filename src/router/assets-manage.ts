import { t } from '@packages/locales'
import type { RouteRecordRaw } from 'vue-router'

const assetsManage: RouteRecordRaw = {
    path: '/assets-manage',
    redirect: '/assets-manage/postage-manage',
    component: () => import('@/layout/default.vue'),
    meta: {
        auth: true,
        title: t('system.route.assetsManage'),
        menuId: 'assetsManageRoot',
        isMenu: true,
    },
    children: [
        {
            path: 'postage-manage',
            name: 'postageManage',
            component: () => import('@/views/assets-manage/postage-manage/index.vue'),
            meta: { title: t('system.route.postageManage'), menuId: 'postageManage' },
        },
        {
            path: 'card-manage',
            name: 'cardManage',
            component: () => import('@/views/assets-manage/card-manage/index.vue'),
            meta: { title: t('system.route.cardManage'), menuId: 'cardManage' },
        },
        {
            path: 'attachment-manage',
            name: 'attachmentManage',
            component: () => import('@/views/assets-manage/attachment-manage/index.vue'),
            meta: { title: t('system.route.attachmentManage'), menuId: 'attachmentManage' },
        },
        {
            path: 'device-manage',
            name: 'assetsDeviceManage',
            component: () => import('@/views/device-mange/index.vue'),
            meta: { title: t('system.route.deviceManage'), menuId: 'assetsDeviceManage' },
        },
        {
            path: 'allocate-hospital',
            name: 'allocateHospital',
            component: () => import('@/views/device-mange/component/maintained/allocate.vue'),
            meta: {
                title: t('system.route.allocateHospital'),
                hideMenu: true,
                activeMenu: '/r2-device-manage/device-manage',
                menuId: 'allocateHospital',
            },
        },
    ],
}

export default assetsManage
