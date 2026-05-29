<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetPostageList">
        <el-form-item prop="operator">
            <el-select
                v-model="queryForm.operator"
                :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.operators') })" clearable filterable
            >
                <el-option
                    v-for="item in enumStore.data?.operatorList" :key="item.value" :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>

        <el-form-item prop="province">
            <el-cascader
                v-model="queryForm.province"
                :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.belongProvince') })" :options="regionStore.data"
                :props="regionCascaderProps" clearable filterable
            />
        </el-form-item>

        <el-form-item prop="createdTimes">
            <el-date-picker
                v-model="queryForm.createdTimes" type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('system.assetsManage.add') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('system.assetsManage.add') })" format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
            />
        </el-form-item>

        <el-form-item prop="dropDownVal">
            <el-input
                v-model="queryForm.dropDownVal" :placeholder="$t('pleaseEnter', { key: $t('keyword') })" maxlength="30"
                clearable
            >
                <template #append>
                    <el-form-item prop="dropDownKey" :style="{ margin: 0 }">
                        <el-select
                            v-model="queryForm.dropDownKey" :placeholder="$t('keyword')" :style="{ width: '100px' }"
                            clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.tariffType" :key="item.value" :label="item.label"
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
                {{ $t('system.assetsManage.addPostage') }}
            </el-button>

            <el-button type="danger" :disabled="!selectionPks.length" @click="handleDelete(selectionPks)">
                {{ $t('batch', { key: $t('delete') }) }}
            </el-button>
        </el-col>
    </el-row>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="40" fixed="left" />

        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column property="tariffName" :label="$t('system.assetsManage.postageName')" width="300" fixed="left" />

        <el-table-column property="operator" :label="$t('system.assetsManage.operators')" />

        <el-table-column property="province" :label="$t('system.assetsManage.belongProvince')" />

        <el-table-column property="city" :label="$t('system.assetsManage.belongCity')" />

        <el-table-column property="tariffDescription" :label="$t('system.assetsManage.postageDesc')" />

        <el-table-column property="createTime" :label="$t('system.assetsManage.addDate')" />

        <el-table-column :label="$t('operate')" width="100" fixed="right" :show-overflow-tooltip="false">
            <template #default="scope">
                <el-button link type="primary" @click="handleOpenAddEdit('edit', scope.row.pk)">
                    <ep-edit />
                </el-button>
                <el-button link type="danger" @click="handleDelete([scope.row.pk])">
                    <ep-delete />
                </el-button>
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="sendGetPostageList"
    />

    <add-edit v-if="openAddEdit" v-model="openAddEdit" :type="addEditType" :pk="pk" @success="sendGetPostageList" />
</template>

<script lang="ts" setup>
import { getPostageList, postageDelete } from '@/api/assets-manage/index'

import { useEnumStore } from '@/stores/enum/asset-manage'
import { useRegionStore } from '@/stores/region/asset-manage'

import { useDeleteConfirm, useQuery } from '@packages/hooks'
import type { IPostageListQuery } from '@/api/assets-manage/index.interface.ts'
import type { CascaderProps } from 'element-plus'
import AddEdit from './component/add-edit.vue'

type Type = 'add' | 'edit'

const { queryForm, totalCount } = useQuery<IPostageListQuery>()
const enumStore = useEnumStore()
const regionStore = useRegionStore()

const regionCascaderProps = ref<CascaderProps>({
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
})
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const selectionPks = ref<string[]>([])
const openAddEdit = ref<boolean>(false)
const addEditType = ref<Type>('add')
const pk = ref<number>()

sendGetPostageList()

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
const handleDelete = useDeleteConfirm(sendPostageDelete, sendGetPostageList)

// 获取资费列表
async function sendGetPostageList() {
  try {
    tableLoading.value = true
    const [province, city] = queryForm.province || []

    const { data, page } = await getPostageList({
      ...queryForm,
      province,
      city,
    })

    tableData.value = data
    totalCount.value = page.total
    tableLoading.value = false
  } catch {
    tableLoading.value = false
  }
}

// 资费删除
async function sendPostageDelete(pks: string[]) {
  await postageDelete(pks)
  selectionPks.value = []
}
</script>
