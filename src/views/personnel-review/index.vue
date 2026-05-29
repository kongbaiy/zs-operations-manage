<template>
    <el-tabs v-model="activeTab">
        <el-tab-pane v-for="item, index in tabs" :key="item.name" :label="item.label" :name="item.name" lazy>
            <component :is="item.component" v-if="activeTab === index" />
        </el-tab-pane>
    </el-tabs>
</template>

<script lang="ts" setup>
import type { Component } from 'vue'
import audited from './component/person-audited.vue'
import pendingApproval from './component/person-pendingApproval.vue'

const { t } = useI18n()

interface ITabs {
    name: number
    label: string
    component: Component
}
const activeTab = ref<number>(0)

const tabs = shallowRef<ITabs[]>([
    { label: t('personnelReview.pendingReview'), name: 0, component: pendingApproval },
    { label: t('personnelReview.reviewed'), name: 1, component: audited },
])
</script>
