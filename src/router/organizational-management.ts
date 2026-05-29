import { t } from '@packages/locales'
import type { RouteRecordRaw } from 'vue-router'

const organizationalManagement: RouteRecordRaw = {
    path: '/org-management',
    redirect: '/org-management/enterprise-manage',
    component: () => import('@/layout/default.vue'),
    meta: {
        auth: true,
        title: t('system.route.organizationManage'),
        menuId: 'orgManagementRoot',
        isMenu: true,
    },
    children: [
        {
            path: 'enterprise-manage',
            name: 'enterpriseManage',
            component: () => import('@/views/enterprise-manage/index.vue'),
            meta: { title: t('system.route.enterpriseManage'), menuId: 'enterpriseManage' },
        },
        {
            path: 'add-enterprise',
            name: 'addEnterprise',
            component: () => import('@/views/enterprise-manage/add-enterprise/index.vue'),
            meta: { title: t('system.organizationManage.enterpriseManage.addEnterprise'), menuId: 'addEnterprise', hideMenu: true },
        },
        {
            path: 'enterprise-manage-detail',
            name: 'enterpriseManageDetail',
            component: () => import('@/views/enterprise-manage/add-enterprise/index.vue'),
            meta: { title: t('detail'), menuId: 'enterpriseManageDetail', hideMenu: true },
        },
        {
            path: 'enterprise-manage-update',
            name: 'enterpriseManageUpdate',
            component: () => import('@/views/enterprise-manage/update-enterprise/index.vue'),
            meta: { title: t('edit'), menuId: 'enterpriseManageUpdate', hideMenu: true },
        },
        {
            path: 'medical-manage',
            name: 'medicalManage',
            component: () => import('@/views/medical-manage/index.vue'),
            meta: { title: t('system.route.medicalManage'), menuId: 'medicalManage' },
        },
        {
            path: 'medical-manage-add',
            name: 'medicalManageAdd',
            component: () => import('@/views/medical-manage/component/medical-manage-add/index.vue'),
            meta: {
                title: t('medicalManage.createMedicalOrg'),
menuId: 'medicalManageAdd',
hideMenu: true,
            },
        },

        {
            path: 'medical-manage-detail',
            name: 'medicalManageDetail',
            component: () => import('@/views/medical-manage/component/medical-manage-add/index.vue'),
            meta: {
                title: t('detail'),
menuId: 'medicalManageAdd',
hideMenu: true,
            },
        },
        {
            path: 'medical-manage-update',
            name: 'medicalManageUpdate',
            component: () => import('@/views/medical-manage/component/medical-manage-update/index.vue'),
            meta: {
                title: t('detail'),
menuId: 'medicalManageUpdate',
hideMenu: true,
            },
        },

        {
            path: 'organization-order',
            name: 'organizationOrder',
            component: () => import('@/views/organization-order/index.vue'),
            meta: { title: t('system.route.organizationOrder'), menuId: 'organizationOrder' },
        },

        {
            path: '/org/organization-order-add',
            name: 'orgOrderAdd',
            component: () => import('@/views/organization-order/component/organization-order-add/index.vue'),
            meta: { title: t('system.route.addOrganizationOrder'), menuId: 'organizationOrderAdd', hideMenu: true },
        },
        {
            path: '/organization/organization-order-detail',
            name: 'organizationOrderDetail',
            component: () => import('@/views/organization-order/component/organization-order-add/index.vue'),
            meta: { title: t('detail'), menuId: 'organizationOrderDetail', hideMenu: true },
        },
        {
            path: '/organization/organization-order-update',
            name: 'organizationOrderUpdate',
            component: () => import('@/views/organization-order/component/organization-order-update/index.vue'),
            meta: { title: t('update'), menuId: 'organizationOrderUpdate', hideMenu: true },
        },

        {
            path: 'organization-account',
            name: 'organizationAccount',
            component: () => import('@/views/organization-account/index.vue'),
            meta: { title: t('system.route.organizationAccount'), menuId: 'organizationAccount' },
        },
        {
            path: '/org/organization-account-open',
            name: 'orgAccountOpen',
            component: () => import('@/views/organization-account/organization-account-add/index.vue'),
            meta: { title: t('system.route.openOrganizationAccount'), menuId: 'organizationAccountOpen', hideMenu: true },
        },
        {
            path: '/organization/organization-account-detail',
            name: 'organizationAccountDetail',
            component: () => import('@/views/organization-account/organization-account-add/index.vue'),
            meta: { title: t('detail'), menuId: 'organizationAccountDetail', hideMenu: true },
        },
        {
            path: '/organization/organization-account-update',
            name: 'organizationAccountUpdate',
            component: () => import('@/views/organization-account/organization-account-update/index.vue'),
            meta: { title: t('detail'), menuId: 'organizationAccountDetail', hideMenu: true },
        },
        {
            path: 'cooperation-manage',
            name: 'cooperationManage',
            component: () => import('@/views/cooperation-manage/index.vue'),
            meta: { title: t('system.route.cooperateManage'), menuId: 'cooperationManage' },
        },
        {
            path: 'institutional-review',
            name: 'institutionalReview',
            component: () => import('@/views/institutional-review/index.vue'),
            meta: { title: t('system.route.organizationAudit'), menuId: 'institutionalReview' },
        },
        {
            path: 'review-page',
            name: 'reviewPage',
            component: () => import('@/views/institutional-review/review-page.vue'),
            meta: { title: t('system.route.organizationAudit'), menuId: 'reviewPage', hideMenu: true },
        },
        {
            path: 'application-details',
            name: 'applicationDetails',
            component: () => import('@/views/cooperation-manage/details.vue'),
            meta: { title: t('detail'), menuId: 'applicationDetails', hideMenu: true },
        },
        {
            path: 'agreement-info',
            name: 'agreementInfo',
            component: () => import('@/views/cooperation-manage/agreement.vue'),
            meta: { title: t('system.route.agreementInfo'), menuId: 'agreementInfo', hideMenu: true },
        },
        {
            path: 'personnel-review',
            name: 'personnelReview',
            component: () => import('@/views/personnel-review/index.vue'),
            meta: { title: t('system.route.personnelReview'), menuId: 'personnelReview' },
        },
        {
            path: 'doctor-review',
            name: 'doctorReview',
            component: () => import('@/views/personnel-review/doctor-review.vue'),
            meta: { title: t('system.route.doctorReview'), menuId: 'doctorReview', hideMenu: true },
        },

    ],
}

export default organizationalManagement
