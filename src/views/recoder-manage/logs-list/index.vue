<template>
    <!-- 头部功能 -->
    <zs-form-layout inline :model="queryForm" @submit="submitHandler" @before-reset="beforeResetHandler">
        <el-form-item prop="orgName">
            <el-input
                v-model="queryForm.orgName" :placeholder="$t('medicalManage.orgNamePlace')" clearable
                @keydown.enter="submitHandler" @clear="beforeResetHandler"
            />
        </el-form-item>

        <el-form-item prop="operName">
            <el-input
                v-model="queryForm.operName" :placeholder="$t('medicalManage.orgUserNamePlace')" clearable
                @keydown.enter="submitHandler" @clear="beforeResetHandler"
            />
        </el-form-item>

        <el-form-item prop="operType">
            <!-- <el-input v-model="queryForm.operType" :placeholder="$t('medicalManage.请选择操作类型')" clearable @keydown.enter="submitHandler" @clear="beforeResetHandler" /> -->
            <el-select
                v-model="queryForm.businessType" :placeholder="$t('medicalManage.orgHandlerType')" clearable
                @keydown.enter="submitHandler" @clear="beforeResetHandler"
            >
                <el-option v-for="item in typeEnumConfig" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
        </el-form-item>

        <!-- <el-form-item prop="phone">
      <el-input maxlength="11" v-model="queryForm.phone" :placeholder="$t('placeTips.phone')" clearable @keydown.enter="submitHandler" @clear="beforeResetHandler" />
    </el-form-item> -->

        <el-form-item prop="dateRange">
            <el-date-picker
                v-model="queryForm.dateRange" type="daterange" range-separator="To"
                :start-placeholder="$t('dateRange[0]')" :end-placeholder="$t('dateRange[1]')" :size="size" clearable
                format="YYYY-MM-DD" value-format="YYYY-MM-DD" @keydown.enter="submitHandler" @clear="beforeResetHandler"
            />
        </el-form-item>
    </zs-form-layout>

    <!-- 表格 -->
    <zs-table
        v-loading="tableLoading" row-key="pk" :data="tableData" :tree-props="{ children: 'cldOrgDepts' }"
        class="mt-2 w-full"
    >
        <el-table-column type="selection" width="40" fixed="left" />
        <!-- <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" /> -->
        <el-table-column property="pk" :label="$t('logs.pk')" width="80" fixed="left">
            <template #default="{ row }">
                <el-link underline type="primary" @click="lookDetail(row)">
                    {{ row.pk }}
                </el-link>
            </template>
        </el-table-column>
        <el-table-column property="orgName" :label="$t('logs.orgName')" width="200">
            <template #default="{ row }">
                <span>{{ row.orgName ? row.orgName : '-' }}</span>
            </template>
        </el-table-column>
        <el-table-column property="operName" :label="$t('logs.userName')" width="80" />
        <el-table-column property="account" :label="$t('logs.account')" width="80" />
        <el-table-column property="operIp" :label="$t('logs.operIp')">
            <template #default="{ row }">
                <span>{{ row.operIp ? row.operIp : '-' }}</span>
            </template>
        </el-table-column>
        <el-table-column property="operLocation" :label="$t('logs.operLocation')" />
        <el-table-column :label="$t('logs.operTime')">
            <template #default="{ row }">
                <!-- <span>{{ row.operTime ? new Date(row.operTime).toLocaleDateString() : '-' }}</span> -->
                <span>{{ row.operTime ? moment(row.operTime).format('YYYY-MM-DD HH:mm:ss') : '-' }}</span>
            </template>
        </el-table-column>
        <el-table-column property="platformType" :label="$t('logs.platformType')">
            <template #default="{ row }">
                <span>{{ mapperEnumConfig(row.platformType) }}</span>
            </template>
        </el-table-column>
        <el-table-column property="title" :label="$t('logs.title')" />
        <el-table-column property="businessType" :label="$t('logs.type')" width="80">
            <template #default="{ row }">
                <el-tag :type="mapperTypeEnumColors(row.businessType)">
                    {{ mapperTypeEnumConfig(row.businessType) }}
                </el-tag>
            </template>
        </el-table-column>
        <el-table-column property="operUrl" :label="$t('logs.operUrl')" width="200" />
        <!-- <el-table-column property="requestMethod" :label="$t('logs.requestMethod')" width="100"></el-table-column> -->

        <el-table-column property="status" :label="$t('logs.opeStatus')" width="80">
            <template #default="{ row }">
                <el-tag :type="Number(row.status) === 0 ? 'primary' : 'danger'" size="default">
                    {{ Number(row.status) === 0 ? $t('logs.success')
                        : $t('logs.failed') }}
                </el-tag>
            </template>
        </el-table-column>
    </zs-table>

    <!-- 右侧详情 -->
    <el-drawer v-model="drawer" :title="$t('logs.logDetsil')">
        <p class="text-sm py-2">
            {{ $t('logs.pk') }}：{{ logDetail.pk }}
        </p>
        <div class="drawer-style">
            <b>{{ $t('userManage.detail') }}：</b>
            <p>
                <span>{{ $t('logs.orgName') }}：</span>
                <span>{{ logDetail.orgName ? logDetail.orgName : '-' }}</span>
            </p>
            <div>
                <p>
                    <span>{{ $t('logs.userName2') }}：</span>
                    <span>{{ logDetail.operName ? logDetail.operName : '-' }}</span>
                </p>
                <p>
                    <span>{{ $t('logs.account2') }}：</span>
                    <span>{{ logDetail.account ? logDetail.account : '-' }}</span>
                </p>
            </div>
            <div>
                <p>
                    <span>{{ $t('logs.operIp') }}：</span>
                    <span>{{ logDetail.operIp ? logDetail.operIp : '-' }}</span>
                </p>
                <p>
                    <span>{{ $t('logs.operLocation') }}：</span>
                    <span>{{ logDetail.operLocation ? logDetail.operLocation : '-' }}</span>
                </p>
            </div>
        </div>
        <div class="drawer-style mt-6">
            <b>{{ $t('logs.activeDetailTitle') }}：</b>
            <div>
                <p>
                    <span>{{ $t('logs.platformType') }}：</span>
                    <span>{{ logDetail.platformType ? mapperEnumConfig(logDetail.platformType) : '-' }}</span>
                </p>
                <p>
                    <span>{{ $t('logs.title') }}：</span>
                    <span>{{ logDetail.title ? logDetail.title : '-' }}</span>
                </p>
            </div>
            <div>
                <p>
                    <span>{{ $t('logs.operUrl') }}：</span>
                    <span>{{ logDetail.operUrl ? logDetail.operUrl : '-' }}</span>
                </p>
                <p>
                    <span>{{ $t('logs.requestMethod') }}：</span>
                    <span>{{ logDetail.requestMethod ? logDetail.requestMethod : '-' }}</span>
                </p>
            </div>
            <p>
                <span>{{ $t('logs.method') }}：</span>
                <span>{{ logDetail.method ? logDetail.method : '-' }}</span>
            </p>
            <p class="min-h-30">
                <span>{{ $t('logs.operParam') }}：</span>
                <span>{{ logDetail.operParam ? logDetail.operParam : '-' }}</span>
            </p>
            <div>
                <p>
                    <span>{{ $t('logs.jsonResult') }}：</span>
                    <span>{{ Number(logDetail.status) === 1 ? logDetail.errorMsg : logDetail.jsonResult
                        ? JSON.parse(logDetail.jsonResult).msg : '-' }}</span>
                </p>
                <p>
                    <span>{{ $t('logs.opeStatus') }}：</span>
                    <el-tag :type="Number(logDetail.status) === 0 ? 'primary' : 'danger'" size="default">
                        {{ Number(logDetail.status) === 0
                            ? $t('logs.success') : $t('logs.failed') }}
                    </el-tag>
                </p>
            </div>
            <div>
                <p>
                    <span>{{ $t('logs.costTime') }}：</span>
                    <span>{{ logDetail.costTime ? `${logDetail.costTime}毫秒` : '-' }}</span>
                </p>
                <p>
                    <span>{{ $t('logs.operTime') }}：</span>
                    <span>{{ logDetail.operTime ? moment(logDetail.operTime).format('YYYY-MM-DD HH:mm:ss') : '-' }}</span>
                </p>
            </div>
        </div>
    </el-drawer>

    <!-- 分页器 -->
    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="sendGetRecordData"
    />
</template>

<script lang="ts" setup>
import { getEnum, getLogsData } from '@/api/recode-manage'
// import type { IPostageListSectoral } from '@/api/sectoral-manage/index.interface';
import { useQuery } from '@packages/hooks'
import moment from 'moment'

const { queryForm, totalCount } = useQuery()
const tableLoading = ref<boolean>(false)
const drawer = ref<boolean>(false)
const tableData = ref<any[]>([])
const enumConfig = ref<any>({})
const typeEnumConfig = ref<any>({})
const logDetail = ref<any>({})
const size = ref<'default' | 'large' | 'small'>('default')

sendGetRecordData()
getEnumList()

// 获取表格数据
async function sendGetRecordData() {
  try {
    tableLoading.value = true
    const [province, city] = queryForm.province || []

    const { data, page } = await getLogsData({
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

async function submitHandler() {
  changeDate()
  sendGetRecordData()
}

function changeDate() {
  if (!queryForm.dateRange) return
  queryForm.operStartTime = queryForm.dateRange[0]
  queryForm.operEndTime = queryForm.dateRange[1]
}

/**
 * 获得枚举配置
 */
function getEnumList() {
  getEnum().then((res: any) => {
    const { data } = res
    enumConfig.value = data.operPlatform
    typeEnumConfig.value = data.operType
  })
}

function mapperEnumConfig(key: string) {
  if (!key) return '-'
  return enumConfig.value?.find((i: any) => i.value === key)?.label || '-'
}

function mapperTypeEnumConfig(key: string) {
  if (!key) return '-'
  return typeEnumConfig.value.find((i: any) => i.value === key)?.label || '-'
}

function mapperTypeEnumColors(key: string) {
  switch (key) {
    case 'INSERT':
      return 'primary'
    case 'UPDATE':
      return 'success'
    case 'DELETE':
      return 'danger'
    case 'CLEAN':
      return 'info'
    default:
      return 'warning'
  }
}

function lookDetail(row: any) {
  logDetail.value = row
  drawer.value = true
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

<style>
.el-drawer__header {
    @apply mb-0;
}
</style>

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

::v-deep(.el-drawer) {
    @apply bg-red !;
}

.detail-drawer {
    @apply bg-red;
}

.drawer-style {
    @apply flex flex-col text-sm gap-3;

    >b {
        @apply py-3 text-base;
    }

    div {
        @apply flex justify-between gap-1;

        >p {
            @apply w-1/2;
        }
    }

    p {
        @apply text-sm;
    }
}
</style>
