<template>
    <zs-dialog
        v-bind="$attrs"
        width="60%"
        :title="$t('system.deviceManage.unregisterDevice')"
        :confirm-button-text="$t('system.assetsManage.unregister')"
        :confirm-loading="unRegisterLoading"
        @confirm="handleDialogConfirm"
        @close="onDialogClose"
    >
        <zs-title :text="$t('system.deviceManage.deviceList')">
            <zs-table v-loading="tableLoading" :data="tableData" max-height="300">
                <el-table-column
                    property="productNo"
                    :label="$t('deviceNumber')"
                    fixed="left"
                    width="140"
                />

                <el-table-column property="productModelNo" :label="$t('deviceModel')" width="140" />

                <el-table-column property="name" :label="$t('system.deviceManage.agent')" />

                <el-table-column
                    property="institutionName"
                    :label="$t('system.deviceManage.allocateHospital')"
                    width="140"
                />

                <el-table-column
                    property="institutionDepartment"
                    :label="$t('system.deviceManage.allocateDepartment')"
                    width="140"
                />

                <el-table-column property="iccid" label="ICCID" />

                <el-table-column property="operator" :label="$t('system.assetsManage.operators')" />

                <el-table-column property="province" :label="$t('system.assetsManage.belongProvince')" />

                <el-table-column property="city" :label="$t('system.assetsManage.belongCity')" />

                <el-table-column
                    property="tariffName"
                    :label="$t('system.assetsManage.postage')"
                    width="140"
                />

                <el-table-column width="80" fixed="right">
                    <template #default="{ $index }">
                        <el-button v-if="tableData.length > 1" type="danger" link @click="handleDelete($index)">
                            <ep-delete />
                        </el-button>
                    </template>
                </el-table-column>
            </zs-table>
        </zs-title>
    </zs-dialog>
</template>

<script lang="ts" setup>
import { assignedDeviceUnregister, assignedDeviceUnregisterDetail } from '@/api'

import { useDeleteConfirm } from '@packages/hooks'

interface IProps {
  productNos: string[]
}

const props = defineProps<IProps>()
const emits = defineEmits(['success', 'update:modelValue'])

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const unRegisterLoading = ref<boolean>(false)

onBeforeMount(() => {
  const { productNos } = props

  sendAssignedDeviceUnregisterDetail(productNos)
})

const handleDelete = useDeleteConfirm((currentIndex: number) => {
  tableData.value.splice(currentIndex, 1)
})

function handleDialogConfirm() {
  const productNos = tableData.value.map(item => item.productNo)

  sendAssignedDeviceUnregister(productNos)
}

function onDialogClose() {
  emits('update:modelValue', false)
}

// 设备管理-已分配-注销详情列表详情
async function sendAssignedDeviceUnregisterDetail(productNos: string[]) {
  try {
    tableLoading.value = true
    const { data } = await assignedDeviceUnregisterDetail(productNos)

    tableData.value = data
    tableLoading.value = false
  } catch {
    tableLoading.value = false
  }
}

// 设备管理-已分配-注销（单一、批量）
async function sendAssignedDeviceUnregister(params: string[]) {
  try {
    unRegisterLoading.value = true

    await assignedDeviceUnregister(params)

    emits('success')
    onDialogClose()
  } finally {
    unRegisterLoading.value = false
  }
}
</script>
