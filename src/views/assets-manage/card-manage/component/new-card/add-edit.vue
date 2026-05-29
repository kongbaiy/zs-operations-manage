<template>
    <zs-dialog
        v-bind="$attrs"
        :title="titleMap[type]"
        width="702"
        :confirm-button-text="$t('complete')"
        :confirm-loading="dialogLoading"
        @confirm="handleDialogConfirm"
        @close="handleDialogClose"
    >
        <el-form ref="formRef" :model="formData" :rules="rules" class="p-x-14">
            <zs-title :text="$t('system.assetsManage.IoTCardInfo')">
                <zs-table :data="tableData" :show-overflow-tooltip="false">
                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.operators') }}
                        </template>

                        <template #default>
                            <el-form-item prop="operator">
                                <el-select
                                    v-model="formData.operator"
                                    :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.operators') })"
                                    clearable
                                    @change="handleSelectChange"
                                >
                                    <el-option
                                        v-for="item in enumStore.data?.operatorList"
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
                            {{ $t('system.assetsManage.belongPlace') }}
                        </template>

                        <template #default>
                            <el-form-item prop="province">
                                <el-cascader
                                    v-model="formData.province"
                                    :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.belongPlace') })"
                                    :options="regionStore.data"
                                    :props="regionCascaderProps"
                                    clearable
                                    filterable
                                    @change="handleSelectChange"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.postage') }}
                        </template>

                        <template #default>
                            <el-form-item prop="tariffFk">
                                <el-select
                                    v-model="formData.tariffFk"
                                    :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.postage') })"
                                    clearable
                                >
                                    <el-option
                                        v-for="item in postageEnum"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </template>
                    </el-table-column>
                </zs-table>
            </zs-title>

            <zs-title :text="$t('system.assetsManage.numberCardInfo')">
                <zs-table :data="formData.iccidList" max-height="300">
                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            ICCID
                        </template>

                        <template #default="{ $index }">
                            <el-form-item :prop="$index === 0 ? 'iccidList' : ''">
                                <el-input
                                    v-model="formData.iccidList[$index]"
                                    maxlength="20"
                                    :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.number') })"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column width="60">
                        <template #default="{ $index }">
                            <el-form-item>
                                <el-button
                                    v-if="formData.iccidList.length > 1"
                                    link
                                    type="danger"
                                    @click="handleNumberCardDelete($index)"
                                >
                                    <ep-delete />
                                </el-button>
                            </el-form-item>
                        </template>
                    </el-table-column>
                </zs-table>
            </zs-title>

            <el-button v-if="type === 'add'" link type="primary" @click="handleAddNumberCard">
                <ep-circle-plus class="mr-1.25" />
                {{ $t('system.assetsManage.addNumberCard') }}
            </el-button>
        </el-form>
    </zs-dialog>
</template>

<script lang="ts" setup>
import {
  newCardNumberAdd,
  newCardNumberDetail,
  newCardNumberEdit,
  postageDropDown,
} from '@/api/assets-manage/index'

import { useEnumStore } from '@/stores/enum/asset-manage'
import { useRegionStore } from '@/stores/region/asset-manage'
import { useDeleteConfirm } from '@packages/hooks'
import type {
  ICardNumberAdd,
  ICardNumberEdit,
  IPostageDropDown,
} from '@/api/assets-manage/index.interface'
import type { CascaderProps, FormInstance, FormRules } from 'element-plus'

type Type = 'add' | 'edit'

interface IProps {
  type: Type
  pk?: number
}

const props = defineProps<IProps>()
const emits = defineEmits(['success', 'update:modelValue'])

const { t } = useI18n()

const regionCascaderProps = ref<CascaderProps>({
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
})
const formRef = ref<FormInstance>()
const formData = ref<any>({
  iccidList: [''],
})
const rules = reactive<FormRules>({
  operator: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('system.assetsManage.operators') }),
      trigger: 'blur',
    },
  ],
  province: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('system.assetsManage.belongPlace') }),
      trigger: 'blur',
    },
  ],
  tariffFk: [
    {
      required: true,
      message: t('pleaseSelect', { key: t('system.assetsManage.postage') }),
      trigger: 'blur',
    },
  ],
  iccidList: [
    {
      validator: (_, value: string[], callback: (...args: any) => void) => {
        const isValue = value.some((iccid: string) => iccid)
        const [firstValue] = value

        if (!isValue)
          return callback(new Error(t('pleaseEnter', { key: t('system.assetsManage.number') })))
        else if (firstValue.toString().length < 20 || /\D/.test(firstValue))
          return callback(new Error(t('system.prompt.iccidLengthError')))

        callback()
      },
      trigger: 'blur',
    },
  ],
})
const tableData = reactive([{}])
const postageEnum = ref<any[]>([])
const enumStore = useEnumStore()
const regionStore = useRegionStore()
const dialogLoading = ref<boolean>(false)
const titleMap = {
  add: t('system.assetsManage.newAddNumberCard'),
  edit: t('system.assetsManage.editNumberCard'),
}

onBeforeMount(async () => {
  const { type, pk } = props

  if (type === 'edit' && pk) await sendNewCardNumberDetail(pk)
  sendPostageDropDown()
})

// 添加号卡
function handleAddNumberCard() {
  formData.value.iccidList.push('')
}

// 号卡删除
const handleNumberCardDelete = useDeleteConfirm((currentIndex: number) => {
  formData.value.iccidList.splice(currentIndex, 1)
})

function handleSelectChange() {
  formData.value.tariffFk = ''
  sendPostageDropDown()
}

// 确认提交
async function handleDialogConfirm() {
  await formRef.value?.validate?.((valid) => {
    if (!valid) return

    const { type, pk } = props
    const { iccidList, tariffFk } = formData.value

    if (type === 'add') {
      sendNewCardNumberAdd({
        iccidList,
        tariffFk,
      })
    } else {
      sendNewCardNumberEdit({
        iccid: iccidList[0],
        tariffFk,
        pk: pk as unknown as number,
      })
    }
  })
}

// 关闭
function handleDialogClose() {
  formRef.value?.resetFields?.()
  emits('update:modelValue', false)
}

// 获取资费枚举
async function sendPostageDropDown() {
  const { operator, province = [] } = formData.value
  const { data } = await postageDropDown({
    operator,
    province: province[0],
    city: province[1],
  } as IPostageDropDown)

  postageEnum.value = data
}

// 新增
async function sendNewCardNumberAdd(params: ICardNumberAdd) {
  try {
    dialogLoading.value = true
    await newCardNumberAdd(params)
    emits('success')
    handleDialogClose()
  } finally {
    dialogLoading.value = false
  }
}

// 资费管理-详情（根据 pk 查询）
async function sendNewCardNumberDetail(pk: number) {
  const { data } = await newCardNumberDetail(pk)

  data.iccidList = [data.sns]
  data.province = [data.province, data.city]
  formData.value = data
}

// 物联网卡管理-新卡号-修改
async function sendNewCardNumberEdit(params: ICardNumberEdit) {
  try {
    dialogLoading.value = true
    await newCardNumberEdit(params)
    emits('success')
    handleDialogClose()
  } finally {
    dialogLoading.value = false
  }
}
</script>
