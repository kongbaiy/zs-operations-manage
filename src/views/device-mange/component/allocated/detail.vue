<template>
    <zs-dialog
        v-bind="$attrs"
        width="820"
        :title="$t('system.deviceManage.IoTCardAndAttachmentDetail')"
        :show-footer="false"
        @confirm="handleDialogConfirm"
        @close="onDialogClose"
    >
        <zs-title :text="$t('system.deviceManage.IoTCardInfo')">
            <zs-table v-loading="tableLoading" :data="tableInfo.iotCard" max-height="300">
                <el-table-column property="iccid" label="ICCID" />

                <el-table-column property="operator" :label="$t('system.assetsManage.operators')" />

                <el-table-column property="province" :label="$t('system.assetsManage.belongProvince')" />

                <el-table-column property="city" :label="$t('system.assetsManage.belongCity')" />

                <el-table-column property="tariffName" :label="$t('system.assetsManage.postage')" />
            </zs-table>
        </zs-title>

        <zs-title :text="$t('system.deviceManage.attachmentInfo')">
            <zs-table v-loading="tableLoading" :data="tableInfo.assetsList" max-height="300">
                <el-table-column property="id" :label="$t('system.assetsManage.attachmentNumber')" />

                <el-table-column property="assetsName" :label="$t('system.assetsManage.attachmentName')" />

                <el-table-column
                    property="assetsModelNo"
                    :label="$t('system.assetsManage.attachmentModel')"
                />

                <el-table-column property="assetsType" :label="$t('system.assetsManage.attachmentType')" />
            </zs-table>
        </zs-title>
    </zs-dialog>
</template>

<script lang="ts" setup>
import { getAssignedDeviceDetail } from '@/api'

import type { FormInstance } from 'element-plus'

interface ITableInfo {
  assetsList: any[]
  iotCard: any[]
}

interface IProps {
  pk: number
}

const props = defineProps<IProps>()

const formRef = ref<FormInstance>()
const tableInfo = ref<ITableInfo>({
  assetsList: [],
  iotCard: [],
})
const tableLoading = ref<boolean>(false)

onBeforeMount(() => {
  const { pk } = props
  sendGetAssignedDeviceDetail(pk)
})

async function handleDialogConfirm() {
  formRef.value?.validate((valid) => {
    if (valid) {
      console.log('valid')
    }
  })
}

function onDialogClose() {
  formRef.value?.resetFields()
}

// 设备管理-已分配-详情
async function sendGetAssignedDeviceDetail(pk: number) {
  try {
    tableLoading.value = true

    const { data } = await getAssignedDeviceDetail(pk)
    tableInfo.value.assetsList = data.assetsList
    tableInfo.value.iotCard = [data.iotCard]
  } finally {
    tableLoading.value = false
  }
}
</script>
