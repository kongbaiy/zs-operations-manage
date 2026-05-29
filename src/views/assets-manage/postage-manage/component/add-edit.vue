<template>
    <zs-dialog
        :title="titleMap[type]" width="702" v-bind="$attrs" :confirm-button-text="$t('complete')"
        :confirm-loading="dialogLoading" @confirm="handleDialogConfirm" @close="handleDialogClose"
    >
        <zs-title :text="$t('system.assetsManage.postageInfo')">
            <el-form ref="formRef" :model="formData" :rules="rules">
                <zs-table :data="tableData" :show-overflow-tooltip="false">
                    <el-table-column>
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.postageName') }}
                        </template>

                        <template #default>
                            <el-form-item prop="tariffName">
                                <el-input
                                    v-model="formData.tariffName"
                                    :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.postageName') })"
                                    maxlength="50"
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>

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
                                >
                                    <el-option
                                        v-for="item in enumStore.data?.operatorList" :key="item.value"
                                        :label="item.label" :value="item.value"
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
                                    :options="regionStore.data" :props="regionCascaderProps" clearable filterable
                                />
                            </el-form-item>
                        </template>
                    </el-table-column>
                </zs-table>

                <el-form-item prop="tariffDescription" :label="$t('system.assetsManage.postageDesc')" required>
                    <el-input
                        v-model="formData.tariffDescription" type="textarea"
                        :placeholder="$t('pleaseEnter', { key: $t('system.assetsManage.postageDesc') })" maxlength="150"
                        :autosize="{ minRows: 4, maxRows: 4 }" show-word-limit
                    />
                </el-form-item>
            </el-form>
        </zs-title>
    </zs-dialog>
</template>

<script lang="ts" setup>
import { postageAdd, postageDetail, postageEdit } from '@/api/assets-manage/index'

import { useEnumStore } from '@/stores/enum/asset-manage'
import { useRegionStore } from '@/stores/region/asset-manage'
import { ZN_LETTER_NUMBER } from '@packages/utils'
import type { IPostageAdd } from '@/api/assets-manage/index.interface'
import type { CascaderProps, FormInstance, FormRules } from 'element-plus'

type Type = 'add' | 'edit'

interface IProps {
    type: Type
    pk?: number
}

const props = defineProps<IProps>()
const emits = defineEmits(['success', 'update:modelValue'])

const { t } = useI18n()
const enumStore = useEnumStore()
const regionStore = useRegionStore()

const regionCascaderProps = ref<CascaderProps>({
    value: 'dictValue',
    label: 'dictLabel',
    children: 'childs',
})
const formRef = ref<FormInstance>()
const formData = ref<any>({})
const rules = reactive<FormRules>({
    tariffName: [
        {
            required: true,
            message: t('pleaseEnter', { key: t('system.assetsManage.postageName') }),
            trigger: 'blur',
        },
        { pattern: ZN_LETTER_NUMBER, message: t('system.prompt.iccidFormatError') },
    ],
    operator: [
        {
            required: true,
            message: t('pleaseSelect', { key: t('system.assetsManage.operators') }),
            trigger: 'change',
        },
    ],
    province: [
        {
            required: true,
            message: t('pleaseSelect', { key: t('system.assetsManage.belongPlace') }),
            trigger: 'change',
        },
    ],
    tariffDescription: [
        {
            required: true,
            message: t('pleaseEnter', { key: t('system.assetsManage.postageDesc') }),
            trigger: 'blur',
        },
        { pattern: ZN_LETTER_NUMBER, message: t('system.prompt.iccidFormatError') },
    ],
})
const tableData = reactive([{}])
const dialogLoading = ref<boolean>(false)

const titleMap = {
    add: t('system.assetsManage.addPostage'),
    edit: t('system.assetsManage.editPostage'),
}
const requestMap = {
    add: sendPostageAdd,
    edit: sendPostageEdit,
}

onBeforeMount(() => {
    const { type, pk } = props

    if (type === 'edit' && pk) sendGetPostageDetail(pk)
})

async function handleDialogConfirm() {
    await formRef.value?.validate?.((valid) => {
        if (!valid) return

        requestMap[props.type]?.(formData.value)
    })
}

function handleDialogClose() {
    formRef.value?.resetFields?.()
    emits('update:modelValue', false)
}

// 资费管理-新增
async function sendPostageAdd(params: IPostageAdd) {
    try {
        const [province, city] = params.province || ([] as any)
        dialogLoading.value = true

        await postageAdd({
            ...params,
            province,
            city,
        })
        emits('success')
        handleDialogClose()
    } finally {
        dialogLoading.value = false
    }
}

// 资费管理-详情（根据 pk 查询）
async function sendGetPostageDetail(pk: number) {
    const { data } = await postageDetail(pk)

    data.province = [data.province, data.city]
    formData.value = data
}

// 资费管理-修改
async function sendPostageEdit(params: IPostageAdd) {
    try {
        const [province, city] = params.province || ([] as any)
        dialogLoading.value = true

        await postageEdit({
            ...params,
            province,
            city,
        })
        emits('success')
        handleDialogClose()
    } finally {
        dialogLoading.value = false
    }
}
</script>
