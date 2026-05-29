<template>
    <zs-dialog
        v-bind="$attrs" width="68%" :title="titleMap[type]" :confirm-button-text="$t('complete')"
        :confirm-loading="dialogLoading" @confirm="handleDialogConfirm" @close="handleDialogClose"
    >
        <zs-title :text="$t('attachment', { endKey: $t('info') })">
            <el-form ref="formRef" :model="formData">
                <zs-table :data="formData" :show-overflow-tooltip="false" max-height="450">
                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.attachmentName') }}
                        </template>

                        <template #default="{ $index, row }">
                            <el-form-item :prop="`${$index}.assetsName`" :rules="rules.assetsName">
                                <el-input
                                    v-model="row.assetsName" :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.attachmentName') })
                                    " maxlength="50"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.attachmentModel') }}
                        </template>

                        <template #default="{ $index, row }">
                            <el-form-item :prop="`${$index}.assetsModelNo`" :rules="rules.assetsModelNo">
                                <el-input
                                    v-model="row.assetsModelNo" :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.attachmentModel') })
                                    " maxlength="50"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.attachmentType') }}
                        </template>

                        <template #default="{ $index, row }">
                            <el-form-item :prop="`${$index}.assetsType`" :rules="rules.assetsType">
                                <el-select
                                    v-model="row.assetsType" :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.attachmentType') })
                                    "
                                >
                                    <el-option
                                        v-for="item in enumStore.data?.assetsType" :key="item.value"
                                        :label="item.label" :value="item.value"
                                    />
                                </el-select>
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column :label="$t('system.assetsManage.manufacturer')">
                        <template #default="{ $index, row }">
                            <el-form-item :prop="`${$index}.manufacture`">
                                <el-input
                                    v-model="row.manufacture"
                                    :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.manufacturer') })"
                                    maxlength="50"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column :label="$t('system.assetsManage.deviceSerialNumber')">
                        <template #default="{ $index, row }">
                            <el-form-item :prop="`${$index}.sns`">
                                <el-input
                                    v-model="row.sns" :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.deviceSerialNumber') })
                                    " maxlength="50" @change="handleSnsChange(row)"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('quantity') }}
                        </template>

                        <template #default="{ $index, row }">
                            <el-form-item :prop="`${$index}.total`" :rules="rules.total">
                                <el-input
                                    v-model="row.total" :disabled="row.sns.length > 0"
                                    :placeholder="$t('pleaseEnter', { key: $t('quantity') })" maxlength="5"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

                    <el-table-column width="60">
                        <template #default="{ $index }">
                            <el-form-item>
                                <el-button
                                    v-if="formData.length > 1" link type="danger"
                                    @click="handleAttachmentDelete($index)"
                                >
                                    <ep-delete />
                                </el-button>
                            </el-form-item>
                        </template>
                    </el-table-column>
                </zs-table>
            </el-form>
        </zs-title>

        <el-button v-if="type === 'add'" link type="primary" @click="handleAttachmentAdd">
            <ep-circle-plus class="mr-1.25" />
            {{ $t('system.assetsManage.addAttachment') }}
        </el-button>
    </zs-dialog>
</template>

<script lang="ts" setup>
import {
    attachmentBatchCreate,
    attachmentBatchEdit,
    getAttachmentBatchDetail,
} from '@/api/assets-manage/index'

import { useEnumStore } from '@/stores/enum/asset-manage'
import { useDeleteConfirm } from '@packages/hooks'
import { ZN_LETTER_NUMBER } from '@packages/utils'
import type { IAttachmentBatchCreate } from '@/api/assets-manage/index.interface'

import type { FormInstance, FormRules } from 'element-plus'

type Type = 'add' | 'edit'

interface IProps {
    type: Type
    pk?: number
}

const props = defineProps<IProps>()
const emits = defineEmits(['success', 'update:modelValue'])

function getFormDataTemplate(): Partial<IAttachmentBatchCreate> {
    return {
        assetsName: '',
        assetsModelNo: '',
        assetsType: '',
        manufacture: '',
        sns: '',
        total: '',
    }
}

const { t } = useI18n()

const enumStore = useEnumStore()

const formRef = ref<FormInstance>()
const formData: Ref = ref<Partial<IAttachmentBatchCreate>[]>([getFormDataTemplate()])
const rules = reactive<FormRules>({
    assetsName: [
        {
            required: true,
            message: t('pleaseEnter', { key: t('system.assetsManage.attachmentName') }),
            trigger: 'blur',
        },
        { pattern: ZN_LETTER_NUMBER, message: t('system.prompt.iccidFormatError') },
    ],
    assetsModelNo: [
        {
            required: true,
            message: t('pleaseEnter', { key: t('system.assetsManage.attachmentModel') }),
            trigger: 'blur',
        },
        { pattern: ZN_LETTER_NUMBER, message: t('system.prompt.iccidFormatError') },
    ],
    assetsType: [
        {
            required: true,
            message: t('pleaseEnter', { key: t('system.assetsManage.attachmentType') }),
            trigger: 'blur',
        },
    ],
    total: [
        {
            validator: (_, value: number, callback: (...args: any) => void) => {
                if (/\D/.test(value.toString()) || !value)
                    callback(new Error(t('pleaseEnter', { key: t('quantity') })))
                else if (value < 1) callback(new Error(t('system.prompt.numberZeroError')))
                else if (value > 99999) callback(new Error(t('system.prompt.maxNumber99999')))
                else callback()
            },
        },
    ],
})
const dialogLoading = ref<boolean>(false)
const titleMap = {
    add: t('attachment', { startKey: t('create') }),
    edit: t('attachment', { startKey: t('edit') }),
}

onBeforeMount(() => {
    const { type, pk } = props

    if (type === 'edit' && pk) sendGetAttachmentBatchDetail(pk)
})

function handleSnsChange(row: any) {
    row.total = 1
}

function handleAttachmentAdd() {
    formData.value.push(getFormDataTemplate())
}

const handleAttachmentDelete = useDeleteConfirm((currentIndex: number) => {
    formData.value.splice(currentIndex, 1)
})

async function handleDialogConfirm() {
    await formRef.value?.validate?.((valid) => {
        if (!valid) return

        if (props.type === 'add') sendAttachmentBatchCreate(formData.value)
        else sendAttachmentBatchEdit(formData.value?.[0])
    })
}

function handleDialogClose() {
    formRef.value?.resetFields?.()
    emits('update:modelValue', false)
}

// 获取附件管理-新设备-批量新增
async function sendAttachmentBatchCreate(params: IAttachmentBatchCreate[]) {
    try {
        dialogLoading.value = true

        await attachmentBatchCreate(params)
        emits('success')
        handleDialogClose()
    } finally {
        dialogLoading.value = false
    }
}

// 获取附件管理-新设备-详情
async function sendGetAttachmentBatchDetail(pk: number) {
    const { data } = await getAttachmentBatchDetail(pk)

    formData.value = [data]
}

// 资费管理-修改
async function sendAttachmentBatchEdit(params: IAttachmentBatchCreate) {
    try {
        dialogLoading.value = true

        await attachmentBatchEdit(params)
        emits('success')
        handleDialogClose()
    } finally {
        dialogLoading.value = false
    }
}
</script>
