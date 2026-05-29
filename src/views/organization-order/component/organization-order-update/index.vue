<template>
    <div class="add-enterprise">
        <el-row>
            <el-col :span="24">
                <span>
                    {{ $t('organizationOrder.organizationInfo') }}
                </span>
                <el-divider />
            </el-col>
        </el-row>
        <el-form
            ref="ruleFormRef"
            :model="formData"
            :rules="rules"
            label-width="auto"
            class="demo-ruleForm"
            :size="formSize"
        >
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        prop="orgClassification"
                        :label="$t('medicalManage.orgCategory') + $t('colon')"
                        @change="changeOrgType"
                    >
                        <el-select
                            v-model="formData.orgClassification"
                            :disabled="shotnap.status === 'update'"
                            :placeholder="$t('medicalManage.orgCategory')"
                        >
                            <el-option
                                v-for="item in classificationOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        prop="region.value"
                        :label="$t('system.organizationManage.medicalManage.region') + $t('colon')"
                    >
                        <el-cascader
                            v-model="formData.region.value"
                            style="width: 100%;"
                            :placeholder="$t('organizationOrder.selRegion')"
                            :options="formData.region.options"
                            :props="regionCascaderProps"
                            :disabled="shotnap.status === 'update'"
                            clearable
                            filterable
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item :label="$t('medicalManage.orgName') + $t('colon')" prop="orgCode">
                        <el-select
                            v-model="formData.orgCodeName"
                            filterable
                            clearable
                            :filter-method="fetchOHFindList"
                            :placeholder="$t('medicalManage.orgNamePlace')"
                            :disabled="shotnap.status === 'update'"
                        >
                            <el-option
                                v-for="item in orgNamesOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="24">
                    <span>
                        {{ $t('organizationOrder.serviceInfo') }}
                    </span>
                    <el-divider />
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('organizationOrder.serviceCombo') + $t('colon')"
                        prop="packageCode"
                    >
                        <el-select
                            v-model="formData.packageCode"
                            :placeholder="$t('pleaseSelect', { key: $t('organizationOrder.serviceCombo') })"
                            :disabled="shotnap.status === 'update'"
                        >
                            <el-option
                                v-for="item in packageCodeOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('organizationOrder.serviceTerm') + $t('colon')"
                        prop="durationNum"
                    >
                        <el-input
                            v-model.number="formData.durationNum"
                            style="width: 49.5%; margin-right: 1%;"
                            :placeholder="$t('medicalManage.inputRules')"
                        />
                        <el-form-item prop="durationUnit" style="width: 49.5%;">
                            <el-select
                                v-model="formData.durationUnit"
                                :placeholder="$t('pleaseSelect', { key: $t('organizationOrder.serviceTerm') })"
                            >
                                <el-option
                                    v-for="item in durationUnit"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                />
                            </el-select>
                        </el-form-item>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('organizationOrder.effectiveDate') + $t('colon')"
                        prop="useStartTime"
                    >
                        <el-date-picker
                            v-model="formData.useStartTime"
                            style="width: 100%;"
                            type="date"
                            :placeholder="$t('pleaseSelect', { key: $t('organizationOrder.effectiveDate') })"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('organizationOrder.accountManager') + $t('colon')"
                        prop="accountManager"
                    >
                        <el-input
                            v-model="formData.accountManager"
                            :placeholder="$t('organizationOrder.accountManagerPlace')"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row v-if="shotnap.status !== 'look'">
                <el-col :span="9">
                    <div class="w-full text-right">
                        <el-button @click="resetForm">
                            {{ $t('cancel') }}
                        </el-button>
                        <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">
                            {{ $t('update') }}
                        </el-button>
                    </div>
                </el-col>
            </el-row>
        </el-form>
    </div>
</template>

<script lang="ts" setup>
import { getProvinceList, getRegionList } from '@/api/enterprise-manage'
import { addOrUpdate, findOrderByPk, getFindList, OHFindList } from '@/api/organization-manage'
import { debounce } from '@packages/utils'
import { flow } from 'lodash'
import * as asMoment from 'moment'
import { reactive, ref } from 'vue'
import type { ILabelValue } from '@/api/common.interface'
import type {
  CascaderOption,
  ComponentSize,
  FormInstance,
  FormRules,
} from 'element-plus'

fetchFindList()
sendGetProvinceList()
const { t } = useI18n()
const router = useRouter()
const { default: moment } = asMoment as unknown as any

const loading = ref(false)
const formSize = ref<ComponentSize>('default')
const ruleFormRef = ref<FormInstance>()
const shotnap = computed(() => router.currentRoute.value.query)

const regionCascaderProps = {
  value: 'dictValue',
  label: 'dictLabel',
  checkStrictly: true,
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
const durationUnit = reactive([
  {
    value: 'year',
    label: '年',
  },
  {
    value: 'monthly',
    label: '月',
  },
])

const classificationOptions = reactive<ILabelValue[]>([
  {
    value: 'hospital',
    label: '医疗机构',
  },
  {
    value: 'bloc',
    label: '企业',
  },
])
const packageCodeOptions = reactive<ILabelValue[]>([])
const orgNamesOptions = ref<ILabelValue[]>([])
const formData = reactive<any>({
  orgCode: '',
  region: {
    value: [],
    options: [],
  },
  accountManager: '',
  durationUnit: '',
  durationNum: '',
  orgClassification: '',
  packageCode: '',
  useStartTime: '',
  pk: '',
})

const rules = reactive<FormRules<any>>({
  'orgClassification': [
    { required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' },
  ],
  'packageCode': [{ required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' }],
  'orgCodeName': [{ required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' }],
  'region.value': [
    {
      required: true,
      message: t('enterpriseManage.selPlace'),
      trigger: 'change',
    },
  ],
  'durationNum': [
    { required: true, message: t('medicalManage.inputRules'), trigger: 'change' },
    { type: 'number', message: t('organizationOrder.serviceTermPlaceError'), trigger: 'change' },
  ],
  'durationUnit': [{ required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' }],
  'useStartTime': [
    {
      required: true,
      message: t('enterpriseManage.selPlace'),
      trigger: 'change',
    },
  ],
})
onMounted(() => {
  if (shotnap.value.status === 'update') {
    getFindOrderByPk()
  }
})
async function getFindOrderByPk() {
  const { data } = await findOrderByPk({ pk: shotnap.value.pk as string })
  Object.keys(formData).forEach((key) => {
    if (key !== 'orgCode' && key !== 'region') {
      formData[key] = data[key]
    } else if (key === 'orgCode') {
      formData.orgCodeName = data.hospitalName
      formData.orgCode = data.orgCode
    } else {
      formData.region.value = [data.provinceCode, data.cityCode, data.regionCode]
    }
  })
}
function handleData(data: any) {
  const {
    accountManager,
    useStartTime,
    durationUnit,
    durationNum,
    orgClassification,
    packageCode,
    region,
    orgCode,
    pk,
  } = data
  const [provinceCode, cityCode, regionCode] = region.value
  return {
    orgCode,
    useStartTime: moment(useStartTime).format('YYYY-MM-DD'),
    packageCode,
    orgClassification,
    provinceCode,
    cityCode,
    regionCode,
    accountManager,
    durationUnit,
    durationNum,
    pk,
  }
}

function changeOrgType() {
  formData.orgCode = ''
  orgNamesOptions.value = []
}

async function submitForm(formEl: FormInstance | undefined) {
  if (!formEl) return
  loading.value = true
  await formEl.validate((valid) => {
    if (valid) {
      const conbine = flow([handleData, addOrUpdate])(formData)
      conbine
        .then((res: any) => {
          if (res) {
            router.push('/org-management/organization-order')
          }
          loading.value = false
        })
        .catch(() => {
          loading.value = false
        })
    } else {
      loading.value = false
    }
  })
}

async function sendGetProvinceList() {
  const { data } = await getProvinceList('provincial')
  formData.region.options = data
}
async function fetchFindList() {
  const { data } = await getFindList()
  Object.assign(
    packageCodeOptions,
    data?.map((item: { packageName: any, packageCode: any }) => ({
      label: item.packageName,
      value: item.packageCode,
    })),
  )
}

const fetchOHFindList = debounce(async (keyword) => {
  if (!keyword) return
  const { region, orgClassification } = formData
  const [provinceCode, cityCode, regionCode] = region.value
  const { data } = await OHFindList({
    cityCode,
    limit: 15,
    orgName: keyword,
    orgType: orgClassification,
    page: 1,
    provinceCode,
    regionCode,
  } as any)

  //   Object.assign(
  //     orgNamesOptions,
  //     data?.map((item) => ({
  //       label: item.name,
  //       value: item.orgCode
  //     }))
  //   )
  const newData = data.map((item: { name: any, orgCode: any }) => ({
    label: item.name,
    value: item.orgCode,
  }))

  console.log(newData)

  orgNamesOptions.value = newData
}, 1000)

const resetForm = () => history.back()
</script>

<style lang="scss" scoped>
::v-deep(.el-form) {
    /* stylelint-disable-next-line selector-class-pattern */
    .el-icon--close-tip {
        display: none !important;
    }
}
</style>
