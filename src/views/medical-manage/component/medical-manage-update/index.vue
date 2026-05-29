<template>
    <div class="add-enterprise">
        <el-row>
            <el-col :span="24">
                <span>
                    {{ $t('medicalManage.orgBasicInfo') }}
                </span>
                <el-divider />
            </el-col>
        </el-row>
        <el-form
            ref="ruleFormRef"
            :model="formOrgData"
            :rules="rules"
            label-width="auto"
            class="demo-ruleForm"
            :size="formSize"
            :disabled="shotnap.status === 'look' || false"
            status-icon
            @submit.prevent="submitForm(ruleFormRef)"
        >
            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.orgName') + $t('colon')" prop="orgName">
                        <el-input
                            v-model="formOrgData.orgName"
                            maxlength="30"
                            :placeholder="$t('medicalManage.orgNamePlace')"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.orgUnifiedCreditCode') + $t('colon')" prop="usci">
                        <el-input
                            v-model="formOrgData.usci"
                            maxlength="18"
                            :placeholder="$t('medicalManage.orgUnifiedPlace')"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.orgAbbreviation') + $t('colon')" prop="alias">
                        <el-input
                            v-model="formOrgData.alias"
                            maxlength="18"
                            :placeholder="$t('medicalManage.orgAbbreviationPlaceholder')"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item
                        :label="$t('medicalManage.orgEconomicCategory') + $t('colon')"
                        prop="economyType"
                    >
                        <el-select
                            v-model="formOrgData.economyType"
                            :placeholder="$t('medicalManage.selectEconomicPlaceholder')"
                        >
                            <el-option
                                v-for="item in ETOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item prop="orgType" :label="$t('medicalManage.orgType') + $t('colon')">
                        <el-cascader
                            v-model="formOrgData.orgType"
                            class="w-full"
                            :placeholder="$t('medicalManage.selectTypePlaceholder')"
                            :options="orgTypeOptions"
                            :props="ETProps"
                            clearable
                            filterable
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="7" class="pl-6">
                    <el-form-item :label="$t('medicalManage.orgGrade') + $t('colon')" prop="orgLevel">
                        <el-select
                            v-model="formOrgData.orgLevel"
                            :placeholder="$t('medicalManage.selOrgLevel')"
                            @change="getOrgLevelByType(formOrgData.orgLevel, '2')"
                        >
                            <el-option
                                v-for="item in orgLevelOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="4" class="!max-w-[15.1%]" prop="orgGrade">
                    <el-select v-model="formOrgData.orgGrade" :placeholder="$t('medicalManage.selOrgGrade')">
                        <el-option
                            v-for="item in orgGradeOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="24">
                    <span>
                        {{ $t('medicalManage.orgAddressInfo') }}
                    </span>
                    <el-divider />
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.region') + $t('colon')" prop="region">
                        <el-cascader
                            v-model="formOrgData.region"
                            class="w-full"
                            :options="regionOptions"
                            :props="regionCascaderProps"
                            :placeholder="$t('organizationOrder.selRegion')"
                            clearable
                        />
                    </el-form-item>
                </el-col>

                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.upOrg') + $t('colon')" prop="parentHealthCommission">
                        <el-cascader
                            v-model="formOrgData.parentHealthCommission"
                            class="w-full"
                            :options="orgUpselect"
                            :props="seniorCascaderProps"
                            :placeholder="$t('medicalManage.selectUpPlaceholder')"
                            clearable
                        />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="22" class="pl-6 pr-6">
                    <el-form-item :label="$t('medicalManage.orgAddress') + $t('colon')" prop="address">
                        <el-input
                            v-model="formOrgData.address"
                            type="textarea"
                            maxlength="300"
                            show-word-limit
                        />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="24">
                    <span>
                        {{ $t('medicalManage.coreMembers') }}
                    </span>
                    <el-divider />
                </el-col>
            </el-row>
            <el-row v-for="(member, index) of formOrgData.members" :key="index">
                <el-col :span="7">
                    <el-form-item
                        :label="$t('medicalManage.coreMembersList[0]') + $t('colon')"
                        :prop="member.name"
                    >
                        <el-input
                            v-model="member.name"
                            :placeholder="$t('medicalManage.memberPace[0]')"
                            maxlength="30"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="7">
                    <el-form-item
                        :label="$t('medicalManage.coreMembersList[1]') + $t('colon')"
                        :prop="member.position"
                    >
                        <el-input
                            v-model="member.position"
                            :disabled="member.disabled"
                            :placeholder="$t('medicalManage.memberPace[1]')"
                            maxlength="30"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="7">
                    <el-form-item
                        :label="$t('medicalManage.coreMembersList[2]') + $t('colon')"
                        prop="member.tenure"
                    >
                        <el-date-picker
                            v-model="member.tenure"
                            type="daterange"
                            :start-placeholder="$t('medicalManage.memberPace[2]')"
                            :end-placeholder="$t('medicalManage.memberPace[3]')"
                            :default-value="[
                                new Date(moment().format('YYYY-MM-DD')),
                                new Date(moment().add(1, 'months').format('YYYY-MM-DD')),
                            ]"
                        />
                    </el-form-item>
                </el-col>
                <div
                    v-if="member.button === 'add'"
                    class="pointer add"
                    @click="addMember(formOrgData.members)"
                >
                    <svg
                        viewBox="0 0 1024 1024"
                        width="1.2em"
                        height="1.2em"
                        class="mt-1.8 text-lg color-theme"
                    >
                        <path
                            fill="currentColor"
                            d="M328 544h152v152c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V544h152c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H544V328c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v152H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8"
                        />
                        <path
                            fill="currentColor"
                            opacity="0.9"
                            d="M880 19H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32m-40 728H184V184h656z"
                        />
                    </svg>
                </div>
                <div
                    v-if="member.button === 'delete'"
                    class="pointer del"
                    @click="delMember(formOrgData.members, index)"
                >
                    <svg
                        viewBox="0 0 1024 1024"
                        width="1.2em"
                        height="1.2em"
                        class="mt-1.8 text-lg color-red"
                    >
                        <path
                            fill="currentColor"
                            d="M160 256H96a32 32 0 0 1 0-64h256V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32zm448-64v-64H416v64zM224 896h576V256H224zm192-98a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32m192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32"
                        />
                    </svg>
                </div>
            </el-row>

            <el-row>
                <el-col :span="24">
                    <span>
                        {{ $t('medicalManage.otherInfo') }}
                    </span>
                    <el-divider />
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="11">
                    <el-form-item :label="$t('medicalManage.phone') + $t('colon')" prop="telephone" class="px-6">
                        <el-input
                            v-model="formOrgData.telephone"
                            :placeholder="$t('medicalManage.phonePlaceholder')"
                            @input="inputLength($event, 'telephone', 35)"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="11">
                    <el-form-item :label="$t('medicalManage.phoneTime') + $t('colon')" class="clear-margin">
                        <el-form-item :label="$t('medicalManage.am') + $t('colon')" prop="amPhoneTime">
                            <el-time-picker
                                v-model="formOrgData.amPhoneTime"
                                is-range
                                format="HH:mm"
                                value-format="HH:mm"
                                start-placeholder="开始时间"
                                end-placeholder="结束时间"
                                placeholder="选择时间范围"
                                style="align-items: center; width: 48%;"
                            />
                        </el-form-item>

                        <el-form-item :label="$t('medicalManage.pm') + $t('colon')" prop="pmPhoneTime" class="mt-4">
                            <el-time-picker
                                v-model="formOrgData.pmPhoneTime"
                                is-range
                                format="HH:mm"
                                value-format="HH:mm"
                                style="align-items: center; width: 48%;"
                                start-placeholder="开始时间"
                                end-placeholder="结束时间"
                                placeholder="选择时间范围"
                            />
                        </el-form-item>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.facsimile') + $t('colon')" prop="fax">
                        <el-input v-model="formOrgData.fax" :placeholder="$t('medicalManage.facsimilePlace')" @input="inputLength($event, 'fax', 15)" />
                    </el-form-item>
                </el-col>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.zipCode') + $t('colon')" prop="postalCode">
                        <el-input
                            v-model="formOrgData.postalCode"
                            :placeholder="$t('medicalManage.zipCodePlace')"
                            @input="inputLength($event, 'postalCode', 6)"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.website') + $t('colon')" prop="website">
                        <el-input
                            v-model="formOrgData.website"
                            :placeholder="$t('medicalManage.websitePlace')"
                            maxlength="100"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.miniProgram') + $t('colon')" prop="miniProgram">
                        <el-input
                            v-model="formOrgData.appletName"
                            :placeholder="$t('medicalManage.miniProgramPlace')"
                            maxlength="15"
                        />
                        <el-input
                            v-model="formOrgData.appletUrl"
                            class="mt-4"
                            :placeholder="$t('medicalManage.miniProgramUrl')"
                            maxlength="100"
                        />
                    </el-form-item>
                </el-col>
                <!-- <el-col :span="5" class="margin-lt-rt">
          <el-form-item>
            <el-input
              v-model="formOrgData.appletUrl"
              :placeholder="$t('medicalManage.miniProgramUrl')"
            />
          </el-form-item>
        </el-col> -->

                <el-col :span="11" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.officialAccount') + $t('colon')" prop="website">
                        <el-input
                            v-model="formOrgData.officialAccountName"
                            :placeholder="$t('medicalManage.officialAccountPlace')"
                            maxlength="15"
                        />
                        <el-input
                            v-model="formOrgData.officialAccountUrl"
                            class="mt-4"
                            :placeholder="$t('medicalManage.officialUrl')"
                            maxlength="100"
                        />
                    </el-form-item>
                </el-col>
                <!-- <el-col :span="5" class="margin-lt-rt">
          <el-form-item>
            <el-input
              v-model="formOrgData.officialAccountUrl"
              :placeholder="$t('medicalManage.officialUrl')"
            />
          </el-form-item>
        </el-col> -->
            </el-row>
            <el-row>
                <el-form-item
                    class="margin-lt-rt"
                    :label="$t('medicalManage.miniProgramCode') + $t('colon')"
                >
                    <el-upload
                        ref="appletUpload"
                        v-model:file-list="appletPhotoList"
                        :limit="1"
                        :before-upload="beforeUpload"
                        action="/system/file/1.0/upload/uploadLocalPathFile"
                        list-type="picture-card"
                        :on-preview="handleLogoPictureCardPreview"
                        :on-remove="handleRemove1"
                        :on-success="uploadAppletPhotoSuccess"
                        :on-exceed="applethandleExceed"
                        accept=".jpg,.png,.pdf,gif"
                    >
                        <el-icon><plus /></el-icon>
                        <template #tip>
                            <div class="el-upload__tip">
                                {{ $t('uploadLimitation') }}
                            </div>
                        </template>
                    </el-upload>
                    <el-dialog v-model="dialogVisible">
                        <img class="w-100% h-100%" w-full :src="dialogImageUrl" alt="Preview Image">
                    </el-dialog>
                </el-form-item>

                <el-form-item
                    class="ml-60"
                    :label="$t('medicalManage.officialAccountCode') + $t('colon')"
                >
                    <el-upload
                        ref="OAPUpload"
                        v-model:file-list="officialAccountPhotoList"
                        :limit="1"
                        :before-upload="beforeUpload"
                        action="/system/file/1.0/upload/uploadLocalPathFile"
                        list-type="picture-card"
                        :on-preview="handleLogoPictureCardPreview"
                        :on-remove="handleRemove2"
                        :on-success="uploadOAPSuccess"
                        :on-exceed="OAPHandleExceed"
                        accept=".jpg,.png,.pdf,gif"
                    >
                        <el-icon><plus /></el-icon>
                        <template #tip>
                            <div class="el-upload__tip">
                                {{ $t('uploadLimitation') }}
                            </div>
                        </template>
                    </el-upload>
                </el-form-item>
            </el-row>

            <el-row>
                <el-col :span="22">
                    <el-form-item
                        :label="$t('medicalManage.orgIntroduction') + $t('colon')"
                        prop="introduction"
                        class="margin-lt-rt"
                    >
                        <el-input
                            v-model="formOrgData.introduction"
                            type="textarea"
                            maxlength="5000"
                            show-word-limit
                            :placeholder="$t('medicalManage.orgPlace')"
                            :autosize="{ minRows: 5, maxRows: 5 }"
                        />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-form-item class="margin-lt-rt" :label="$t('medicalManage.logo') + $t('colon')">
                    <el-upload
                        ref="logoUpload"
                        v-model:file-list="logoList"
                        :limit="1"
                        :before-upload="beforeUpload"
                        action="/system/file/1.0/upload/uploadLocalPathFile"
                        list-type="picture-card"
                        :on-preview="handleLogoPictureCardPreview"
                        :on-remove="handleRemove3"
                        :on-success="uploadLogoSuccess"
                        :on-exceed="logoHandleExceed"
                        accept=".jpg,.png,.pdf,gif"
                    >
                        <el-icon><plus /></el-icon>
                        <template #tip>
                            <div class="el-upload__tip">
                                {{ $t('uploadLimitation') }}
                            </div>
                        </template>
                    </el-upload>
                </el-form-item>
            </el-row>

            <el-form-item
                class="margin-lt-rt"
                :label="$t('medicalManage.images') + $t('colon')"
                prop="introductionPhoto"
            >
                <!-- :on-remove="handleRemove" -->
                <el-upload
                    ref="IPUpload"
                    v-model:file-list="IPFileList"
                    action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card"
                    accept=".jpg,.png,.pdf,gif"
                    :limit="5"
                    :on-remove="handleRemove4"
                    :before-upload="IPBeforeUpload"
                    :on-preview="handleLogoPictureCardPreview"
                    :on-success="uploadIPSuccess"
                    :on-exceed="imgsHandleExceed"
                >
                    <el-icon><plus /></el-icon>
                    <template #tip>
                        <div class="el-upload__tip">
                            {{ $t('uploadLimitation') }}
                        </div>
                    </template>
                </el-upload>
            </el-form-item>

            <el-row>
                <el-col :span="18">
                    <div class="operate margin-lt-rt">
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
  getAllListByType,
  getAllOrgUpListByType,
  getEnconomyType,
  getOrgLevelByParentCode,
  getProvinceList,
  getRegionList,
} from '@/api/enterprise-manage'
import { addOrgHospital, editOrgHospital, loadHospitalDetail } from '@/api/organization-manage'
import { Plus } from '@element-plus/icons-vue'
import { getAccessToken } from '@packages/utils'
import {
  type CascaderOption,
  type CascaderProps,
  type ComponentSize,
  ElMessage,
  type FormInstance,
  type FormRules,
  type UploadFile,
  type UploadFiles,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile,

} from 'element-plus'
import { flow } from 'lodash'
import moment from 'moment'
import { reactive, ref } from 'vue'
import type { Members } from '@/api/enterprise-manage/index.interface'

getEnterpriseType('org_type')
sendGetAllListByType('economy_type')
getOrgUpAllListByType('country_nhc')
getOrgGradeByType('org_level')
sendGetProvinceList()
const { t } = useI18n()
const router = useRouter()
const loading = ref(false)
const formSize = ref<ComponentSize>('default')
const ruleFormRef = ref<FormInstance>()

const dialogImageUrl = ref('')
const logoList = reactive([])
const IPFileList = reactive([])
const officialAccountPhotoList = reactive([])
const appletPhotoList = reactive([])
const dialogVisible = ref(false)
const logoUpload = ref<UploadInstance>()
const IPUpload = ref<UploadInstance>()
const appletUpload = ref<UploadInstance>()
const OAPUpload = ref<UploadInstance>()

const formOrgData = reactive<any>({
  orgName: '',
  usci: '',
  alias: '',
  address: '',
  countryCode: '',
  provinceCode: '',
  cityCode: '',
  fax: '',
  telephone: '',
  amPhoneTime: '',
  pmPhoneTime: '',
  postalCode: '',
  website: '',
  appletName: '',
  appletPhoto: [],
  appletUrl: '',
  officialAccountName: '',
  officialAccountPhoto: [],
  officialAccountUrl: '',
  logo: [],
  introduction: '',
  introductionPhoto: [],
  orgGrade: '',
  orgLevel: '',
  region: '',
  parentHealthCommission: '',
  economyType: '',
  orgType: '',
  members: [
    {
      name: '',
      inaugurationEndTime: '',
      inaugurationStartTime: '',
      position: t('system.organizationManage.medicalManage.dean'),
      tenure: '',
      button: 'add',
      disabled: true,
    },
    {
      name: '',
      inaugurationEndTime: '',
      inaugurationStartTime: '',
      position: t('system.organizationManage.medicalManage.branchDean'),
      tenure: '',
      disabled: true,
    },
    {
      name: '',
      inaugurationEndTime: '',
      inaugurationStartTime: '',
      position: t('system.organizationManage.medicalManage.medicalDirector'),
      tenure: '',
      disabled: true,
    },
  ],
})

const ETProps = ref<CascaderProps>({
  value: 'dictValue',
  label: 'dictLabel',
  children: 'childs',
  checkStrictly: true,
})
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
const seniorCascaderProps = {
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
interface AuthInfo {
  domainName: string
}

const authInfo = ref<AuthInfo | null>(null)
const ETOptions = reactive<any[]>([])
let orgGradeOptions = reactive<any[]>([])
const orgLevelOptions = reactive<any[]>([])
const orgUpselect = reactive([])
const orgTypeOptions = reactive([])
const regionOptions = reactive([])
const timer = ref()
const rules = reactive<FormRules<any>>({
  orgName: [{ required: true, message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
  usci: [{ required: true, message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
  alias: [{ required: true, message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
  orgGrade: [{ required: true, message: t('enterpriseManage.selPlace'), trigger: 'blur' }],
  orgType: [{ required: true, message: t('enterpriseManage.selPlace'), trigger: 'blur' }],
  region: [
    {
      required: true,
      message: t('enterpriseManage.selPlace'),
      trigger: 'change',
    },
  ],
  economyType: [
    {
      required: true,
      message: t('enterpriseManage.selPlace'),
      trigger: 'change',
    },
  ],
})
const shotnap = computed(() => router.currentRoute.value.query)

function inputLength(value: string, field: string | number, maxLength = 35) {
  // 使用正则表达式：只允许数字和分号
  const regex = /^[0-9;]*$/

  // 在输入法输入过程中，处理拼音与中文字符
  const validValue = value.split('').filter(char => regex.test(char)).join('')

  // 如果输入不符合正则，恢复到有效的值
  if (value !== validValue) {
    formOrgData[field] = validValue
    return
  }

  // 限制输入的长度
  if (validValue.length > maxLength) {
    formOrgData[field] = validValue.slice(0, maxLength)
  } else {
    formOrgData[field] = validValue
  }
}

const applethandleExceed: UploadProps['onExceed'] = (files) => {
  appletUpload.value!.clearFiles()
  const file = files[0] as UploadRawFile
  appletUpload.value!.handleStart(file)
}
const OAPHandleExceed: UploadProps['onExceed'] = (files) => {
  OAPUpload.value!.clearFiles()
  const file = files[0] as UploadRawFile
  OAPUpload.value!.handleStart(file)
}
const logoHandleExceed: UploadProps['onExceed'] = (files) => {
  logoUpload.value!.clearFiles()
  const file = files[0] as UploadRawFile
  logoUpload.value!.handleStart(file)
}
const imgsHandleExceed: UploadProps['onExceed'] = () => {
  ElMessage({
    message: '最多上传5张.',
    type: 'warning',
  })
}
function handleData(data: any) {
  const {
    members,
    region,
    amPhoneTime,
    pmPhoneTime,
    orgType = [],
    parentHealthCommission = [],
    introductionPhoto = [],
    logo = [],
    officialAccountPhoto = [],
    appletPhoto = [],
  } = data
  const [countryCode, provinceCode, cityCode, regionCode] = region
  const formatDate = (time: string, format: string) => moment(time).format(format)
  return {
    ...data,
    members: members.map((item: { tenure?: any, name?: any, position?: any }) => {
      const { name, position } = item
      const timeParams: any = {}
      const [inaugurationStartTime, inaugurationEndTime] = item.tenure
      if (inaugurationStartTime && inaugurationEndTime) {
        timeParams.inaugurationStartTime = formatDate(inaugurationStartTime, 'YYYY-MM-DD')
        timeParams.inaugurationEndTime = formatDate(inaugurationEndTime, 'YYYY-MM-DD')
        return {
          name,
          position,
          ...timeParams,
        }
      } else {
        return {
          name,
          position,
        }
      }
    }),
    countryCode,
    provinceCode,
    cityCode,
    regionCode,
    parentHealthCommission: Array.isArray(parentHealthCommission) ? parentHealthCommission[parentHealthCommission.length - 1] : parentHealthCommission,
    amPhoneTime: amPhoneTime?.join('~') || '',
    pmPhoneTime: pmPhoneTime?.join('~') || '',
    orgType: orgType[1],
    introductionPhoto: JSON.stringify(introductionPhoto),
    logo: JSON.stringify(logo),
    officialAccountPhoto: JSON.stringify(officialAccountPhoto),
    appletPhoto: JSON.stringify(appletPhoto),
  }
}

async function submitForm(formEl: FormInstance | undefined) {
  if (!formEl) return

  loading.value = true

  type FormStatusType = 'look' | 'update' // Define the type if not imported
  const _form: Record<FormStatusType, (data: any) => Promise<any>> = {
    look: addOrgHospital,
    update: editOrgHospital,
  }

  await formEl.validate((valid) => {
    const status: FormStatusType = shotnap.value.status as FormStatusType
    if (status === 'update') {
      formOrgData.pk = shotnap.value.pk
      formOrgData.orgCode = shotnap.value.orgCode
    }
    if (valid) {
      const conbine = flow([handleData, _form[status]])(formOrgData)
      conbine
        .then((res: any) => {
          if (res) {
            router.push('/org-management/medical-manage')
            loading.value = false
          }
        })
        .catch(() => {
          loading.value = false
        })
    } else {
      loading.value = false
    }
  })
}

const resetForm = () => history.back()

const handleRemove1: UploadProps['onRemove'] = () => {
  appletUpload.value!.clearFiles()
  formOrgData.appletPhoto = []
}
const handleRemove2: UploadProps['onRemove'] = () => {
  OAPUpload.value!.clearFiles()
  formOrgData.officialAccountPhoto = []
}
const handleRemove3: UploadProps['onRemove'] = () => {
  logoUpload.value!.clearFiles()
  formOrgData.logo = []
}
const handleRemove4: UploadProps['onRemove'] = (_uploadFile, uploadFiles) => {
  if (uploadFiles.length === 0) {
    IPUpload.value!.clearFiles()
    formOrgData.introductionPhoto = []
  } else {
    formOrgData.introductionPhoto = uploadFiles.map(item => item.url?.replace(/^https?:\/\/[^/]+\//, ''))
  }
}

const handleLogoPictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

function addMember(members: Members[]) {
  members.push({
    name: '',
    inaugurationEndTime: '',
    inaugurationStartTime: '',
    position: '',
    tenure: '',
    button: 'delete',
  })
}
onMounted(() => {
  getHospitalDetail()
  // 以前是只讓看不讓改，現在是改和看都需要
  // if (shotnap.value.status == 'look') {
  //   getHospitalDetail()
  // }
})

// function filterLevelLabel(data: any, levelKey?: string) {
//   return data.filter((i: { code: string | undefined }) => i.code == levelKey)[0]
// }

async function getHospitalDetail() {
  // const authInfo = getAccessToken() || {}
  authInfo.value = getAccessToken() || {}
  const { data } = await loadHospitalDetail({ pk: shotnap.value.pk as string })
  const { countryCode, provinceCode, cityCode, regionCode } = data

//   const levelData = null
  Object.keys(formOrgData).forEach((key) => {
    if (key === 'region') {
      formOrgData.region = [countryCode, provinceCode, cityCode, regionCode]
    } else if (key === 'parentHealthCommission') {
      formOrgData[key] = data[key]
    } else if (key === 'amPhoneTime' || key === 'pmPhoneTime') {
      formOrgData[key] = data[key]?.split('~')
    } else if (key === 'members') {
      formOrgData[key] = data[key].map((member: any) => {
        const { inaugurationStartTime, inaugurationEndTime } = member
        member.tenure = [inaugurationStartTime, inaugurationEndTime]
        member.button = 'delete'
        return member
      })
      if (data[key].length >= 0) {
        data[key][0].button = 'add'
      }
    } else if (key === 'orgGrade') {
      timer.value = setTimeout(() => {
        if (formOrgData.orgGrade) {
          getOrgLevelByType(formOrgData.orgLevel, '2')
        } else {
          getOrgLevelByType(formOrgData.orgLevel, '1').then((res) => {
            orgGradeOptions = reactive(res)
          })
        }
      }, 800)
      formOrgData[key] = data[key]
    } else if (key === 'orgLevel') {
      formOrgData[key] = data[key]
      // levelData.then((result) => {
      //   if (result.length) formOrgData[key] = filterLevelLabel(result, data[key]).value
      // })
    } else if (key === 'appletPhoto') {
      formOrgData[key] = JSON.parse(data[key])
      if (formOrgData[key] === '') return
      Object.assign(
        appletPhotoList,
        formOrgData[key]?.map((item: any, index: number) => {
          return { name: index, url: `${authInfo.value?.domainName}/${item}` }
        }),
      )
    } else if (key === 'officialAccountPhoto') {
      formOrgData[key] = JSON.parse(data[key])
      if (formOrgData[key] === '') return
      Object.assign(
        officialAccountPhotoList,
        formOrgData[key]?.map((item: any, index: number) => {
          return { name: index, url: `${authInfo.value?.domainName}/${item}` }
        }),
      )
    } else if (key === 'logo') {
      formOrgData[key] = JSON.parse(data[key])
      if (formOrgData[key] === '') return
      Object.assign(
        logoList,
        formOrgData[key]?.map((item: any, index: number) => {
          return { name: index, url: `${authInfo.value?.domainName}/${item}` }
        }),
      )
    } else if (key === 'introductionPhoto') {
      formOrgData[key] = JSON.parse(data[key])
      if (formOrgData[key] === '') return
      Object.assign(
        IPFileList,
        formOrgData[key]?.map((item: any, index: number) => {
          return { name: index, url: `${authInfo.value?.domainName}/${item}` }
        }),
      )
    } else if (key === 'orgType') {
      formOrgData.orgType = [data[key].slice(0, data[key].length - 1), data[key]]
    } else {
      formOrgData[key] = data[key]
    }
  })
}
const delMember = (members: Members[], index: number) => members.splice(index, 1)
function beforeUpload(file: UploadRawFile) {
  const isValid = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'].includes(file.type)
  const isValidSize = file.size / 1024 / 1024 < 10 // 小于 10MB
  if (!isValid) {
    ElMessage({
      message: t('uploadTips'),
      type: 'warning',
    })
  } else if (!isValidSize) {
    ElMessage(t('uploadFileTooLarge'))
  }
  return isValid
}
function IPBeforeUpload(file: UploadRawFile) {
  if (formOrgData.introductionPhoto && formOrgData.introductionPhoto.length >= 5) return false
  return beforeUpload(file)
}
function uploadAppletPhotoSuccess(response: any) {
  const {
    data: {
      taskRecord: { fileIdentifier },
    },
  } = response
  dialogImageUrl.value = fileIdentifier
  formOrgData.appletPhoto = [fileIdentifier]
}
function uploadLogoSuccess(response: any) {
  const {
    data: {
      taskRecord: { fileIdentifier },
    },
  } = response
  dialogImageUrl.value = fileIdentifier
  formOrgData.logo = [fileIdentifier]
}
function uploadOAPSuccess(response: any) {
  const {
    data: {
      taskRecord: { fileIdentifier },
    },
  } = response
  dialogImageUrl.value = fileIdentifier
  formOrgData.officialAccountPhoto = [fileIdentifier]
}

function uploadIPSuccess(_response: any, _uploadFile: UploadFile, uploadFiles: UploadFiles) {
  // const { path } = response.data
  // const result = path.replace(/^https?:\/\/[^\/]+\//, '');
  // const {
  //   data: {
  //     taskRecord: { objectKey }
  //   }
  // } = response
  formOrgData.introductionPhoto = uploadFiles.map((item: any) => {
    if (Object.prototype.hasOwnProperty.call(item, 'response')) {
      return item.response.data.path.replace(/^https?:\/\/[^/]+\//, '')
    } else {
      return item.url.replace(/^https?:\/\/[^/]+\//, '')
    }
  })
}
// 获取经济类别
async function sendGetAllListByType(type: 'economy_type') {
  const { data } = await getEnconomyType({ type })
  Object.assign(
    ETOptions,
    data?.map((item: { dictLabel: any, dictValue: any }) => ({
      label: item.dictLabel,
      value: item.dictValue,
    })),
  )
}

// 上级组织
async function getOrgUpAllListByType(type: 'country_nhc') {
  const { data } = await getAllOrgUpListByType({ type })
  Object.assign(orgUpselect, data)
}

// 获取机构类型（等）
async function getOrgGradeByType(type: 'org_level') {
  const { data } = await getEnconomyType({ type })
  Object.assign(
    orgLevelOptions,
    data?.map((item: { dictLabel: any, dictValue: any, dictCode: any }) => ({
      label: item.dictLabel,
      value: item.dictValue,
      code: item.dictCode,
    })),
  )
  if (shotnap.value.status === 'look') {
    getHospitalDetail()
  }
}

// 获取机构类型（级）
async function getOrgLevelByType(parentCode: string, type: string) {
  const { data } = await getOrgLevelByParentCode({ parentCode })
  if (type === '2') {
    const _item = orgLevelOptions.filter(item => item.value === parentCode)
    getOrgLevelByParentCode({ parentCode: _item[0].code }).then((res) => {
      const { data } = res
      return Object.assign(
        orgGradeOptions,
        data?.map((item: { dictLabel: any, dictValue: any }) => ({
          label: item.dictLabel,
          value: item.dictValue,
        })),
      )
    })
  } else {
    return Object.assign(
      orgGradeOptions,
      data?.map((item: { dictLabel: any, dictValue: any, dictCode: any }) => ({
        label: item.dictLabel,
        value: item.dictValue,
        code: item.dictCode,
        // code: item.dictValue
      })),
    )
  }
}

// 获取企业类别
async function getEnterpriseType(type: 'org_type') {
  const { data } = await getAllListByType({ type })
  Object.assign(orgTypeOptions, data)
}
async function sendGetProvinceList() {
  const { data } = await getProvinceList('country')
  Object.assign(regionOptions, data)
}
</script>

<style lang="scss" scoped>
::v-deep(.el-form) {
    /* stylelint-disable-next-line selector-class-pattern */
    .el-icon--close-tip {
        display: none !important;
    }
}

.margin-lt-rt {
    padding: 0 25px;
}

.clear-margin {
    @apply pl-6;

    > ::v-deep(.el-form-item__content) {
        @apply w-full;

        .el-form-item {
            @apply w-full pr-6;

            .el-form-item__label-wrap {
                @apply ml-0 !;
            }

            .el-form-item__content {
                @apply w-full;
            }
        }
    }
}

.operate {
    width: 100%;
    padding-bottom: 18px;
    text-align: right;
}

.add,
.del {
    margin-left: 10px;
}

.pointer {
    cursor: pointer;
}
</style>
