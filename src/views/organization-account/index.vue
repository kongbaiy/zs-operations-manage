<template>
    <zs-form-layout inline :model="queryForm" @submit="getOrgBlocAdmin">
        <el-form-item class="flex-none!" prop="keyWord">
            <el-input
                v-model="queryForm.keyWord" class="w-80!" :placeholder="$t('system.organizationAccount.inputPlace')"
                maxlength="30" clearable @keydown.enter="getOrgBlocAdmin()"
            />
        </el-form-item>

        <!-- <el-form-item prop="orderStatus">
            <el-select v-model="queryForm.orderStatus" :placeholder="$t('rules.status')" clearable filterable>
                <el-option v-for="item in orderStatus" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
        </el-form-item> -->
    </zs-form-layout>

    <el-row :gutter="20">
        <el-col>
            <router-link to="/org/organization-account-open" class="w-full">
                <el-button type="primary" class="mt-4">
                    {{ $t('system.organizationAccount.open') }}
                </el-button>
            </router-link>
        </el-col>
    </el-row>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full" @selection-change="handleSelectionChange">
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column
            property="orgTypeLabel"
            :label="$t('medicalManage.orgType')"
            width="100"
            fixed="left"
        />
        <el-table-column :label="$t('medicalManage.orgName')" fixed="left" width="300">
            <template #default="scope">
                <div class="flex items-center color-[var(--el-color-primary)]">
                    <router-link
                        :to="`/organization/organization-account-detail?pk=${scope.row.pk}&status=look`"
                        class="flex items-center"
                    >
                        <el-link type="primary">
                            {{ scope.row.orgName }}
                        </el-link>
                    </router-link>
                </div>
            </template>
        </el-table-column>
        <el-table-column
            property="provinceName"
            :label="$t('system.organizationManage.medicalManage.province[0]')"
        />
        <el-table-column
            property="cityName"
            :label="$t('system.organizationManage.medicalManage.city[0]')"
        />
        <el-table-column property="regionName" :label="$t('system.organizationAccount.division')" />
        <el-table-column property="name" :label="$t('organizationOrder.administrator')" />
        <el-table-column property="phone" :label="$t('system.organizationAccount.servicePhone')" />
        <el-table-column property="email" :label="$t('email')" />

        <el-table-column :label="$t('status')" width="90">
            <template #default="{ row }">
                <el-tag v-if="row.status === 0" type="info">
                    {{ $t('waitingActive') }}
                </el-tag>
                <el-switch v-else v-model="row.status" :active-value="1" :inactive-value="2" @click="changeStatusFn(row)" />
            </template>
        </el-table-column>

        <el-table-column
            :label="$t('operate')"
            width="100"
            fixed="right"
            :show-overflow-tooltip="false"
        >
            <template #default="{ row }">
                <!-- <el-button link type="primary" @click="handleOpenAddEdit('edit', scope.row.pk)">
          <ep-edit />
        </el-button> -->
                <router-link
                    v-if="row.status === 0 || row.status === 2"
                    :to="`/organization/organization-account-update?pk=${row.pk}&status=update`"
                    class="w-full"
                >
                    <ep-edit type="primary" />
                </router-link>

                <!-- <el-button link type="danger" class="!ml-1" @click="deleteEnterpriseItem(row)">
          <ep-delete />
        </el-button> -->
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="getOrgBlocAdmin"
    />
</template>

<script lang="ts" setup>
import {
    changeStatus,
    // disableStatus,
    orgBlocAdmin,
 } from '@/api/organization-manage'
// import { FindOrderByPk } from '@/api/organization-manage/index.interface'
import { useQuery } from '@packages/hooks'
import { ElMessageBox } from 'element-plus'
// import type { ILabelValue } from '@/api/common.interface'
import type { EMListQuery } from '@/api/enterprise-manage/index.interface'

// import type { IDisableStatus } from '@/api/organization-manage/index.interface'

// type Type = 'add' | 'edit'

const { queryForm, totalCount } = useQuery<EMListQuery | any>()
const { t } = useI18n()
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const selectionPks = ref<string[]>([])
// const openAddEdit = ref<boolean>(false)
// const orderStatus = reactive<ILabelValue[]>([
//     {
//         label: '待生效',
//         value: 1,
//     },
//     {
//         label: '已生效',
//         value: 2,
//     },
//     {
//         label: '已过期',
//         value: 3,
//     },
//     {
//         label: '已取消',
//         value: 4,
//     },
// ])
// const addEditType = ref<Type>('add')
// const pk = ref<number>()
// const chectBox = ref<boolean>(false)
// const disableLoading = ref<boolean>(false)

getOrgBlocAdmin()
// function getClassName(status: string | number) {
//     const hash: string[] = ['', 'primay', 'success', 'warning', 'info']
//     return hash[status as unknown as number]
// }

function handleSelectionChange(data: any[]) {
    selectionPks.value = data.map(item => item.pk)
}

// 新增或编辑 dialog
// function handleOpenAddEdit(type: Type, currentPk?: number) {
//     addEditType.value = type
//     openAddEdit.value = true
//     pk.value = currentPk
// }

// 停用
// function handleStop(currentPk: number) {
//     ElMessageBox.confirm(t('stopMessage.confirm'), t('notice.title[1]'), {
//         type: 'warning',
//     })
//         .then(() => {
//             pk.value = currentPk
//             sendDisableStatus({
//                 pk: currentPk,
//                 status: 2,
//             })
//         })
//         .catch(() => {

//         })
// }

// 启用
// function handleStart(currentPk: number) {
//     pk.value = currentPk
//     sendDisableStatus({
//         pk: currentPk,
//         status: 1,
//     })
// }

// 获取企业管理列表
async function getOrgBlocAdmin() {
    try {
        tableLoading.value = true
        const { data, page } = await orgBlocAdmin({
            ...queryForm,
            pk: '',
        })
        tableData.value = data
        totalCount.value = page.total
        tableLoading.value = false
    } catch {
        tableLoading.value = false
    }
}

// // 停用启用
// async function sendDisableStatus(params: IDisableStatus) {
//     try {
//         disableLoading.value = true

//         await disableStatus(params)
//         getOrgBlocAdmin()
//     } finally {
//         disableLoading.value = false
//     }
// }

async function changeStatusFn(row: { status: number, pk: string }) {
  ElMessageBox.confirm(row.status === 1 ? t('notice.confirmEnable') : t('notice.confirmDisable'), t('notice.title[1]'), {
  type: 'warning',
  }).then(async () => {
    changeStatus({ pk: row.pk, status: row.status }).then((res: any) => {
      const { code } = res
      if (code === 200) {
        getOrgBlocAdmin() // 更新表格数据和状态
        ElMessage.success(t('notice.updated'))
      }
    })
  }).catch(() => row.status === 2 ? row.status = 1 : row.status = 2)
}
</script>
