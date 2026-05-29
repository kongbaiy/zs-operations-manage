<template>
  <el-tabs v-model="activeTab">
    <el-tab-pane
      v-for="(item, index) in tabs"
      :key="item.name"
      :label="item.label"
      :name="item.name"
      lazy
    >
      <component :is="item.component" v-if="activeTab === index" />
    </el-tab-pane>
  </el-tabs>
</template>

<script lang="ts" setup>
import OpenedMedical from './component/opened-medical/index.vue'
import AllMedical from './component/all-medical/index.vue'

const { t } = useI18n()

interface ITabs {
  name: number
  label: string
  component: Component
}

const tabs = shallowRef<ITabs[]>([
  { label: t('medicalManage.opened'), name: 0, component: OpenedMedical },
  { label: t('medicalManage.all'), name: 1, component: AllMedical }
])
const activeTab = ref<number>(0)
</script>
