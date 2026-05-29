<template>
    <zs-title :text="$t('system.deviceManage.availableCardNumber')">
        <el-form ref="formRef" :model="queryForm">
            <el-row :gutter="20">
                <el-col :span="8">
                    <el-form-item prop="iccid">
                        <el-input
                            v-model="queryForm.iccid"
                            :placeholder="$t('pleaseEnter', { key: 'ICCID' })"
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
                    <el-form-item prop="operator">
                        <el-select
                            v-model="queryForm.operator"
                            :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.operators') })"
                            clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.operatorList"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>

                <el-col :span="8">
                    <el-form-item prop="province">
                        <el-cascader
                            v-model="queryForm.province"
                            :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.belongProvince') })"
                            :options="regionStore.data"
                            :props="regionCascaderProps"
                            clearable
                            filterable
                        />
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>

        <el-radio-group v-model="radioModel" class="w-full" @change="selectedICCID">
            <zs-table
                v-loading="tableLoading"
                :data="tableData"
                row-key="pk"
                :stripe="false"
                highlight-current-row
                :row-style="setRowStyle"
            >
                <el-table-column width="40" fixed="left">
                    <template #default="{ row }">
                        <el-radio :disabled="row.disabled" :value="row.iccid" />
                    </template>
                </el-table-column>

                <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

                <el-table-column property="iccid" label="ICCID" />

                <el-table-column property="operator" :label="$t('system.assetsManage.operators')" />

                <el-table-column property="province" :label="$t('system.assetsManage.belongProvince')" />

                <el-table-column property="city" :label="$t('system.assetsManage.belongCity')" />

                <el-table-column property="tariffName" :label="$t('system.assetsManage.postage')" />
            </zs-table>
        </el-radio-group>

        <zs-pagination
            v-model:current-page="queryForm.page"
            v-model:page-size="queryForm.limit"
            :total="totalCount"
            @change="sendGetNewCardNumberList"
        />
    </zs-title>
</template>

<script lang="ts" setup>
import { getNewCardNumberList } from '@/api'
import { useEnumStore } from '@/stores/enum/asset-manage'

import { useRegionStore } from '@/stores/region/asset-manage'
import { useQuery } from '@packages/hooks'
import type { ICardNumberQuery } from '@/api/index.interface'
import type { CascaderProps, FormInstance } from 'element-plus'

interface IProps {
  disabled: string[]
  modelValue: string
}

const props = defineProps<IProps>()
const emit = defineEmits(['update:modelValue'])

const radioModel = defineModel<string>('modelValue')

const { queryForm, totalCount } = useQuery<ICardNumberQuery>()
const enumStore = useEnumStore()
const regionStore = useRegionStore()

const formRef = ref<FormInstance>()
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const regionCascaderProps = ref<CascaderProps>({
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
})
watch(() => props.disabled, setDisabled, {
  deep: true,
})

sendGetNewCardNumberList()

function formSubmit() {
  sendGetNewCardNumberList()
}

function formReset() {
  formRef.value?.resetFields()
  sendGetNewCardNumberList()
}

function setRowStyle({ row }: any) {
  if (row.disabled) {
    return {
      background: '#f5f7fa',
    }
}

  return {}
}

function setDisabled(disabled: IProps['disabled']) {
  tableData.value.forEach((item: any) => {
    if (disabled.includes(item.iccid)) item.disabled = true
    else item.disabled = false
  })
}

// 物联网卡管理-新卡号-列表
async function sendGetNewCardNumberList() {
  try {
    tableLoading.value = true
    const [province, city] = queryForm.province || []

    const { data, page } = await getNewCardNumberList({
      ...queryForm,
      province,
      city,
    })

    tableData.value = data
    totalCount.value = page.total
    setDisabled(props.disabled)
  } finally {
    tableLoading.value = false
  }
}

function selectedICCID(id: string) {
  emit('update:modelValue', id)
}
</script>
