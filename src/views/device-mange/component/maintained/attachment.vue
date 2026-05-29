<template>
    <zs-title :text="$t('system.deviceManage.availableAttachment')">
        <el-form ref="formRef" :model="queryForm">
            <el-row :gutter="20">
                <el-col :span="8">
                    <el-form-item prop="id">
                        <el-input
                            v-model="queryForm.id"
                            :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.attachmentNumber') })"
                            clearable
                        />
                    </el-form-item>
                </el-col>

                <el-col :span="8">
                    <el-button type="primary" @click="formSubmit">
                        查询
                    </el-button>
                    <el-button @click="formReset">
                        重置
                    </el-button>
                </el-col>
            </el-row>

            <el-row :gutter="20">
                <el-col :span="8">
                    <el-form-item prop="assetsType">
                        <el-select
                            v-model="queryForm.assetsType"
                            :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.attachmentType') })"
                            clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.assetsType"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>

        <zs-table
            ref="tableRef"
            v-loading="tableLoading"
            :data="tableData"
            row-key="pk"
            :stripe="false"
            highlight-current-row
            :row-style="setRowStyle"
            @selection-change="handleSelectionChange"
        >
            <el-table-column type="selection" width="40" fixed="left" :selectable="getSelectable" />

            <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

            <el-table-column
                property="id"
                :label="$t('system.assetsManage.attachmentNumber')"
                width="200"
                fixed="left"
            />

            <el-table-column property="assetsName" :label="$t('system.assetsManage.attachmentName')" />

            <el-table-column
                property="assetsModelNo"
                :label="$t('system.assetsManage.attachmentModel')"
            />

            <el-table-column property="assetsType" :label="$t('system.assetsManage.attachmentType')" />
        </zs-table>

        <zs-pagination
            v-model:current-page="queryForm.page"
            v-model:page-size="queryForm.limit"
            :total="totalCount"
            @change="sendGetAttachmentList"
        />
    </zs-title>
</template>

<script lang="ts" setup>
import { getAttachmentList } from '@/api/assets-manage/index'
import { useEnumStore } from '@/stores/enum/asset-manage'

import { useQuery } from '@packages/hooks'
import type { IAttachmentQuery } from '@/api/index.interface'
import type { FormInstance } from 'element-plus'

interface IProps {
  disabled: string[]
  modelValue: any[]
}

const props = defineProps<IProps>()
const emits = defineEmits(['update:modelValue'])

const { queryForm, totalCount } = useQuery<IAttachmentQuery>()
const enumStore = useEnumStore()

const formRef = ref<FormInstance>()
const tableRef = ref<any>()
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)

watch(() => props.disabled, setDisabled, {
  deep: true,
})

sendGetAttachmentList()

function formSubmit() {
  sendGetAttachmentList()
}

function formReset() {
  formRef.value?.resetFields()
  sendGetAttachmentList()
}

function handleSelectionChange(selection: IProps['modelValue']) {
  emits('update:modelValue', selection)
}

function setRowStyle({ row }: any) {
  if (row.disabled) {
    return {
      background: '#f5f7fa',
    }
}

  return {}
}

function setSelection(row: any, type: boolean = false) {
  const { toggleRowSelection } = tableRef.value.table

  toggleRowSelection?.(row, type)
}

function setDisabled(disabled: IProps['disabled']) {
  tableData.value.forEach((item: any) => {
    if (disabled.includes(item.pk)) {
      item.disabled = true
      setSelection(item, true)
    } else { item.disabled = false
}
  })
}

// 获取表格是否可选
function getSelectable(row: any) {
  if (row.disabled) return false
  return true
}

// 获取附件管理-新设备-列表
async function sendGetAttachmentList() {
  try {
    tableLoading.value = true
    const { data, page } = await getAttachmentList(queryForm)

    tableData.value = data
    totalCount.value = page.total
    nextTick(() => {
      setDisabled(props.disabled)
    })
  } finally {
    tableLoading.value = false
  }
}
</script>
