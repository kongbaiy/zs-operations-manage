<template>
    <zs-form-layout inline :model="queryForm" @submit="sendGetEMList">
        <el-form-item prop="province">
            <el-cascader
                v-model="queryForm.province"
                :options="regionList"
                :props="regionCascaderProps"
                :placeholder="$t('organizationOrder.selRegion')"
                clearable
            />
        </el-form-item>
        <el-form-item prop="blocType">
            <el-cascader
                v-model="queryForm.blocType"
                :placeholder="$t('enterpriseManage.enterpriseType')"
                :options="enterpriseType"
                :props="ETProps"
                clearable
                filterable
            />
        </el-form-item>

        <el-form-item prop="blocName">
            <el-input
                v-model="queryForm.blocName"
                :placeholder="$t('pleaseEnter', { key: $t('enterpriseManage.enterpriseName') })"
                maxlength="30"
                clearable
                @keydown.enter="sendGetEMList()"
            />
        </el-form-item>
    </zs-form-layout>

    <el-row :gutter="20">
        <el-col>
            <router-link to="add-enterprise" class="w-full">
                <el-button type="primary" class="mt-4">
                    {{ $t('create') }}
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

        <el-table-column :label="$t('enterpriseManage.enterpriseName')" fixed="left">
            <template #default="scope">
                <div>
                    <router-link
                        :to="`/org-management/enterprise-manage-detail?pk=${scope.row.pk}&type=look`"
                        class="w-full"
                    >
                        <el-link type="primary">
                            {{ scope.row.blocName }}
                        </el-link>
                    </router-link>
                </div>
            </template>
        </el-table-column>

        <el-table-column property="alias" :label="$t('enterpriseManage.enterpriseAbbreviation')" />

        <el-table-column
            property="provinceCodeLabel"
            :label="$t('system.organizationManage.medicalManage.province[0]')"
        />

        <el-table-column
            property="cityCodeLabel"
            :label="$t('system.organizationManage.medicalManage.city[0]')"
        />

        <el-table-column
            property="regionCodeLabel"
            :label="$t('system.organizationManage.medicalManage.administrativeRegion')"
        />

        <el-table-column
            property="usci"
            :label="$t('system.organizationManage.medicalManage.unifiedCreditCode')"
        />

        <el-table-column
            property="orgTypeLabel"
            :label="$t('enterpriseManage.enterpriseType')"
            width="100"
        />
        <el-table-column property="businessScope" :label="$t('enterpriseManage.natureBusiness')" />
        <el-table-column property="telephone" :label="$t('enterpriseManage.contactsPhone')" />
        <el-table-column property="statusLabel" :label="$t('status')">
            <template #default="scope">
                <el-tag :type="scope.row.status === 1 ? 'danger' : 'primary'" disable-transitions>
                    {{
                        scope.row.statusLabel
                    }}
                </el-tag>
            </template>
        </el-table-column>
        <el-table-column
            :label="$t('operate')"
            width="100"
            fixed="right"
            :show-overflow-tooltip="false"
        >
            <template #default="{ row }">
                <template v-if="row.status === 1">
                    <!-- <el-button link type="primary" @click="handleOpenAddEdit('edit', row.pk)">
            <ep-edit />
          </el-button> -->
                    <div class="flex items-center color-[var(--el-color-primary)]">
                        <router-link
                            :to="`/org-management/enterprise-manage-update?pk=${row.pk}&type=update`"
                            class="flex items-center"
                        >
                            <ep-edit type="primary">
                                {{ row.orgName }}
                            </ep-edit>
                        </router-link>
                        <el-button link type="danger" class="!ml-1" @click="deleteEnterpriseItem(row)">
                            <ep-delete />
                        </el-button>
                    </div>
                </template>
            </template>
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
import {
  deleteEnterprise,
  getAllListByType,
  getEMList,
  getProvinceList,
  getRegionList,
} from '@/api/enterprise-manage/index'
import { useQuery } from '@packages/hooks'
import { type CascaderProps, ElMessageBox } from 'element-plus'
import type { EMListQuery } from '@/api/enterprise-manage/index.interface'
import type { CascaderOption } from 'element-plus/es/components/cascader-panel/src/node.mjs'

// type Type = 'add' | 'edit'

const { queryForm, totalCount } = useQuery<EMListQuery>()

const regionCascaderProps = {
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
  checkStrictly: true,
  lazy: true,
  lazyLoad(node: any, resolve: (children: CascaderOption[]) => void) {
    if (node.data.dictType === 'area' || !node.data.dictCode) return resolve([])
    if (node.data && node.data.loaded) return resolve(node.data.children)
    getRegionList(node.data.dictCode)
      .then((res) => {
        let children = res.data
        const ret = res.data.find((item: CascaderOption) => item.dictType === 'area')
        if (ret) children = children.map((item: CascaderOption) => ({ ...item, leaf: true }))
        resolve(children)
      })
      .catch(() => {
        resolve([])
      })
  },
}
const ETProps = ref<CascaderProps>({
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
  checkStrictly: true,
})
const tableData = ref<any[]>([])
const regionList = ref<any[]>([])
const enterpriseType = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const selectionPks = ref<string[]>([])
// const openAddEdit = ref<boolean>(false)
// const addEditType = ref<Type>('add')
const { t } = useI18n()

// const pk = ref<number>()

sendGetAllListByType()
sendGetEMList()
sendGetProvinceList()

function handleSelectionChange(data: any[]) {
  selectionPks.value = data.map(item => item.pk)
}

// 新增或编辑 dialog
// function handleOpenAddEdit(type: Type, currentPk?: number) {
//   addEditType.value = type
//   openAddEdit.value = true
//   pk.value = currentPk
// }

// 删除
// const handleDelete = useDeleteConfirm(sendPostageDelete, sendGetEMList)

// 获取企业管理列表
async function sendGetEMList() {
  try {
    tableLoading.value = true
    const [provinceCode, cityCode, regionCode] = queryForm.province || []
    const { data, page } = await getEMList({
      ...queryForm,
      provinceCode,
      cityCode,
      regionCode,
    })

    tableData.value = data
    totalCount.value = page.total
    tableLoading.value = false
  } catch {
    tableLoading.value = false
  }
}

async function sendGetAllListByType() {
  const { data } = await getAllListByType({
    type: 'org_type',
  })
  enterpriseType.value = data
}
async function sendGetProvinceList() {
  const { data } = await getProvinceList()
  regionList.value = data
}

// // 资费删除
// async function sendPostageDelete(pks: string[]) {
//   // await postageDelete(pks)
//   selectionPks.value = []
// }

/**
 * 删除企业
 * @param {number} pk
 */
function deleteEnterpriseItem({ pk }: { pk: number }) {
  ElMessageBox.confirm(t('notice.confirmDelete'), t('notice.title[1]'), {
    type: 'warning',
  })
    .then(async () => {
      deleteEnterprise(String(pk)).then((res) => {
        const { code } = res
        if (code === 200) {
          sendGetEMList() // 更新表格数据和状态
          ElMessage.success(t('notice.deleted'))
        } else {
          ElMessage.error(t('notice.deletedError'))
        }
      })
    })
    .catch(() => ElMessage.error(t('notice.deletedCancel')))
}
</script>
