<template>
    <zs-form-layout inline :model="queryForm" @submit="fetchOrgHospital">
        <el-form-item prop="province">
            <el-cascader
                v-model="queryForm.province"
                :options="regionList"
                :props="regionCascaderProps"
                :placeholder="$t('organizationOrder.selRegion')"
                clearable
            />
        </el-form-item>
        <el-form-item prop="orgLevel">
            <el-cascader
                v-model="queryForm.orgLevel"
                :options="orgLevelList"
                :props="orgLevelCascaderProps"
                :placeholder="$t('medicalManage.selectGradePlaceholder')"
                clearable
            />
        </el-form-item>
        <!-- <el-form-item prop="province">
      <el-cascader
        v-model="queryForm.province"
        :options="nhcList"
        :props="orgLevelCascaderProps"
        :placeholder="$t('medicalManage.selectGradePlaceholder')"
        clearable
      />
    </el-form-item> -->
        <el-form-item prop="orgName">
            <el-input
                v-model="queryForm.orgName"
                :placeholder="$t('pleaseEnter', { key: $t('medicalManage.orgName') })"
                maxlength="30"
                clearable
            />
        </el-form-item>
    </zs-form-layout>
    <router-link to="/org-management/medical-manage-add">
        <el-button type="primary" class="mt-4">
            {{ $t('create') }}
        </el-button>
    </router-link>

    <zs-table
        v-loading="tableLoading"
        :data="tableData"
        class="mt-5 w-full"
        @selection-change="handleSelectionChange"
    >
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column :label="$t('medicalManage.hospitalName')" fixed="left">
            <template #default="scope">
                <div>
                    <router-link
                        :to="`/org-management/medical-manage-detail?pk=${scope.row.pk}&status=look`"
                        class="w-full"
                    >
                        <el-link type="primary">
                            {{ scope.row.orgName }}
                        </el-link>
                    </router-link>
                </div>
            </template>
        </el-table-column>

        <el-table-column
            property="alias"
            width="200"
            :label="$t('medicalManage.hospitalAbbreviation')"
        />

        <el-table-column property="provinceCodeLabel" :label="$t('medicalManage.province[0]')" />
        <el-table-column property="cityCodeLabel" :label="$t('medicalManage.city[0]')" />
        <el-table-column property="regionCodeLabel" :label="$t('medicalManage.administrativeRegion')" />
        <el-table-column property="usci" :label="$t('medicalManage.unifiedCreditCode')" width="200" />
        <el-table-column property="parentHealthCommissionLabel" :label="$t('medicalManage.upOrg')" />
        <el-table-column property="orgLevelLabel" :label="$t('medicalManage.grade')" width="100" />
        <el-table-column property="orgTypeLabel" :label="$t('medicalManage.orgType')" />
        <el-table-column property="economyTypeLabel" :label="$t('medicalManage.economicCategory')" width="100" />
        <el-table-column property="statusLabel" :label="$t('status')" width="100">
            <template #default="scope">
                <el-tag :type="scope.row.status === 1 ? 'danger' : 'primary'" disable-transitions>
                    {{
                        scope.row.statusLabel
                    }}
                </el-tag>
            </template>
        </el-table-column>
        <el-table-column property="name" width="80" :label="$t('operate')">
            <template #default="scope">
                <div v-if="scope.row.status === 1">
                    <router-link
                        :to="`/org-management/medical-manage-update?pk=${scope.row.pk}&orgCode=${scope.row.orgCode}&status=update`"
                        class="w-full"
                    >
                        <el-button link type="primary">
                            <ep-edit />
                        </el-button>
                    </router-link>
                    <el-button link type="danger" class="!ml-1" @click="deleteOrgItem(scope.row)">
                        <ep-delete />
                    </el-button>
                </div>
            </template>
        </el-table-column>
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @change="fetchOrgHospital"
    />
</template>

<script lang="ts" setup>
import { getEnconomyType, getProvinceList, getRegionList } from '@/api/enterprise-manage/index'
import { deleteOrgHospital, getOrgHospital } from '@/api/organization-manage'
import { useQuery } from '@packages/hooks'
import { ElMessageBox } from 'element-plus'
import type { PageListQuery } from '@/api/organization-manage/index.interface'
import type { CascaderOption } from 'element-plus'

const regionList = ref<any[]>([])
const orgLevelList = ref<any[]>([])
const nhcList = ref<any[]>([])
// const route = useRoute()
const { t } = useI18n()
const orgLevelCascaderProps = {
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
}

const regionCascaderProps = {
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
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
const { queryForm, totalCount } = useQuery<PageListQuery | any>()

const tableData = ref<any[]>([])
const tableLoading = ref<boolean>(false)
const selectionPks = ref<string[]>([])

fetchOrgHospital()
sendGetProvinceList()
sendGetAllListByType('org_level')
sendGetNHCByType('country_nhc')

function handleSelectionChange(data: any[]) {
  selectionPks.value = data.map(item => item.pk)
}

// 获取附件管理-新设备-列表
async function fetchOrgHospital() {
  try {
    tableLoading.value = true
    const [provinceCode, cityCode, regionCode] = queryForm.province || []
    const [orgLevel, orgGrade] = queryForm.orgLevel || []
    const { data, page } = await getOrgHospital({
      ...queryForm,
      provinceCode,
      cityCode,
      regionCode,
      orgLevel,
      orgGrade,
    })
    tableData.value = data
    totalCount.value = page.total
  } finally {
    tableLoading.value = false
  }
}
async function sendGetProvinceList() {
  const { data } = await getProvinceList()
  regionList.value = data
}

async function sendGetAllListByType(type: 'org_level') {
  const { data } = await getEnconomyType({ type })
  orgLevelList.value = data
}

async function sendGetNHCByType(type: 'country_nhc') {
  const { data } = await getEnconomyType({ type })
  nhcList.value = data
}

/**
 * 删除机构
 * @param {number} pk
 */
function deleteOrgItem({ pk }: { pk: number }) {
  ElMessageBox.confirm(t('notice.confirmDelete'), t('notice.title[1]'), {
    type: 'warning',
  })
    .then(async () => {
      deleteOrgHospital(String(pk)).then((res: { code: any }) => {
        const { code } = res
        if (code === 200) {
          fetchOrgHospital() // 更新表格数据和状态
          ElMessage.success(t('notice.deleted'))
        } else {
          ElMessage.error(t('notice.deletedError'))
        }
      })
    })
    .catch(() => ElMessage.error(t('notice.deletedCancel')))
}
</script>
