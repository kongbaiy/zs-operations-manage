<template>
    <div class="head-box">
        <el-input
            v-model="queryForm.keyWord"
            :placeholder="$t('system.organizationManage.institutionalReview.applicationOrgP')" maxlength="30" clearable
        />
        <el-button style="margin-left: 16px;" type="primary" @click="sendGetPostageList">
            查询
        </el-button>
        <el-button @click="onReset">
            重置
        </el-button>
    </div>
    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full">
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />
        <el-table-column
            property="applyCode" :label="$t('system.organizationManage.institutionalReview.applicationNo')"
            width="180" fixed="left"
        />
        <el-table-column
            property="applyTypeLabel"
            :label="$t('system.organizationManage.institutionalReview.applicationType')"
        />
        <el-table-column
            property="orgName" :label="$t('system.organizationManage.institutionalReview.applicationOrg')"
            width="200"
        />
        <el-table-column
            property="applyUserName"
            :label="$t('system.organizationManage.institutionalReview.applicant')"
        />
        <el-table-column
            property="applyDeptName"
            :label="$t('system.organizationManage.institutionalReview.applicationDepartment')"
        />
        <el-table-column
            property="applyPhone"
            :label="$t('system.organizationManage.institutionalReview.applicantsContact')" width="140"
        />
        <el-table-column
            property="createTime"
            :label="$t('system.organizationManage.institutionalReview.applicantTime')"
        />
        <el-table-column
            property="tariffDescription"
            :label="$t('system.organizationManage.institutionalReview.auditResult')"
        >
            <template #default="{ row }">
                <span v-if="row.status === 4" style="color: #67c23a;">通过</span>
                <span v-else-if="row.status === 3" style="color: #f56c6c;">未通过</span>
            </template>
        </el-table-column>
        <el-table-column
            property="reviewedOpinion"
            :label="$t('system.organizationManage.institutionalReview.reviewComments')"
        />
        <el-table-column
            property="reviewedUserName"
            :label="$t('system.organizationManage.institutionalReview.reviewer')"
        />
        <el-table-column
            property="reviewedTime"
            :label="$t('system.organizationManage.institutionalReview.auditTime')"
        />
        <el-table-column :label="$t('operate')" width="90" fixed="right" :show-overflow-tooltip="false">
            <template #default="scope">
                <el-button link type="primary" @click="onLookConfig(scope.row)">
                    {{ $t('system.organizationManage.institutionalReview.viewText') }}
                </el-button>
            </template>
        </el-table-column>
    </zs-table>
    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="sendGetPostageList"
    />
</template>

<script setup lang="ts">
import { pageList } from '@/api/institutional-review/index'
import { useQuery } from '@packages/hooks'
import { onMounted, ref } from 'vue'

const { queryForm, totalCount } = useQuery<any>()
// const { t } = useI18n()
const router = useRouter()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false) // 列表加载状态

onMounted(() => {
    sendGetPostageList()
})

// 点击重置
function onReset() {
    queryForm.keyWord = ''
    queryForm.page = 1
    sendGetPostageList()
}

// 获取列表
async function sendGetPostageList() {
    try {
        tableLoading.value = true
        const body = {
            examineStatus: 2, // 1-待审核/2-已审核
            ...queryForm,
        }
        const { data, page } = await pageList(body)
        tableData.value = data
        totalCount.value = page.total
        tableLoading.value = false
    } catch {
        tableLoading.value = false
    }
}

// 点击查看
function onLookConfig(val: { pk: any }) {
    router.push({
        path: '/org-management/review-page',
        query: {
            id: val.pk,
            state: 1, // 1-查看状态，2-编辑状态
        },
    })
}
</script>

<style lang="scss" scoped>
.head-box {
    display: flex;
    align-items: center;
    width: 460px;
}
</style>
