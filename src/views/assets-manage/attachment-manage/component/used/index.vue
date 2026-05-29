<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetAttachmentUseList">
        <el-form-item prop="assetsType">
            <el-select
                v-model="queryForm.assetsType"
                :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.attachmentType') })" clearable
                filterable
            >
                <el-option
                    v-for="item in enumStore.data?.assetsType" :key="item.value" :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>

        <el-form-item prop="allocationTimes">
            <el-date-picker
                v-model="queryForm.allocationTimes" type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('system.assetsManage.allocate') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('system.assetsManage.allocate') })" format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
            />
        </el-form-item>

        <el-form-item prop="dropDownVal">
            <el-input
                v-model="queryForm.dropDownVal" :placeholder="$t('pleaseEnter', { key: $t('keyword') })"
                maxlength="30" clearable
            >
                <template #append>
                    <el-form-item prop="dropDownKey" :style="{ margin: 0 }">
                        <el-select
                            v-model="queryForm.dropDownKey" :placeholder="$t('keyword')"
                            :style="{ width: '100px' }" clearable
                        >
                            <el-option
                                v-for="item in enumStore.data?.iotCardType" :key="item.value" :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </template>
            </el-input>
        </el-form-item>
    </zs-form-layout>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full">
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column property="id" :label="$t('system.assetsManage.attachmentNumber')" width="200" fixed="left" />

        <el-table-column property="assetsName" :label="$t('system.assetsManage.attachmentName')" />

        <el-table-column property="assetsModelNo" :label="$t('system.assetsManage.attachmentModel')" />

        <el-table-column property="assetsType" :label="$t('system.assetsManage.attachmentType')" />

        <el-table-column property="sns" :label="$t('deviceNumber')" />

        <el-table-column property="name" :label="$t('deviceModel')" />

        <el-table-column property="institutionName" :label="$t('system.assetsManage.affiliatedHospital')" />

        <el-table-column property="institutionDepartment" :label="$t('system.assetsManage.belongDepartment')" />

        <el-table-column property="institutionOrder" :label="$t('system.assetsManage.hospitalOrder')" />

        <el-table-column property="allocationTime" :label="$t('time', { key: $t('system.assetsManage.allocate') })" />
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="sendGetAttachmentUseList"
    />
</template>

<script lang="ts" setup>
import { getAttachmentUseList } from '@/api'

import { useEnumStore } from '@/stores/enum/asset-manage'
import { useQuery } from '@packages/hooks'

import type { IAttachmentUseQuery } from '@/api/index.interface'

const { queryForm, totalCount } = useQuery<IAttachmentUseQuery>()

const enumStore = useEnumStore()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)

sendGetAttachmentUseList()

// 获取附件管理-已使用-列表
async function sendGetAttachmentUseList() {
    try {
        tableLoading.value = true
        const { data, page } = await getAttachmentUseList(queryForm)

        tableData.value = data
        totalCount.value = page.total
        tableLoading.value = false
    } catch {
        tableLoading.value = false
    }
}
</script>
