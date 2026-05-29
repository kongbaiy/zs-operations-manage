<template>
    <zs-dialog
        v-bind="$attrs"
        width="60%"
        :title="getDialogTitle()"
        :confirm-button-text="$t('complete')"
        @confirm="handleDialogConfirm"
        @close="onDialogClose"
    >
        <el-form ref="formRef" :model="formData" :rules="rules">
            <zs-title :text="$t('system.deviceManage.deviceProductionInfo')">
                <zs-table :data="formTableData">
                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.manufacturer') }}
                        </template>

                        <template #default>
                            <el-form-item prop="producer">
                                <el-input
                                    v-model="formData.producer"
                                    :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.manufacturer') })"
                                    maxlength="50"
                                    clearable
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.deviceManage.appearanceDate') }}
                        </template>

                        <template #default>
                            <el-form-item prop="factoryTime">
                                <el-date-picker
                                    v-model="formData.factoryTime"
                                    type="date"
                                    :placeholder="
                                        $t('pleaseSelect', { key: $t('system.deviceManage.appearanceDate') })
                                    "
                                    :editable="false"
                                    class="date-picker"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.deviceManage.configEngineer') }}
                        </template>

                        <template #default>
                            <el-form-item prop="engineer">
                                <el-select
                                    v-model="formData.engineer"
                                    :placeholder="
                                        $t('pleaseSelect', { key: $t('system.deviceManage.configEngineer') })
                                    "
                                    maxlength="30"
                                    clearable
                                    filterable
                                >
                                    <el-option
                                        v-for="item in engineers"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </template>
                    </el-table-column>
                </zs-table>

                <div class="prompt">
                    <img
                        src="@/assets/images/icon/prompt.svg"
                        alt="提示：此处填写内容将为下面清单的设备统一维护产生信息"
                        class="prompt-icon"
                    >
                    提示：此处填写内容将为下面清单的设备统一维护产生信息
                </div>
            </zs-title>
            <zs-title :text="$t('system.deviceManage.deviceList')">
                <zs-table v-loading="tableLoading" :data="tableData" max-height="300">
                    <el-table-column
                        v-if="props.type === 'edit'"
                        property="productNo"
                        :label="$t('deviceSN')"
                    />
                    <el-table-column
                        v-else-if="props.type === 'add'"
                        property="productNo"
                        :label="$t('deviceSN')"
                    >
                        <template #header>
                            <el-popover placement="top-start" :width="480" trigger="hover">
                                <div>
                                    <p>{{ $t('system.deviceManage.model') }}</p>
                                    <p>{{ $t('system.deviceManage.productionDate') }}</p>
                                    <p>{{ $t('system.deviceManage.processingMethod') }}</p>
                                    <p>{{ $t('system.deviceManage.manufacturer') }}</p>
                                    <p>{{ $t('system.deviceManage.bodyColor') }}</p>
                                    <p>{{ $t('system.deviceManage.batchNumber') }}</p>
                                    <p>{{ $t('system.deviceManage.batchNumber') }}</p>
                                </div>
                                <template #reference>
                                    <div class="flex items-center cursor-pointer">
                                        <label class="mr-6px">{{ $t('deviceSN') }}</label>
                                        <el-icon :size="20">
                                            <ep-question-filled />
                                        </el-icon>
                                    </div>
                                </template>
                            </el-popover>
                        </template>

                        <template #default="{ $index }">
                            <el-form-item :prop="`deviceList.${$index}.productNo`" :rules="rules.productNo">
                                <el-input
                                    v-model="formData.deviceList[$index].productNo"
                                    :placeholder="$t('pleaseEnter')"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>
                    <el-table-column property="productModelNo" :label="$t('deviceModel')" />
                    <el-table-column property="macAddr" :label="$t('system.deviceManage.macAddress')" />
                    <el-table-column property="ipAddr">
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.deviceManage.deviceIP') }}
                        </template>
                        <template #default="{ row, $index }">
                            <el-form-item :prop="`deviceList.${$index}.ipAddr`" :rules="rules.ipAddr">
                                <el-input
                                    v-model="formData.deviceList[$index].ipAddr"
                                    :placeholder="$t('pleaseEnter')"
                                    @change="() => (formData.deviceList[$index].pk = row.pk)"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column width="60">
                        <template #default="{ $index }">
                            <el-button
                                v-if="tableData.length > 1"
                                type="danger"
                                link
                                @click="handleDelete($index)"
                            >
                                <ep-delete />
                            </el-button>
                        </template>
                    </el-table-column>
                </zs-table>
            </zs-title>
        </el-form>
    </zs-dialog>
</template>

<script lang="ts" setup>
import { getListEngineer, getNewDeviceInfo, maintenance } from '@/api'

import { useDeleteConfirm } from '@packages/hooks'
import { IP } from '@packages/utils'
import type { ILabelValue } from '@/api/common.interface'
import type { IEngineerQuery, IMaintenanceUpdate } from '@/api/index.interface'
import type { FormInstance, FormRules } from 'element-plus'

export interface IDeviceProductionInfo {
  producer: string
  factoryTime: string
  engineer: string
}

export type Type = 'add' | 'edit'

interface IProps {
  type: Type
  pks: string[]
  productionInfo?: IDeviceProductionInfo
}

const props = defineProps<IProps>()
const emits = defineEmits(['success', 'update:modelValue'])

const { t } = useI18n()

const formRef = ref<FormInstance>()
const formData: Ref = ref<Partial<IMaintenanceUpdate>>({
  deviceList: createDeviceListTemplate(),
})
const rules = reactive<FormRules>({
  producer: [
    {
      required: true,
      message: t('pleaseEnter', { key: t('system.assetsManage.manufacturer') }),
      trigger: 'blur',
    },
  ],
  factoryTime: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('system.deviceManage.appearanceDate') }),
      trigger: 'blur',
    },
  ],
  engineer: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('system.deviceManage.configEngineer') }),
      trigger: 'blur',
    },
  ],
  productNo: [
    {
      required: true,
      message: t('pleaseEnter', { key: t('deviceSN') }),
    },
  ],
  ipAddr: [
    {
      required: true,
      message: t('pleaseEnter', { key: t('system.deviceManage.deviceIP') }),
      pattern: IP,
    },
  ],
})
const formTableData = reactive([{}])
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const engineers = ref<ILabelValue>()

onBeforeMount(() => {
  const { pks, type, productionInfo = {} } = props

  if (type === 'edit') {
    formData.value = {
      ...formData.value,
      ...productionInfo,
    }
  }

  sendGetNewDeviceInfo(pks)
  sendGetListEngineer()
})

const handleDelete = useDeleteConfirm((currentIndex: number) => {
  tableData.value.splice(currentIndex, 1)
})

async function handleDialogConfirm() {
  await formRef.value?.validate((valid) => {
    if (valid) sendMaintenance({ type: props.type, ...formData.value })
  })
}

function onDialogClose() {
  formRef.value?.resetFields()
  emits('update:modelValue', false)
}

function createDeviceListTemplate() {
  return (props.pks || []).map(() => ({
    pk: '',
    productNo: '',
    ipAddr: '',
  }))
}

function getDialogTitle() {
  const { type } = props
  const titles = {
    add: t('system.deviceManage.newDeviceMaintainInfo'),
    edit: t('system.deviceManage.deviceInfoChange'),
  }

  return titles[type]
}

// 根据pk列表获取设备列表
async function sendGetNewDeviceInfo(pks: string[]) {
  try {
    tableLoading.value = true
    const { type } = props
    const { data } = await getNewDeviceInfo(pks)

    tableData.value = data

    if (type === 'edit') {
      formData.value.deviceList = data.map(({ pk, ipAddr }: any) => ({ pk, ipAddr }))
    }
  } finally {
    tableLoading.value = false
  }
}

// 根据名称模糊查询工程师
async function sendGetListEngineer(params?: IEngineerQuery) {
  const { data } = await getListEngineer(params)
  engineers.value = data
}

// 维护设备信息(单一、批量)
async function sendMaintenance(params: IMaintenanceUpdate) {
  await maintenance(params)
  emits('success')
  onDialogClose()
}
</script>

<style lang="scss" scoped>
.prompt {
    @apply inline-flex items-center p-y-1 p-x-3 font-size-3.5 color-#FB5A5A bg-[rgba(245,108,108,0.08)] rd-1;

    .prompt-icon {
        @apply mr-1 w-4.5 h-4.5;
    }
}

:deep(.el-date-editor.el-input) {
    @apply important-w-full;
}
</style>
