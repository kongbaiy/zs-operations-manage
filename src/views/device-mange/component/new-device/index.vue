<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetNewDevice">
        <el-form-item prop="createdTimes">
            <el-date-picker
                v-model="queryForm.createdTimes"
                type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('system.deviceManage.reg') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('system.deviceManage.reg') })"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
            />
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
                                v-for="item in enumStore.data?.r2NewDeviceType"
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
            <el-button type="primary" :disabled="!selectionPks.length" @click="handleBatchMaintain">
                {{ $t('system.deviceManage.batchMaintainDevice') }}
            </el-button>
        </el-col>
    </el-row>

    <zs-table
        v-loading="tableLoading"
        :data="tableData"
        class="mt-5 w-full"
        @selection-change="handleSelectionChange"
    >
        <el-table-column type="selection" width="40" fixed="left" />

        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column property="productNo" :label="$t('deviceNumber')" fixed="left" />

        <el-table-column property="productModelNo" :label="$t('deviceModel')" />

        <el-table-column property="macAddr" :label="$t('system.deviceManage.macAddress')" />

        <el-table-column property="createTime" :label="$t('system.deviceManage.regTime')" />

        <el-table-column :label="$t('operate')" width="100" fixed="right">
            <template #default="{ row }">
                <el-button type="primary" link @click="handleMaintain(row.pk)">
                    {{ $t('info', { key: $t('system.deviceManage.maintain') }) }}
                </el-button>
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="sendGetNewDevice"
    />

    <maintain
        v-if="openMaintain"
        v-model="openMaintain"
        type="add"
        :pks="pks"
        @success="sendGetNewDevice"
        @close="handleMaintainClose"
    />
</template>

<script lang="ts" setup>
import { getNewDevice } from '@/api'
import { useEnumStore } from '@/stores/enum/asset-manage'

import { useQuery } from '@packages/hooks'
import type { INewDeviceQuery } from '@/api/index.interface'
import Maintain from './maintain.vue'

const { queryForm, totalCount } = useQuery<INewDeviceQuery>()
const enumStore = useEnumStore()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const pks = ref<string[]>([])
const selectionPks = ref<string[]>([])
const openMaintain = ref<boolean>(false)

sendGetNewDevice()

function handleMaintain(pk: string) {
  pks.value = [pk]
  openMaintain.value = true
}

function handleSelectionChange(data: any[]) {
  selectionPks.value = data.map(item => item.pk)
}

function handleBatchMaintain() {
  pks.value = selectionPks.value
  openMaintain.value = true
}

function handleMaintainClose() {
  pks.value = []
}

// 设备管理-新增设备-列表
async function sendGetNewDevice() {
  try {
    tableLoading.value = true
    selectionPks.value = []

    const { data, page } = await getNewDevice(queryForm)

    tableData.value = data
    totalCount.value = page.total
    tableLoading.value = false
  } catch {
    tableLoading.value = false
    selectionPks.value = []
  }
}
</script>
