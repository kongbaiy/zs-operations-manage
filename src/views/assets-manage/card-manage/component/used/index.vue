<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetUsedCardNumberList">
        <el-form-item prop="operator">
            <el-select
                v-model="queryForm.operator"
                :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.operators') })"
                clearable
                filterable
            >
                <el-option
                    v-for="item in enumStore.data?.operatorList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>

        <el-form-item prop="useService">
            <el-select
                v-model="queryForm.useService"
                :placeholder="$t('pleaseSelect', { key: $t('system.assetsManage.useService') })"
                clearable
                filterable
            >
                <el-option
                    v-for="item in enumStore.data?.assetsUseServiceType"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>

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

        <el-form-item prop="useTimes">
            <el-date-picker
                v-model="queryForm.useTimes"
                type="daterange"
                :start-placeholder="$t('dateRange[0]', { key: $t('use') })"
                :end-placeholder="$t('dateRange[1]', { key: $t('use') })"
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
                                v-for="item in enumStore.data?.iotCardUseType"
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

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full">
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column property="iccid" label="ICCID" width="200" fixed="left" />

        <el-table-column property="operator" :label="$t('system.assetsManage.operators')" />

        <el-table-column property="province" :label="$t('system.assetsManage.belongProvince')" />

        <el-table-column property="city" :label="$t('system.assetsManage.belongCity')" />

        <el-table-column property="tariffName" :label="$t('system.assetsManage.postage')" />

        <el-table-column property="institutionName" :label="$t('system.assetsManage.useUnit')" />

        <el-table-column property="useService" :label="$t('system.assetsManage.useService')" />

        <el-table-column property="useTime" :label="$t('system.assetsManage.allocateDate')" />
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="sendGetUsedCardNumberList"
    />
</template>

<script lang="ts" setup>
import { getUsedCardNumberList } from '@/api/assets-manage/index'
import { useEnumStore } from '@/stores/enum/asset-manage'

import { useRegionStore } from '@/stores/region/asset-manage'
import { useQuery } from '@packages/hooks'
import type { IUsedCardNumberQuery } from '@/api/assets-manage/index.interface'
import type { CascaderProps } from 'element-plus'

const { queryForm, totalCount } = useQuery<IUsedCardNumberQuery>()

const enumStore = useEnumStore()
const regionStore = useRegionStore()

const regionCascaderProps = ref<CascaderProps>({
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
})
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)

sendGetUsedCardNumberList()

// 物联网卡管理-已使用-列表
async function sendGetUsedCardNumberList() {
  try {
    tableLoading.value = true
    const [province, city] = queryForm.province || []

    const { data, page } = await getUsedCardNumberList({
      ...queryForm,
      province,
      city,
    })

    tableData.value = data
    totalCount.value = page.total
  } finally {
    tableLoading.value = false
  }
}
</script>
