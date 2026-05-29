<template>
    <div class="hospital-container">
        <div class="hospital-container-left">
            <el-form ref="formRef" :model="formData" :rules="rules">
                <zs-title :text="$t('deviceManage.hospitalInfo')">
                    <template #titleRight>
                        <el-button :loading="formLoading" type="primary" @click="handleFormSubmit">
                            完成
                        </el-button>
                    </template>

                    <zs-table :data="formTableData">
                        <el-table-column>
                            <template #header>
                                <span class="color-danger">*</span>
                                {{ $t('deviceManage.hospital') }}
                            </template>

                            <template #default>
                                <el-form-item prop="institutionCode">
                                    <el-select
                                        v-model="formData.institutionCode"
                                        :placeholder="$t('pleaseSelect', { key: $t('assetsManage.organization') })"
                                        :loading="hospitalsLoading"
                                        clearable
                                        filterable
                                        remote
                                        reserve-keyword
                                        @change="changeOrg"
                                        @clear="handleHospitalSearch"
                                    >
                                        <el-option
                                            v-for="item in hospitals"
                                            :key="item.value"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                                </el-form-item>
                            </template>
                        </el-table-column>

                        <el-table-column :label="$t('deviceManage.department')">
                            <template #default>
                                <el-form-item prop="institutionDepartment">
                                    <el-select
                                        v-model="formData.institutionDepartment"
                                        :placeholder="$t('pleaseSelect', { key: $t('assetsManage.departmental') })"
                                        maxlength="30"
                                        filterable
                                        clearable
                                    >
                                        <el-option
                                            v-for="item in departments"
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
                                {{ $t('assetsManage.hospitalOrder') }}
                            </template>

                            <template #default>
                                <el-form-item prop="institutionOrder">
                                    <el-select
                                        v-model="formData.institutionOrder"
                                        :disabled="!formData.institutionCode"
                                        :placeholder="
                                            $t('pleaseSelect', { key: $t('assetsManage.hospitalOrder') })
                                        "
                                        maxlength="30"
                                        filterable
                                        clearable
                                    >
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

                    <div class="prompt">
                        <img src="@/assets/images/icon/prompt.svg" alt="提示" class="prompt-icon">
                        {{ $t('deviceManage.tips') }}
                    </div>
                </zs-title>

                <zs-title :text="$t('system.deviceManage.deviceList')">
                    <zs-table
                        v-loading="tableLoading"
                        :data="tableData"
                        row-key="pk"
                        class="device-list-table"
                    >
                        <el-table-column property="productNo" :label="$t('deviceNumber')" fixed="left" />

                        <el-table-column property="productModelNo" :label="$t('deviceModel')" />

                        <el-table-column property="agentName" :label="$t('system.deviceManage.agent')" />

                        <el-table-column width="200">
                            <template #header>
                                <!-- <span class="color-danger">*</span> -->
                                {{ $t('system.deviceManage.IoTCardNumber') }}
                            </template>
                            <!-- 新需求为非必填 -->
                            <!-- :rules="[
                    {
                      validator: (_rule: any, _value: any, callback: Function) =>
                        handleIccidRule(row, callback)
                    }
                  ]" -->
                            <template #default="{ row }">
                                <el-form-item
                                    prop="empty"
                                >
                                    <el-button v-if="!row.iccid" type="primary" link @click="handleHospitalAdd(row)">
                                        {{ $t('deviceManage.selectedAdd') }}
                                    </el-button>

                                    <el-tag v-else type="info" closable @close="handleHospitalDelete(row)">
                                        {{ row.iccid }}
                                    </el-tag>
                                </el-form-item>
                            </template>
                        </el-table-column>

                        <el-table-column :label="$t('system.deviceManage.accessories')" width="200">
                            <template #default="{ row }">
                                <el-form-item>
                                    <div class="flex flex-col">
                                        <el-tag
                                            v-for="(item, index) in row.attachmentList"
                                            :key="item.pk"
                                            type="info"
                                            closable
                                            @close="handleAttachmentDelete(index, row)"
                                        >
                                            {{ item.assetsType }}
                                        </el-tag>

                                        <el-button type="primary" link @click="handleAttachmentAdd(row)">
                                            选择添加
                                        </el-button>
                                    </div>
                                </el-form-item>
                            </template>
                        </el-table-column>

                        <el-table-column property="name" width="80" :label="$t('operate')" fixed="right">
                            <template #default="{ $index }">
                                <el-button
                                    v-if="tableData.length > 1"
                                    type="danger"
                                    link
                                    @click="handleTableDelete($index)"
                                >
                                    <ep-delete />
                                </el-button>
                            </template>
                        </el-table-column>
                    </zs-table>
                </zs-title>
            </el-form>
        </div>

        <div class="hospital-container-right">
            <!-- 可用号卡 -->
            <card-number
                v-if="visibleComponent === EComponent.cardNumber"
                v-model="cardNumberRadioValue"
                :disabled="cardNumberDisabled"
            />

            <!-- 可用附件 -->
            <attachment v-else v-model="attachmentSelection" :disabled="attachmentDisabled" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import {
  assignedHospital,
  getListDepartmentByOrgCode,
  getListHospital,
  getListHospitalByPks,
  getListHospitalOrder,
} from '@/api/device-manage/index'
import { useDeleteConfirm } from '@packages/hooks'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import type { ILabelValue } from '@/api/common.interface'
import type { IDepartmentQuery, IHospitalAllocate } from '@/api/index.interface'

import type { FormInstance, FormRules } from 'element-plus'
import Attachment from './attachment.vue'
import CardNumber from './card-number.vue'

enum EComponent {
  cardNumber,
  attachment,
}

const { t } = useI18n()
const router = useRouter()

// 左侧表单 table 部分
const formTableData = ref<any[]>([{}])

/* start 下拉框数据部分 */
const hospitals = ref<ILabelValue[]>([])
const hospitalsLoading = ref<boolean>(false)
const departments = ref<ILabelValue[]>([])
const hospitalOrder = ref<ILabelValue[]>([])
/* end 下拉框数据部分 */

const formLoading = ref<boolean>(false)
const formRef = ref<FormInstance>()
const formData = ref<IHospitalAllocate>({
  deviceDtoList: [],
  institutionCode: '',
  institutionDepartment: '',
  institutionOrder: '',
})
const rules = reactive<FormRules>({
  institutionCode: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('assetsManage.organization') }),
      trigger: 'blur',
    },
  ],
  institutionOrder: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('assetsManage.hospitalOrder') }),
      trigger: 'blur',
    },
  ],
})
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)

// 右侧 table 部分
const visibleComponent = ref<EComponent>(0)
const cardNumberDisabled = ref<string[]>([])
const cardNumberRadioValue = ref<string>('')
const attachmentDisabled = ref<string[]>([])
const attachmentSelection = ref<any[]>([])

// watch(
//   () => formData.value.institutionCode,
//   (newValue: string) => {
//     sendGetListDepartmentByOrgCode({
//       orgCode: newValue
//     })
//     if (newValue) {
//       sendGetListHospitalOrder(newValue)
//     }
//   }
// )

onBeforeMount(() => {
  const allocateHospitalPks = JSON.parse(
    (sessionStorage.getItem('allocateHospitalPks') as string) || '[]',
  )
  sendGetListHospital()
  sendGetListHospitalByPks(allocateHospitalPks)
})

onMounted(() => {
  resetScrollBarWrapPadding('0')
})

onUnmounted(() => {
  sessionStorage.removeItem('allocateHospitalPks')
  resetScrollBarWrapPadding('20px')
})

function changeOrg(value: string) {
  if (value) {
    sendGetListDepartmentByOrgCode({ orgCode: value })
    sendGetListHospitalOrder(value)
  }
}

// 医院远程搜索
function handleHospitalSearch(query: string) {
  if (query) sendGetListHospital(query)
  departments.value = []
}

// 动态验证 table iccid
// function handleIccidRule(tableDataItem: any, ruleCallback: Function) {
//   const currentIccidSize = tableData.value.filter(
//     (item: any) => item.iccid === tableDataItem.iccid
//   ).length

//   if (!tableDataItem.iccid)
//     ruleCallback(new Error(t('pleaseAdd', { key: t('system.deviceManage.IoTCardNumber') })))
//   else if (currentIccidSize > 1) ruleCallback(new Error(t('system.prompt.iccidRepeatError')))
//   else ruleCallback()
// }

// 添加可用卡号
function handleHospitalAdd(tableDataItem: any) {
  console.log(tableDataItem, 'tableDataItem')
  if (visibleComponent.value !== EComponent.cardNumber) {
    visibleComponent.value = EComponent.cardNumber
    return
  }

  if (!cardNumberRadioValue.value) {
    ElMessage.warning(t('pleaseSelect', { key: t('system.deviceManage.availableCardNumber') }))
    return
  }

  tableDataItem.iccid = cardNumberRadioValue.value
  cardNumberDisabled.value.push(cardNumberRadioValue.value!)
  cardNumberRadioValue.value = ''
}

// 删除可用卡号
function handleHospitalDelete(tableDataItem: any) {
  const index = cardNumberDisabled.value.findIndex((v: string) => v === tableDataItem.iccid)

  if (index >= 0) cardNumberDisabled.value.splice(index, 1)
  delete tableDataItem.iccid
}

// 添加可以用附件
function handleAttachmentAdd(tableDataItem: any) {
  if (visibleComponent.value !== EComponent.attachment) {
    visibleComponent.value = EComponent.attachment
    return
  }

  const { length } = attachmentSelection.value
  const lastAttachmentSelection = attachmentSelection.value[length - 1]

  if (!length) {
    ElMessage.warning(t('pleaseSelect', { key: t('system.deviceManage.availableAttachment') }))
    return
  }

  if (attachmentDisabled.value.includes(lastAttachmentSelection.pk)) {
    ElMessage.warning(t('system.deviceManage.addNewAvailableAttachment'))
    return
  }

  if (!tableDataItem.attachmentList) tableDataItem.attachmentList = []

  attachmentSelection.value.forEach((item: any) => {
    if (!item.disabled) {
      tableDataItem.attachmentList.push(item)
      attachmentDisabled.value.push(item.pk)
    }
  })
}

// 删除可以用附件
function handleAttachmentDelete(currentIndex: number, tableDataItem: any) {
  const index = attachmentDisabled.value.findIndex(
    (v: string) => v === tableDataItem.attachmentList?.[currentIndex]?.pk,
  )

  if (index >= 0) attachmentDisabled.value.splice(index, 1)
  tableDataItem.attachmentList.splice(currentIndex, 1)
}

// 删除表格行
const handleTableDelete = useDeleteConfirm((currentIndex: number) => {
  const { attachmentList = [], iccid } = tableData.value[currentIndex]
  const cardNumberIndex = cardNumberDisabled.value.findIndex((v: string) => v === iccid)

  cardNumberDisabled.value.splice(cardNumberIndex, 1)
  attachmentDisabled.value = attachmentDisabled.value.filter((v: string) => {
    const hasValue = attachmentList.find((item: any) => item.pk === v)
    return !hasValue ? v : null
  })
  tableData.value.splice(currentIndex, 1)
})

// 完成提交
function handleFormSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      const deviceDtoList = tableData.value.map((tItem: any) => {
        const { iccid, productNo } = tItem
        const attachmentPks = tItem?.attachmentList?.map((aItem: any) => aItem.pk) || []

        return {
          iccid,
          productNo,
          attachmentPks,
        }
      })
      sendAssignedHospital({
        ...formData.value,
        deviceDtoList,
      })
    }
  })
}

// 重置内容容器 wrap padding
function resetScrollBarWrapPadding(value: string) {
  const scrollbarWrap = document.querySelector('.el-main .el-scrollbar__wrap') as HTMLElement
  scrollbarWrap.style.setProperty('padding', value)
}

// 查询医院列表
async function sendGetListHospital(hospitalName: string = '') {
  try {
    hospitalsLoading.value = true
    const { data } = await getListHospital(hospitalName)

    hospitals.value = data
  } finally {
    hospitalsLoading.value = false
  }
}

// 查询科室
async function sendGetListDepartmentByOrgCode(params: IDepartmentQuery) {
  const { data } = await getListDepartmentByOrgCode(params)
  departments.value = data
}

// 医院关联订单
async function sendGetListHospitalOrder(institutionCode: string) {
  const { data } = await getListHospitalOrder(institutionCode)
  hospitalOrder.value = data
}

// 医院分配详细查询
async function sendGetListHospitalByPks(pks: string[]) {
  try {
    tableLoading.value = true
    const { data } = await getListHospitalByPks(pks)

    tableData.value = data
  } finally {
    tableLoading.value = false
  }
}

// 分配医院(单一、批量)
async function sendAssignedHospital(params: IHospitalAllocate) {
  try {
    formLoading.value = true
    await assignedHospital(params)

    router.go(-1)
  } finally {
    formLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.hospital-container {
    @apply relative flex min-h-full;

    &::after {
        /* stylelint-disable-next-line @stylistic/string-quotes */
        content: '';

        @apply absolute top-0 left-50% w-1px h-full bg-#D9D9D9;
    }

    .hospital-container-left,
    .hospital-container-right {
        @apply p-y-6.25 p-x-4.5 w-50% h-full;
    }
}

.prompt {
    @apply inline-flex items-center p-y-1 p-x-3 font-size-3.5 color-#FB5A5A bg-[rgba(245,108,108,0.08)] rd-1;

    .prompt-icon {
        @apply mr-1 w-4.5 h-4.5;
    }
}

// .device-list-table :deep(.el-form-item) {
//   margin-bottom: 0;
// }
</style>
