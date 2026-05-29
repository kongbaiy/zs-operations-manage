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
            status-icon
        >
            <el-row>
                <el-col :span="9">
                    <el-form-item prop="orgClassification" :label="$t('medicalManage.orgType') + $t('colon')">
                        <el-select
                            v-model="formData.orgClassification"
                            :placeholder="$t('medicalManage.orgType')"
                            :disabled="shotnap.status === 'update'"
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
                    <el-form-item :label="$t('medicalManage.orgName') + $t('colon')" prop="orgCode">
                        <el-select
                            v-model="formData.orgCode"
                            filterable
                            remote
                            reserve-keyword
                            :placeholder="$t('medicalManage.orgNamePlace')"
                            :remote-method="getOrgOptions"
                            :loading="loading"
                            :disabled="shotnap.status === 'update'"
                        >
                            <el-option
                                v-for="item in orgOptions"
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
                        {{ $t('system.organizationAccount.accountInfo') }}
                    </span>
                    <el-divider />
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('system.organizationAccount.adminName') + $t('colon')"
                        prop="name"
                    >
                        <el-input
                            v-model="formData.name"
                            :placeholder="$t('system.organizationAccount.adminNamePlace')"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item :label="$t('system.organizationAccount.phone') + $t('colon')" prop="phone">
                        <el-input
                            v-model="formData.phone"
                            maxlength="11"
                            :placeholder="$t('system.organizationAccount.phonePlace')"
                            :disabled="shotnap.status === 'update'"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('system.organizationAccount.idCard') + $t('colon')"
                        prop="idCard"
                    >
                        <el-input
                            v-model="formData.idCard"
                            :placeholder="$t('system.organizationAccount.idCardPlace')"
                            maxlength="18"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <!-- <el-row>
        <el-col :span="9">
          <el-form-item
            :label="$t('system.organizationAccount.messageTo') + $t('colon')"
            prop="idCard"
          >
            <el-radio-group v-model="formData.sendType">
              <el-radio value="1">{{ $t('system.organizationAccount.phonePlace') }}</el-radio>
              <el-radio value="2">{{ $t('email') }}</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col></el-row
      >
      <el-row>
        <el-col :span="9">
          <el-form-item :label="$t('email') + $t('colon')" prop="email">
            <el-input
              v-model="formData.email"
              :placeholder="$t('system.organizationAccount.emailPlace')"
            />
          </el-form-item> </el-col
      ></el-row> -->
            <el-row>
                <el-col :span="9">
                    <el-form-item
                        :label="$t('system.organizationAccount.account') + $t('colon')"
                        prop="account"
                    >
                        <el-input
                            v-model="formData.account"
                            :placeholder="$t('system.organizationAccount.accountPlace')"
                            :disabled="shotnap.status === 'update'"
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
import {
//   addOrgBlocAdmin,
//   findOrderByPk,
//   generateAccount,
  getByPk,
  OHFindList,
  updateOrgBlocAdmin,
  verificationIdenticalPhone,
} from '@/api/organization-manage'
import { flow } from 'lodash'
import { reactive, ref } from 'vue'
import type { ILabelValue } from '@/api/common.interface'
import type { FindOrderByPk } from '@/api/organization-manage/index.interface'
import type { ComponentSize, FormInstance, FormRules } from 'element-plus'

const { t } = useI18n()
const router = useRouter()

const loading = ref(false)
const formSize = ref<ComponentSize>('default')
const ruleFormRef = ref<FormInstance>()
const shotnap = computed(() => router.currentRoute.value.query)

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
const orgOptions = reactive<ILabelValue[]>([])
const formData = reactive<any>({
  account: '',
  email: '',
  idCard: '',
  name: '',
  orgClassification: '',
  orgCode: '',
  orgName: '',
  orgType: '',
  phone: '',
  pk: 0,
  sendType: 0,
})

let formDataCopy = reactive<any>({})

const rules = reactive<FormRules<any>>({
  orgClassification: [
    { required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' },
  ],
  orgCode: [{ required: true, message: t('medicalManage.inputRules'), trigger: 'change' }],
  name: [{ required: true, message: t('medicalManage.inputRules'), trigger: 'change' }],
  phone: [
    {
      required: true,
      message: t('medicalManage.inputRules'),
      trigger: 'change',
    },
    { validator: validatePhone, message: t('rules.phone'), trigger: 'blur' },
  ],
  account: [
    {
      required: true,
      message: t('medicalManage.inputRules'),
      trigger: 'change',
    },
  ],
  idCard: [
    { required: false, message: t('placeTips.wrongIDCard'), trigger: 'change' },
    {
      validator: (_rule, value, callback) => {
        // 如果没有输入值，直接通过验证
        if (!value) {
          callback()
          return
        }
         // 定义正则表达式
        // eslint-disable-next-line regexp/no-unused-capturing-group
        const regex = /^(?:(\d{14}[0-9A-Z])|(\d{17}[0-9A-Z]))$/i

        // 测试输入值是否符合正则表达式
        if (regex.test(value)) {
          callback() // 校验通过
        } else {
          callback(new Error(t('placeTips.wrongIDCard'))) // 校验通过
        }
      },
    },
  ],
})
onMounted(() => {
  if (shotnap.value.status === 'update') {
    getAccountByPk()
  }
})
async function getAccountByPk() {
  const { data } = await getByPk({ pk: shotnap.value.pk as string })
  formDataCopy = reactive(data)

  Object.keys(formData).forEach((key) => {
    if (key !== 'orgCode') {
      formData[key] = data[key]
    } else if (key === 'orgCode') {
      formData.orgCode = data.orgName
    }
  })
}

async function submitForm(formEl: FormInstance | undefined) {
  if (!formEl) return
  loading.value = true
  await formEl.validate((valid) => {
    formData.orgCode = formDataCopy.orgCode
    if (valid) {
      const conbine = flow([updateOrgBlocAdmin])(formData)
      conbine
        .then((res: any) => {
          if (res) {
            router.push('/org-management/organization-account')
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
async function getOrgOptions(keyword: string) {
  if (!keyword) return
  if (!formData.orgClassification) return ElMessage.error(t('organizationOrder.selOrgType'))
  const { data } = await OHFindList({
    limit: 15,
    orgName: keyword,
    orgType: formData.orgClassification,
    status: '2',
    page: 1,
  })
  Object.assign(
    orgOptions,
    data?.map((item: { name: any, orgCode: any }) => ({
      label: item.name,
      value: item.orgCode,
    })),
  )
}
// async function genAccount() {
//   if (!formData.name) return
//   const { data } = await generateAccount({ orgCode: formData.orgCode, name: formData.name })
//   formData.account = data.account
// }
function validatePhone(_rule: any, value: any, callback: (arg0?: Error | undefined) => void) {
  if (!value) return callback(new Error(t('rules.phone')))

  identicalPhone(formData)
    .then((isAvailable) => {
      if (!isAvailable) {
        return callback(new Error(t('rules.phone')))
      }
      callback()
    })
    .catch(() => {
      callback(new Error('验证失败，请稍后再试'))
    })
}
async function identicalPhone(params: FindOrderByPk) {
  if (!formData.phone) return
  const { data } = await verificationIdenticalPhone(params)
  return new Promise((resolve) => {
    resolve(data.phone)
  })
}
const resetForm = () => history.back()
</script>
