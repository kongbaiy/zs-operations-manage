<template>
    <el-tabs
        :model-value="activeTab"
        @tab-change="handleTabsChange"
    >
        <el-tab-pane
            v-for="item, index in tabs"
            :key="item.name"
            :label="item.label"
            :name="item.name"
            lazy
        >
            <component
                :is="item.component"
                v-if="activeTab === index"
            />
        </el-tab-pane>
    </el-tabs>
</template>

<script lang="ts" setup>
import type { TabPaneName } from 'element-plus'

import Allocated from './component/allocated/index.vue'
import Maintained from './component/maintained/index.vue'
import NewDevice from './component/new-device/index.vue'

const { t } = useI18n()

interface ITabs {
  name: number
  label: string
  component: Component
}

const tabs = shallowRef<ITabs[]>([
  { label: t('system.deviceManage.newDevice'), name: 0, component: NewDevice },
  { label: t('system.deviceManage.maintained'), name: 1, component: Maintained },
  { label: t('system.deviceManage.allocated'), name: 2, component: Allocated },
])

const sessionActiveTab = sessionStorage.getItem('activeTab')
const activeTab = ref<number>(Number(sessionActiveTab))

onBeforeRouteLeave((to, _form, next) => {
  if (to.name !== 'allocateHospital')
    sessionStorage.removeItem('activeTab')

  next()
})

function handleTabsChange(name: TabPaneName) {
  activeTab.value = name as number
  sessionStorage.setItem('activeTab', name.toString())
}
</script>

<style lang="scss" scoped>
::v-deep(.el-row) {
    @apply mt-4;
}
</style>
