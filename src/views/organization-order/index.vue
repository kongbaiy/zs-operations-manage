<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetEMList">
        <el-form-item prop="keyWord">
            <el-input
                v-model="queryForm.keyWord"
                :placeholder="$t('system.organizationOrder.inputPlace')"
                maxlength="30"
                clearable
                @keydown.enter="sendGetEMList()"
            />
        </el-form-item>

        <el-form-item prop="orderStatus">
            <el-select
                v-model="queryForm.orderStatus"
                :placeholder="$t('rules.status')"
                clearable
                filterable
            >
                <el-option
                    v-for="item in orderStatus"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
            </el-select>
        </el-form-item>
    </zs-form-layout>

    <el-row :gutter="20">
        <el-col>
            <router-link to="/org/organization-order-add" class="w-full">
                <el-button type="primary" class="mt-4">
                    {{ $t('organizationOrder.addOrder') }}
                </el-button>
            </router-link>
        </el-col>
    </el-row>

    <zs-table
        v-loading="tableLoading"
        :data="tableData"
        class="mt-5 w-full"
        @selection-change="handleSelectionChange"
    >
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column
            property="orgTypeLabel"
            :label="$t('medicalManage.orgCategory')"
            width="100"
            fixed="left"
        />

        <el-table-column :label="$t('medicalManage.orgName')" fixed="left" width="300">
            <template #default="scope">
                <div>
                    <router-link
                        :to="`/organization/organization-order-detail?pk=${scope.row.pk}&status=look`"
                        class="w-full"
                    >
                        <el-link type="primary">
                            {{ scope.row.hospitalName }}
                        </el-link>
                    </router-link>
                </div>
            </template>
        </el-table-column>
        <el-table-column
            property="adminName"
            :label="$t('organizationOrder.administrator')"
            width="100"
        />

        <el-table-column property="createTime" sortable :label="$t('organizationOrder.orderTime')" />

        <el-table-column property="packageName" :label="$t('organizationOrder.purchaseService')" />

        <el-table-column
            property="durationNumLabel"
            width="100"
            :label="$t('organizationOrder.serviceTerm')"
        />

        <el-table-column
            property="useEndTime"
            sortable
            :label="$t('organizationOrder.serviceExpiration')"
            width="140"
        />
        <el-table-column property="statusLabel" :label="$t('status')" width="100">
            <template #default="scope">
                <el-tag :type="getClassName(scope.row.orderStatus)">
                    {{ scope.row.orderStatusLabel }}
                </el-tag>
            </template>
        </el-table-column>

        <el-table-column
            property="createBy"
            :label="$t('organizationOrder.createPerson')"
            width="100"
        />

        <el-table-column
            :label="$t('operate')"
            width="100"
            fixed="right"
            :show-overflow-tooltip="false"
        >
            <template #default="{ row }">
                <div v-if="row.orderStatus === 1" class="flex items-center color-[var(--el-color-primary)]">
                    <router-link
                        :to="`/organization/organization-order-update?pk=${row.pk}&status=update`"
                        class="flex items-center mr-1"
                    >
                        <ep-edit type="primary">
                            {{ row.orgName }}
                        </ep-edit>
                    </router-link>

                    <el-button link type="danger" @click="handleCancel(row.pk)">
                        <el-icon size="17">
                            <remove />
                        </el-icon>
                    </el-button>
                </div>
            </template>
            <!-- 旧的操作按钮 -->
            <!-- <template #default="scope">
        <div class="flex justify-between">
          <el-link type="primary" :underline="false"> 查看 </el-link>
          <el-link type="primary" :underline="false"> 开通账户 </el-link>
          <el-link
            type="danger"
            :underline="false"
            @click="handleOpenAddEdit('edit', scope.row.pk)"
          >
            取消
          </el-link>
        </div>
      </template> -->
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="sendGetEMList"
    />
</template>

<script lang="ts" setup>
import { cancelOrder, getOrgOrder } from '@/api/organization-manage'
import { Remove } from '@element-plus/icons-vue'
import { useQuery } from '@packages/hooks'
import { ElMessageBox } from 'element-plus'
import type { ILabelValue } from '@/api/common.interface'
import type { EMListQuery } from '@/api/enterprise-manage/index.interface'
import type { EpPropMergeType } from 'element-plus/es/utils/index.mjs'

// type Type = 'add' | 'edit'

// enum EOrderStatus {
//   // 待生效
//   PENDING = 1,

//   // 已生效
//   EXECUTED,

//   // 已过期
//   EXPIRED,

//   // 已取消
//   CANCELED,
// }

const { queryForm, totalCount } = useQuery<EMListQuery | any>()
const { t } = useI18n()
const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const selectionPks = ref<string[]>([])
// const openAddEdit = ref<boolean>(false)
const orderStatus = reactive<ILabelValue[]>([
  {
    label: '待生效',
    value: 1,
  },
  {
    label: '已生效',
    value: 2,
  },
  {
    label: '已过期',
    value: 3,
  },
  {
    label: '已取消',
    value: 4,
  },
])
// const addEditType = ref<Type>('add')
// const pk = ref<number>()

sendGetEMList()
function getClassName(status: number): EpPropMergeType<StringConstructor, 'primary' | 'success' | 'warning' | 'info' | 'danger', unknown> {
  const hash = ['', 'primary', 'success', 'warning', 'info']
  return hash[status] as any
}

function handleSelectionChange(data: any[]) {
  selectionPks.value = data.map(item => item.pk)
}

// 新增或编辑 dialog
// function handleOpenAddEdit(type: Type, currentPk?: number) {
//   addEditType.value = type
//   openAddEdit.value = true
//   pk.value = currentPk
// }

// 获取企业管理列表
async function sendGetEMList() {
  try {
    tableLoading.value = true
    const { data, page } = await getOrgOrder({
        ...queryForm,
        orderStatus: '',
        keyWord: '',
    })
    tableData.value = data
    totalCount.value = page.total
    tableLoading.value = false
  } catch {
    tableLoading.value = false
  }
}

function handleCancel(pk: string) {
  ElMessageBox.confirm(t('notice.confirmCancel'), t('notice.title[1]'), {
    type: 'warning',
  })
    .then(async () => {
      cancelOrder(pk).then((res: any) => {
        const { code } = res
        if (code === 200) {
          sendGetEMList() // 更新表格数据和状态
          ElMessage.success(t('notice.CancelSuccess'))
        } else {
          ElMessage.error(t('notice.cancelHandler'))
        }
      })
    })
}
</script>
