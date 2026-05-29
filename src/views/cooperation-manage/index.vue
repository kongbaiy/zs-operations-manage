<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetPostageList" @before-reset="resetHander">
        <el-form-item prop="orderStatus">
            <el-input
                v-model="queryForm.receiverOrgName" style="width: 240px;" placeholder="请输入接受服务机构"
                clearable
            />
        </el-form-item>
        <el-form-item prop="orderStatus">
            <el-input
                v-model="queryForm.providerOrgName" style="width: 240px;" placeholder="请输入提供服务机构"
                clearable
            />
        </el-form-item>
        <el-form-item prop="orderStatus">
            <el-input
                v-model="queryForm.applicantName" style="width: 240px;" :placeholder="$t('rules.applicant')"
                clearable
            />
        </el-form-item>
        <el-form-item prop="orderStatus">
            <el-select v-model="queryForm.status" :placeholder="$t('rules.status')" clearable filterable>
                <el-option v-for="item in orderStatus" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
        </el-form-item>
    </zs-form-layout>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full">
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />
        <el-table-column property="pk" :label="$t('system.organizationManage.cooperation.serviceId')" fixed="left" />
        <el-table-column
            property="receiverOrgName"
            :label="$t('system.organizationManage.cooperation.acceptingServiceAgencies')"
        />
        <el-table-column
            property="providerOrgName"
            :label="$t('system.organizationManage.cooperation.serviceProviders')"
        />
        <el-table-column property="serviceLabel" :label="$t('system.organizationManage.cooperation.relatedServices')" />
        <el-table-column property="applicantName" :label="$t('system.organizationManage.cooperation.applicant')" />
        <el-table-column property="createTime" :label="$t('system.organizationManage.cooperation.applicationTime')" />
        <el-table-column property="status" :label="$t('system.organizationManage.cooperation.state')" width="120">
            <template #default="{ row }">
                <span :class="getOrderStatusTextStyle(row.status)">{{ switchStatus(row.status) }}</span>
            </template>
        </el-table-column>
        <el-table-column :label="$t('operate')" width="90" fixed="right" :show-overflow-tooltip="false">
            <template #default="scope">
                <el-button link type="primary" @click="onViewDetails(scope.row, 'look')">
                    详情
                </el-button>
            </template>
        </el-table-column>
    </zs-table>
    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="sendGetPostageList"
    />
</template>

<script lang="ts" setup>
import { getPostageList, selectCooperationStatus } from '@/api/cooperation-manage/index'
import { useQuery } from '@packages/hooks'
import { onMounted, ref } from 'vue'
import type { LocationQueryValueRaw } from 'vue-router'

const { queryForm, totalCount } = useQuery<any>()
const router = useRouter()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false) // 列表加载状态

onMounted(() => {
    getStatusList()
    sendGetPostageList()
})

// 顶部搜索重置
function resetHander() {
    for (const key in queryForm) {
        delete queryForm[key]
    }
    queryForm.limit = 15
    queryForm.page = 1
}

// 获取列表
async function sendGetPostageList() {
    try {
        tableLoading.value = true
        const body = {
            queryType: 3,
            applicationStatus: 1,
            ...queryForm,
        }
        const { data, page } = await getPostageList(body)
        tableData.value = data
        totalCount.value = page.total
        tableLoading.value = false
    } catch {
        tableLoading.value = false
    }
}

const optionsStatus = ref([])
const orderStatus = reactive([
    {
        label: '待提交',
        value: 1,
        color: '!text-[#409EFF]',
        disabled: true,
    },
    {
        label: '待合作方审批',
        value: 2,
        color: '!text-[#409EFF]',
        disabled: false,
    },
    {
        label: '合作方拒绝',
        value: 3,
        color: '!text-[#F56C6C]',
        disabled: false,
    },
    {
        label: '待上传协议',
        value: 4,
        color: '!text-[#E6A23C]',
        disabled: false,
    },
    {
        label: '待监管方审批',
        value: 5,
        color: '!text-[#409EFF]',
        disabled: false,
    },
    {
        label: '监管方驳回',
        value: 6,
        color: '!text-[#F56C6C]',
        disabled: false,
    },
    {
        label: '已通过',
        value: 7,
        color: '!text-[#67C23A]',
        disabled: false,
    },
    {
        label: '已结束',
        value: 8,
        color: '!text-[#909399]',
        disabled: false,
    },
])
// 获取状态码
function getStatusList() {
    selectCooperationStatus().then((res: { data: never[] }) => {
        optionsStatus.value = res.data
    })
}

/**
 * 状态处理相关代码
 */
function switchStatus(status: number) {
    return orderStatus.find(item => item.value === status)?.label
}
function getOrderStatusTextStyle(value: number): string {
    return orderStatus.find(item => item.value === value)?.color || ''
}

// 查看详情
function onViewDetails(val: { pk: LocationQueryValueRaw | LocationQueryValueRaw[] }, type: any) {
    router.push({
        path: '/org-management/application-details',
        query: {
            pk: val ? val.pk : '',
            type,
        },
    })
}
</script>
