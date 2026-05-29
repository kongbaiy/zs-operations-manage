<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetAttachmentList">
        <el-form-item prop="assetsType">
            <el-select
                v-model="queryForm.assetsType"
                :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.attachmentType') })"
                clearable
                filterable
            >
                <el-option
                    v-for="item in enumStore.data?.assetsType"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>

        <el-form-item prop="createdTimes">
            <el-date-picker
                v-model="queryForm.createdTimes"
                type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('create') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('create') })"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
            />
        </el-form-item>

        <el-form-item prop="dropDownVal">
            <el-input
                v-model="queryForm.dropDownVal"
                :placeholder="$t('pleaseEnter', { key: $t('keyword') })"
                maxlength="30"
                clearable
            >
                <template #append>
                    <el-form-item prop="dropDownKey" :style="{ margin: 0 }">
                        <el-select
                            v-model="queryForm.dropDownKey"
                            :placeholder="$t('keyword')"
                            :style="{ width: '100px' }"
                            clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.attachmentType"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </template>
            </el-input>
        </el-form-item>
    </zs-form-layout>

    <el-row :gutter="20">
        <el-col>
            <el-button type="primary" @click="handleOpenAddEdit('add')">
                {{ $t('system.assetsManage.batchAddAttachment') }}
            </el-button>

            <el-button type="danger" :disabled="!selectionPks.length" @click="handleDelete(selectionPks)">
                {{ $t('system.assetsManage.batchDelete') }}
            </el-button>
        </el-col>
    </el-row>

    <zs-table
        v-loading="tableLoading"
        :data="tableData"
        class="mt-5 w-full"
        @selection-change="handleSelectionChange"
    >
        <el-table-column type="selection" width="40" fixed="left" />

        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column
            property="id"
            :label="$t('system.assetsManage.attachmentNumber')"
            width="200"
            fixed="left"
        />

        <el-table-column property="sns" :label="$t('system.assetsManage.deviceSerialNumber')" />

        <el-table-column property="assetsName" :label="$t('system.assetsManage.attachmentName')" />

        <el-table-column property="assetsModelNo" :label="$t('system.assetsManage.attachmentModel')" />

        <el-table-column property="assetsType" :label="$t('system.assetsManage.attachmentType')" />

        <el-table-column property="manufacture" :label="$t('system.assetsManage.manufacturer')" />

        <el-table-column property="createTime" :label="$t('system.assetsManage.newAddTime')" />

        <el-table-column
            :label="$t('operate')"
            width="100"
            fixed="right"
            :show-overflow-tooltip="false"
        >
            <template #default="{ row }">
                <el-button link type="primary" @click="handleOpenAddEdit('edit', row.pk)">
                    <ep-edit />
                </el-button>

                <el-button link type="danger" @click="handleDelete([row.pk])">
                    <ep-delete />
                </el-button>
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="sendGetAttachmentList"
    />

    <add-edit
        v-if="openAddEdit"
        v-model="openAddEdit"
        :type="addEditType"
        :pk="pk"
        @success="sendGetAttachmentList"
    />
</template>

<script lang="ts" setup>
import { attachmentDelete, getAttachmentList } from '@/api/assets-manage/index'
import { useEnumStore } from '@/stores/enum/asset-manage'

import { useDeleteConfirm, useQuery } from '@packages/hooks'
import type { IAttachmentQuery } from '@/api/assets-manage/index.interface'

import AddEdit from './add-edit.vue'

type Type = 'add' | 'edit'

const { queryForm, totalCount } = useQuery<IAttachmentQuery>()

const enumStore = useEnumStore()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const selectionPks = ref<string[]>([])
const openAddEdit = ref<boolean>(false)
const addEditType = ref<Type>('add')
const pk = ref<number>()

sendGetAttachmentList()

function handleSelectionChange(data: any[]) {
  selectionPks.value = data.map(item => item.pk)
}

// 新增或编辑 dialog
function handleOpenAddEdit(type: Type, currentPk?: number) {
  addEditType.value = type
  openAddEdit.value = true
  pk.value = currentPk
}

// 删除
const handleDelete = useDeleteConfirm(sendAttachmentDelete, sendGetAttachmentList)

// 获取附件管理-新设备-列表
async function sendGetAttachmentList() {
  try {
    tableLoading.value = true
    const { data, page } = await getAttachmentList(queryForm)

    tableData.value = data
    totalCount.value = page.total
  } finally {
    tableLoading.value = false
  }
}

// 资费删除
async function sendAttachmentDelete(pks: string[]) {
  await attachmentDelete(pks)
  selectionPks.value = []
}
</script>
