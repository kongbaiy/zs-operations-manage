<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetAssignedDevice">
        <el-form-item prop="allocationTimes">
            <el-date-picker
                v-model="queryForm.allocationTimes" type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('system.assetsManage.allocate') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('system.assetsManage.allocate') })" format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
            />
        </el-form-item>

        <el-form-item prop="dropDownVal">
            <el-input
                v-model="queryForm.dropDownVal" :placeholder="$t('pleaseEnter', { key: $t('keyword') })"
                maxlength="30" clearable
            >
                <template #append>
                    <el-form-item prop="dropDownKey" :style="{ margin: 0 }">
                        <el-select
                            v-model="queryForm.dropDownKey" :placeholder="$t('keyword')"
                            :style="{ width: '100px' }" clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.assignedDeviceStateType" :key="item.value"
                                :label="item.label" :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </template>
            </el-input>
        </el-form-item>
    </zs-form-layout>

    <el-row :gutter="20">
        <el-col>
            <el-button :disabled="!selectionPks.length" type="primary" @click="handleAllocateHospital(selectionPks)">
                {{ $t('system.deviceManage.batchChangeAllocate') }}
            </el-button>
            <el-button
                :disabled="!selectionProductNos.length" type="primary"
                @click="handleUnregisterDevice(selectionProductNos)"
            >
                {{ $t('system.deviceManage.batchUnregisterDevice') }}
            </el-button>
        </el-col>
    </el-row>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="40" fixed="left" />

        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column property="productNo" :label="$t('deviceNumber')" fixed="left" width="120" />

        <el-table-column property="productModelNo" :label="$t('deviceModel')" width="140" />

        <el-table-column property="macAddr" :label="$t('system.deviceManage.macAddress')" width="200" />

        <el-table-column property="ipAddr" :label="$t('system.deviceManage.ipAddress')" width="200" />

        <el-table-column property="producer" :label="$t('system.assetsManage.manufacturer')" width="140" />

        <el-table-column property="maintainer" :label="$t('system.deviceManage.infoMaintain')" width="140" />

        <el-table-column property="agentName" :label="$t('system.deviceManage.relevantAgent')" width="140" />

        <!-- <el-table-column property="agentOrder" :label="$t('system.deviceManage.relevantOrder')" width="120" /> -->

        <el-table-column property="institutionName" :label="$t('deviceManage.departmentOrganization')" width="200" />

        <el-table-column
            property="institutionDepartment" :label="$t('deviceManage.departmentDistribution')"
            width="140"
        />

        <!-- <el-table-column property="iccid" label="ICCID" width="120" /> -->

        <!-- <el-table-column property="institutionOrder" :label="$t('system.assetsManage.hospitalOrder')" width="120" /> -->

        <el-table-column property="allocationTime" :label="$t('system.deviceManage.allocateDate')" width="140" />

        <el-table-column :label="$t('attachment')" fixed="right">
            <template #default="{ row }">
                <el-button type="primary" link @click="handleViewDetail(row.pk)">
                    {{ $t('system.deviceManage.viewDetail') }}
                </el-button>
            </template>
        </el-table-column>

        <el-table-column :label="$t('operate')" width="200" fixed="right" :show-overflow-tooltip="false">
            <template #default="{ row }">
                <el-button type="primary" link @click="handleAllocateHospital([row.pk])">
                    {{ $t('system.deviceManage.changeAllocate') }}
                </el-button>
                <el-button type="primary" link @click="handleUnregisterDevice([row.productNo])">
                    {{ $t('system.deviceManage.unregisterDevice') }}
                </el-button>
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="sendGetAssignedDevice"
    />

    <detail v-if="visibleDetail" v-model="visibleDetail" :pk="pks[0]" />

    <unregister-device
        v-if="openUnregisterDevice" v-model="openUnregisterDevice" :product-nos="productNos"
        @success="sendGetAssignedDevice"
    />
</template>

<script lang="ts" setup>
import { getAssignedDevice } from '@/api'
import router from '@/router'
import { useEnumStore } from '@/stores/enum/asset-manage'

import { useQuery } from '@packages/hooks'
import type { IAssignedDeviceQuery } from '@/api/index.interface.ts'
import Detail from './detail.vue'
import UnregisterDevice from './unregister-device.vue'

const { queryForm, totalCount } = useQuery<IAssignedDeviceQuery>()
const enumStore = useEnumStore()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const pks = ref<number[]>([])
const selectionPks = ref<string[]>([])
const productNos = ref<string[]>([])
const selectionProductNos = ref<string[]>([])

const openUnregisterDevice = ref<boolean>(false)
const visibleDetail = ref<boolean>(false)

sendGetAssignedDevice()

function handleSelectionChange(data: any[]) {
    if (!data.length) {
        selectionPks.value = []
        selectionProductNos.value = []
        return
    }

    data.forEach((item) => {
        selectionPks.value.push(item.pk)
        selectionProductNos.value.push(item.productNo)
    })
}

function handleAllocateHospital(pks: string[]) {
    // router.push('change-allocate')
    sessionStorage.setItem('allocateHospitalPks', JSON.stringify(pks))
    router.push({
        name: 'allocateHospital',
    })
}

function handleViewDetail(pk: number) {
    pks.value = [pk]
    visibleDetail.value = true
}

// 注销
function handleUnregisterDevice(selectionProductNos: string[]) {
    productNos.value = selectionProductNos
    openUnregisterDevice.value = true
}

// 设备管理-已分配-列表
async function sendGetAssignedDevice() {
    try {
        tableLoading.value = true
        selectionPks.value = []

        const { data, page } = await getAssignedDevice(queryForm)

        tableData.value = data
        totalCount.value = page.total
        tableLoading.value = false
    } catch {
        tableLoading.value = false
        selectionPks.value = []
    }
}
</script>

<style lang="scss" scoped>
.el-button {
    @apply ml-0 mr-12px;
}
</style>
