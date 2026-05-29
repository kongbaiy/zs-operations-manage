<template>
    <el-tabs v-model="activeTab">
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
import NewEquipment from './component/new-equipment/index.vue'
import Used from './component/used/index.vue'

const { t } = useI18n()

interface ITabs {
  name: number
  label: string
  component: Component
}

const tabs = shallowRef<ITabs[]>([
  { label: t('system.assetsManage.newDevice'), name: 0, component: NewEquipment },
  { label: t('used'), name: 1, component: Used },
])
const activeTab = ref<number>(0)
</script>
