<template>
    <zs-form-layout inline :model="queryForm" @submit="fetchOrgHospital">
        <el-form-item prop="province">
            <el-cascader
                v-model="queryForm.province" popper-class="self-cader-decision" :options="regionList"
                :props="regionCascaderProps" :placeholder="$t('organizationOrder.selRegion')" :show-all-levels="true"
                clearable
            />
        </el-form-item>

        <!-- 被遗忘的上级机构选择 -->
        <el-form-item prop="parentHealth">
            <el-cascader
                v-model="queryForm.parentHealth" popper-class="self-cader-decision" :options="nhcList"
                :props="orgLevelCascaderProps" :placeholder="$t('medicalManage.upOrg')" :show-all-levels="true" clearable
            />
        </el-form-item>

        <el-form-item prop="orgLevel">
            <el-cascader
                ref="cascaderOrg" v-model="queryForm.orgLevel" popper-class="self-cader-decision"
                :options="orgLevelList" :props="orgLevelCascaderProps" :placeholder="$t('medicalManage.selectGradePlaceholder')"
                :show-all-levels="true" clearable @change="orgChange"
            />
        </el-form-item>

        <!-- 被遗忘的机构类型 -->
        <!-- <el-form-item prop="orgLevel">
      <el-cascader
        v-model="queryForm.orgLevel"
        :options="orgLevelList"
        :props="orgLevelCascaderProps"
        :placeholder="$t('medicalManage.orgType')"
        clearable
      />
    </el-form-item> -->
        <!-- 被遗忘的机构经济类别 -->
        <!-- <el-form-item prop="orgLevel">
      <el-cascader
        v-model="queryForm.orgLevel"
        :options="orgLevelList"
        :props="orgLevelCascaderProps"
        :placeholder="$t('medicalManage.economicCategory')"
        clearable
      />
    </el-form-item> -->

        <el-form-item prop="orgName">
            <el-input
                v-model="queryForm.orgName" :placeholder="$t('pleaseEnter', { key: $t('medicalManage.orgName') })"
                maxlength="30" clearable
            />
        </el-form-item>
    </zs-form-layout>

    <zs-table v-loading="tableLoading" :data="tableData" class="mt-5 w-full" @selection-change="handleSelectionChange">
        <el-table-column type="index" :label="$t('index[0]')" width="60" fixed="left" />

        <el-table-column :label="$t('medicalManage.hospitalName')" fixed="left" width="300">
            <template #default="scope">
                <router-link
                    :to="`/org-management/medical-manage-detail?pk=${scope.row.pk}&status=look`
                    " class="w-full"
                >
                    <el-button type="primary" link>
                        {{ scope.row.orgName }}
                    </el-button>
                </router-link>
            </template>
        </el-table-column>

        <el-table-column property="alias" width="200" :label="$t('medicalManage.hospitalAbbreviation')" />

        <el-table-column property="provinceCodeLabel" :label="$t('medicalManage.province[0]')" />
        <el-table-column property="cityCodeLabel" :label="$t('medicalManage.city[0]')" />
        <el-table-column property="regionCodeLabel" :label="$t('medicalManage.administrativeRegion')" />
        <el-table-column property="usci" :label="$t('medicalManage.unifiedCreditCode')" width="200" />
        <el-table-column property="parentHealthCommissionLabel" :label="$t('medicalManage.upOrg')" />
        <el-table-column property="orgLevelLabel" :label="$t('medicalManage.grade')" />
        <el-table-column property="orgTypeLabel" :label="$t('medicalManage.orgType')" />
        <el-table-column property="economyTypeLabel" :label="$t('medicalManage.economicCategory')" />
    </zs-table>

    <zs-pagination
        v-model:current-page="queryForm.page" v-model:page-size="queryForm.limit" :total="totalCount"
        @change="fetchOrgHospital"
    />
</template>

<script lang="ts" setup>
import { getAllOrgUpListByType, getEnconomyType, getProvinceList, getRegionList } from '@/api/enterprise-manage/index'
import { getOrgHospital } from '@/api/organization-manage'
import { useQuery } from '@packages/hooks'
import type { PageListQuery } from '@/api/organization-manage/index.interface'
import type { CascaderOption, CascaderProps } from 'element-plus'

const regionList = ref<any[]>([])
const orgLevelList = ref<any[]>([])
const nhcList = ref<any[]>([])

// const departCodeVisible1 = ref(false)
// const departCodeVisible2 = ref(false)
// const departCodeVisible3 = ref(false)

const orgLevelCascaderProps: CascaderProps = {
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
  expandTrigger: 'hover',
  emitPath: false,
  checkStrictly: true,
}

const regionCascaderProps: CascaderProps = {
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
  expandTrigger: 'hover',
  emitPath: false,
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

// function handleChange1() {
//   // 关闭菜单
//   departCodeVisible1.value = false
// }
// function handleChange2() {
//   // 关闭菜单
//   departCodeVisible2.value = false
// }
// function handleChange3() {
//   // 关闭菜单
//   departCodeVisible3.value = false
// }

const cascaderOrg = ref() // 机构级别选择节点实例
// 机构级联选择器发生改变
function orgChange() {
  // 获取级联选择器的全部节点数据（包含选择的父级）
  const orgLevelNodes = cascaderOrg.value.getCheckedNodes()[0].pathValues
  // 将数据赋值给搜索参数
  queryForm.orgLevel = orgLevelNodes
}

// 获取附件管理-新设备-列表
async function fetchOrgHospital() {
  try {
    tableLoading.value = true
    const [provinceCode, cityCode, regionCode] = queryForm.province || []

    const [orgLevel, orgGrade] = queryForm.orgLevel || []
    // 调整 parentHealthCommission 与 parentHealth 保持一致
    // const result = queryForm.parentHealth?.length ? { parentHealthCommission: queryForm.parentHealth[queryForm.parentHealth.length - 1] } : {parentHealthCommission: ""};
    const result = queryForm.parentHealth?.length ? { parentHealthCommission: queryForm.parentHealth } : { parentHealthCommission: '' }

    const { data, page } = await getOrgHospital({
      ...queryForm,
      ...result,
      provinceCode,
      cityCode,
      regionCode,
      orgLevel,
      orgGrade,
      status: 2,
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

/**
 *
 * @param type 获得上级机构
 */
async function sendGetNHCByType(type: 'country_nhc') {
  const { data } = await getAllOrgUpListByType({ type })
  nhcList.value = data
}
</script>

<style lang="scss">
// .self-cader-decision {
//   .el-cascader-panel .el-radio {
//     width: 100%;
//     height: 100%;
//     z-index: 10;
//     position: absolute;
//     top: 10px;
//     right: 10px;
//   }
//   .el-cascader-panel .el-radio {
//     display: none;
//   }
//     /* 这个样式针对IE有用，不考虑IE的可以不用管*/
//   .el-cascader-panel .el-cascader-node__postfix {
//     top: 10px;
//   }
// }
</style>
