<template>
    <!-- 头部功能 -->
    <zs-form-layout inline :model="queryForm" @submit="submitHandler" @before-reset="beforeResetHandler">
        <el-form-item prop="orgName">
            <el-input v-model="queryForm.orgName" :placeholder="$t('medicalManage.orgNamePlace')" clearable @keydown.enter="submitHandler" @clear="beforeResetHandler" />
        </el-form-item>

        <el-form-item prop="userName">
            <el-input v-model="queryForm.userName" :placeholder="$t('medicalManage.orgUserNamePlace')" clearable @keydown.enter="submitHandler" @clear="beforeResetHandler" />
        </el-form-item>

        <!-- <el-form-item prop="phone">
      <el-input maxlength="11" v-model="queryForm.phone" :placeholder="$t('placeTips.phone')" clearable @keydown.enter="submitHandler" @clear="beforeResetHandler" />
    </el-form-item> -->

        <el-form-item prop="dateRange">
            <el-date-picker
                v-model="queryForm.dateRange"
                type="daterange"
                range-separator="To"
                :start-placeholder="$t('dateRange[0]')"
                :end-placeholder="$t('dateRange[1]')"
                :size="size"
                clearable
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                @keydown.enter="submitHandler"
                @clear="beforeResetHandler"
            />
        </el-form-item>
    </zs-form-layout>

    <!-- 表格 -->
    <zs-table
        v-loading="tableLoading"
        row-key="pk"
        :data="tableData"
        :tree-props="{ children: 'cldOrgDepts' }"
        class="mt-2 w-full"
    >
        <el-table-column type="selection" width="40" fixed="left" />
        <el-table-column property="pk" :label="$t('logs.infoId')" width="80">
            <template #default="{ row }">
                <span>{{ row.pk ? row.pk : '-' }}</span>
            </template>
        </el-table-column>
        <el-table-column property="orgName" :label="$t('logs.orgName')" width="200" />

        <el-table-column property="userName" :label="$t('logs.userName')" />
        <el-table-column property="account" :label="$t('logs.account')" />
        <el-table-column property="account" :label="$t('logs.ipaddr')">
            <template #default="{ row }">
                <span>{{ row.ipaddr ? row.ipaddr : '-' }}</span>
            </template>
        </el-table-column>
        <el-table-column property="loginLocation" :label="$t('logs.loginLocation')" />
        <el-table-column property="browser" :label="$t('logs.browser')" />
        <!-- <el-table-column property="os" :label="$t('logs.os')"></el-table-column> -->
        <el-table-column property="status" :label="$t('logs.status')" width="80">
            <template #default="{ row }">
                <el-tag :type="Number(row.status) === 0 ? 'primary' : 'danger'" size="default">
                    {{ Number(row.status) === 0 ? $t('logs.success') : $t('logs.failed') }}
                </el-tag>
            </template>
        </el-table-column>
        <el-table-column property="msg" :label="$t('logs.msg')" width="90" />
        <el-table-column property="loginTime" :label="$t('logs.loginTime')">
            <template #default="{ row }">
                <span>{{ row.loginTime && new Date(row.loginTime).toLocaleString() }}</span>
            </template>
        </el-table-column>
    </zs-table>

    <!-- 分页器 -->
    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="sendGetRecordData"
    />
</template>

<script lang="ts" setup>
import { getRecordData } from '@/api/recode-manage'
// import type { IPostageListSectoral } from '@/api/sectoral-manage/index.interface';
import { useQuery } from '@packages/hooks'
// import moment from 'moment'

const { queryForm, totalCount } = useQuery()
const tableLoading = ref<boolean>(false)
const tableData = ref<any[]>([])
const size = ref<'default' | 'large' | 'small'>('default')

sendGetRecordData()
// 获取表格数据
async function sendGetRecordData() {
  try {
    tableLoading.value = true
    const [province, city] = queryForm.province || []

    const { data, page } = await getRecordData({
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

function changeDate() {
  if (!queryForm.dateRange) return
  queryForm.loginStartTime = queryForm.dateRange[0]
  queryForm.loginEndTime = queryForm.dateRange[1]
}

async function submitHandler() {
  changeDate()
  sendGetRecordData()
}

/**
 * 重置检索状态
 */
function beforeResetHandler() {
  for (const key in queryForm) {
    delete queryForm[key]
  }
  queryForm.limit = 15
  queryForm.page = 1
  sendGetRecordData()
}
</script>

<style lang="scss" scoped>
::v-deep(.input-wrap) {
    @apply justify-start flex-[1_1_40%];
}

::v-deep(.el-form-item) {
    @apply w-1/5;

    .el-form-item__content {
        @apply flex-nowrap;

        label {
            @apply inline-block min-w-18;
        }
    }
}
</style>
