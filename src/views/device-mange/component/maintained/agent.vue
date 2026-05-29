<template>
    <zs-dialog
        v-bind="$attrs"
        width="532"
        :title="$t('system.deviceManage.relevantAgent')"
        :confirm-button-text="$t('complete')"
        :confirm-loading="dialogLoading"
        @confirm="handleDialogConfirm"
        @close="onDialogClose"
    >
        <zs-title :text="$t('system.deviceManage.agentAndOrderInfo')">
            <el-form ref="formRef" :model="formData" :rules="rules">
                <zs-table :data="formTableData">
                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.deviceManage.agent') }}
                        </template>

                        <template #default>
                            <el-form-item prop="agentId">
                                <el-select v-model="formData.agentId" clearable filterable @change="changeAgent">
                                    <el-option
                                        v-for="item in agents"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('order') }}
                        </template>

                        <template #default>
                            <el-form-item prop="agentOrder">
                                <el-select v-model="formData.agentOrder" filterable clearable>
                                    <el-option
                                        v-for="item in hospitalOrder"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </template>
                    </el-table-column>
                </zs-table>
            </el-form>
            <div class="prompt">
                <img src="@/assets/images/icon/prompt.svg" alt="提示" class="prompt-icon">
                提示：此处填写内容将为下面清单的设备统一维护产生信息
            </div>
        </zs-title>

        <zs-title :text="$t('system.deviceManage.deviceList')">
            <zs-table v-loading="tableLoading" :data="tableData" max-height="300">
                <el-table-column property="productNo" :label="$t('deviceNumber')" />
                <el-table-column property="productModelNo" :label="$t('deviceModel')" />
                <el-table-column width="80">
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
import {
  associatedAgent,
  getListAgent,
  getListAgentByPks,
  getListAgentOrder,
} from '@/api/device-manage/index'

import { useDeleteConfirm } from '@packages/hooks'
import type { ILabelValue } from '@/api/common.interface'
import type { IAssociatedAgent } from '@/api/index.interface'
import type { FormInstance, FormRules } from 'element-plus'

export type Type = 'add' | 'edit'

interface IProps {
  pks: string[]
  // 目前 add 和 edit 逻辑一样，没有在单独对 edit 状态做处理
  type: Type
}

const props = defineProps<IProps>()
const emits = defineEmits(['success', 'update:modelValue'])

const { t } = useI18n()

const formRef = ref<FormInstance>()
const formData = ref<IAssociatedAgent>({
  agentId: '',
  agentOrder: '',
  productNos: [],
})
const formTableData = ref<any>([{}])
const rules = reactive<FormRules>({
  agentId: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('system.deviceManage.agent') }),
      trigger: 'blur',
    },
  ],
  agentOrder: [{ required: true, message: t('pleaseSelect', { key: t('order') }), trigger: 'blur' }],
})
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const agents = ref<ILabelValue[]>([])
const hospitalOrder = ref<ILabelValue[]>([])
const dialogLoading = ref<boolean>(false)

onBeforeMount(() => {
  const { pks } = props

  sendGetListAgentByPks(pks)
  sendGetListAgent()
  sendGetListAgentOrder()
})

watch(
  () => formData.value.agentId,
  (newValue: string) => {
    if (newValue) sendGetListAgentOrder(newValue)
  },
)

function changeAgent() {
  formData.value.agentOrder = ''
}

const handleDelete = useDeleteConfirm((currentIndex: number) => {
  tableData.value.splice(currentIndex, 1)
})

async function handleDialogConfirm() {
  await formRef.value?.validate((valid) => {
    if (valid) {
      const productNos = tableData.value.map((item: any) => item.productNo)
      sendAssociatedAgent({
        ...formData.value,
        productNos,
      })
    }
  })
}

function onDialogClose() {
  formRef.value?.resetFields()
  emits('update:modelValue', false)
}

// 代理商维护详细查询
async function sendGetListAgentByPks(pks: string[]) {
  tableLoading.value = true

  try {
    const { data } = await getListAgentByPks(pks)

    if (props.type === 'edit') {
      const { agentId, agentOrder } = data[0]
      formData.value.agentId = agentId
      formData.value.agentOrder = agentOrder
    }

    tableData.value = data
  } finally {
    tableLoading.value = false
  }
}

// 查询代理商
async function sendGetListAgent() {
  const { data } = await getListAgent()

  agents.value = data
}

// 查询代理商关联订单
async function sendGetListAgentOrder(agentCode: string = '') {
  const { data } = await getListAgentOrder(agentCode)

  hospitalOrder.value = data
}

// 关联代理商(单一、批量)
async function sendAssociatedAgent(params: IAssociatedAgent) {
  try {
    dialogLoading.value = true
    await associatedAgent(params)

    dialogLoading.value = false
    emits('success')
    onDialogClose()
  } catch (error) {
    dialogLoading.value = false
    console.error(error)
  }
}
</script>

<style lang="scss" scoped>
.prompt {
    @apply inline-flex items-center p-y-1 p-x-3 font-size-3.5 color-#FB5A5A bg-[rgba(245,108,108,0.08)] rd-1;

    .prompt-icon {
        @apply mr-1 w-4.5 h-4.5;
    }
}
</style>
