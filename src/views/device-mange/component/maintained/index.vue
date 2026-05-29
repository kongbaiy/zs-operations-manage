<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetMaintainedDevice">
        <el-form-item prop="maintenanceTimes">
            <el-date-picker
                v-model="queryForm.maintenanceTimes"
                type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('system.deviceManage.maintain') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('system.deviceManage.maintain') })"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
            />
        </el-form-item>

        <el-form-item prop="allocationState">
            <el-select
                v-model="queryForm.allocationState"
                :placeholder="$t('pleaseSelect', { key: $t('system.deviceManage.agentAllocateStatus') })"
                clearable
                filterable
            >
                <el-option
                    v-for="item in enumStore.data?.allocationStateType"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>

        <el-form-item prop="dropDownVal">
            <el-input
                v-model="queryForm.dropDownVal"
                :placeholder="$t('pleaseEnter', { key: $t('keyword') })"
                maxlength="30"
                clearable
            >
                <template #append>
                    <el-form-item prop="dropDownKey" :style="{ margin: 0 }">
                        <el-select
                            v-model="queryForm.dropDownKey"
                            :placeholder="$t('keyword')"
                            :style="{ width: '100px' }"
                            clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.maintainedDeviceType"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </template>
            </el-input>
        </el-form-item>
    </zs-form-layout>

    <el-row :gutter="20">
        <el-col>
            <el-button :disabled="!selectionPks.length" type="primary" @click="handleBatchAgent">
                {{ $t('system.deviceManage.batchRelevantAgent') }}
            </el-button>

            <el-button
                :disabled="!selectionPks.length"
                type="primary"
                @click="handleAllocateHospital(selectionPks)"
            >
                {{ $t('system.deviceManage.batchAllocateHospital') }}
            </el-button>
        </el-col>
    </el-row>

    <zs-table :data="tableData" class="mt-5 w-full" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="40" fixed="left" />

        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column property="productNo" :label="$t('deviceNumber')" width="120" fixed="left" />

        <el-table-column property="productModelNo" :label="$t('deviceModel')" width="120" />

        <el-table-column property="macAddr" :label="$t('system.deviceManage.macAddress')" width="140" />

        <el-table-column property="ipAddr" :label="$t('system.deviceManage.ipAddress')" width="120" />

        <el-table-column
            property="engineer"
            :label="$t('system.deviceManage.configEngineer')"
            width="120"
        />

        <el-table-column
            property="maintainer"
            :label="$t('system.deviceManage.infoMaintain')"
            width="140"
        />

        <el-table-column width="100" property="maintenanceTime" :label="$t('system.deviceManage.maintainDate')" />
        <el-table-column
            property="agentName"
            :label="$t('system.deviceManage.relevantAgent')"
            width="120"
        />

        <el-table-column
            property="institutionOrder"
            :label="$t('system.deviceManage.relevantOrder')"
            width="120"
        />

        <el-table-column
            property="allocationState"
            :label="$t('system.deviceManage.agentAllocateStatus')"
            width="160"
        />

        <el-table-column
            :label="$t('operate')"
            width="200"
            fixed="right"
            :show-overflow-tooltip="false"
        >
            <template #default="{ row }">
                <el-button
                    v-if="row.allocationStateCode === 0"
                    type="primary"
                    link
                    @click="handleAgent('add', row.pk)"
                >
                    {{ $t('system.deviceManage.relevantAgent') }}
                </el-button>
                <el-button type="primary" link @click="handleAllocateHospital([row.pk])">
                    {{ t('system.route.allocateHospital') }}
                </el-button>
                <el-button type="primary" link @click="handleAgent('edit', row.pk)">
                    {{ $t('system.deviceManage.changeAgent') }}
                </el-button>

                <el-button type="primary" link @click="handleInfoChange(row)">
                    {{ $t('system.deviceManage.infoChange') }}
                </el-button>
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="sendGetMaintainedDevice"
    />

    <agent
        v-if="openAgent"
        v-model="openAgent"
        :type="agentType"
        :pks="pks"
        @success="sendGetMaintainedDevice"
    />

    <maintain
        v-if="openMaintain"
        v-model="openMaintain"
        type="edit"
        :pks="pks"
        :production-info="maintainProductionInfo"
        @success="sendGetMaintainedDevice"
        @close="handleMaintainClose"
    />
</template>

<script lang="ts" setup>
import { getMaintainedDevice } from '@/api'
import router from '@/router'
import { useEnumStore } from '@/stores/enum/asset-manage'
import { useQuery } from '@packages/hooks'
import { ElMessage } from 'element-plus'

import type { ILabelValue } from '@/api/common.interface'

import type { IMaintainedDeviceQuery } from '@/api/index.interface'
import Maintain, { type IDeviceProductionInfo } from '../new-device/maintain.vue'
import Agent from './agent.vue'
import type { Type } from './agent.vue'

const { t } = useI18n()
const { queryForm, totalCount } = useQuery<IMaintainedDeviceQuery>()
const enumStore = useEnumStore()

const tableData = ref<ILabelValue[]>()
const tableLoading = ref<boolean>()
const openAgent = ref<boolean>(false)
const agentType = ref<Type>('add')
const openMaintain = ref<boolean>(false)
const maintainProductionInfo = ref<IDeviceProductionInfo>({
  producer: '',
  factoryTime: '',
  engineer: '',
})
const pks = ref<string[]>([])
const selectionPks = ref<string[]>([])

sendGetMaintainedDevice()

function handleAgent(type: Type, pk: string) {
  agentType.value = type
  pks.value = [pk]
  openAgent.value = true
}

function handleSelectionChange(data: any[]) {
  selectionPks.value = data.map(item => item.pk)
}

function handleBatchAgent() {
  let productNos: string = ''
  const allocations = tableData.value?.filter((item: any, index: number) => {
    if (selectionPks.value.includes(item.pk) && item.allocationStateCode === 1) {
      const splitter = index > 0 ? '、' : ''

      productNos += `${splitter}${item.productNo}`
      return item
    }

    return null
  })

  if (allocations?.length) {
    ElMessage({
      message: t('system.prompt.allocated', { productNos }),
      type: 'warning',
      duration: 6000,
    })
    return
  }

  agentType.value = 'add'
  pks.value = selectionPks.value
  openAgent.value = true
}

function handleAllocateHospital(pks: string[]) {
  sessionStorage.setItem('allocateHospitalPks', JSON.stringify(pks))
  router.push({
    name: 'allocateHospital',
  })
}

function handleInfoChange(row: any) {
  pks.value = [row.pk]
  maintainProductionInfo.value = {
    producer: row.producer,
    factoryTime: row.factoryTime,
    engineer: row.engineer,
  }
  openMaintain.value = true
}

function handleMaintainClose() {
  pks.value = []
}

// 设备管理-新增设备-列表
async function sendGetMaintainedDevice() {
  try {
    tableLoading.value = true

    const { data, page } = await getMaintainedDevice(queryForm)

    tableData.value = data
    totalCount.value = page.total
  } finally {
    tableLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.el-button {
    @apply ml-0 mr-12px;
}
</style>
