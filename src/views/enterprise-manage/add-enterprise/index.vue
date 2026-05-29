<template>
    <div class="add-enterprise">
        <el-row>
            <el-col :span="24">
                <span>
                    {{ $t('enterpriseManage.enterpriseBasicInfo') }}
                </span>
                <el-divider />
            </el-col>
        </el-row>
        <el-form
            ref="ruleFormRef" :model="formData" :rules="rules" label-width="auto" class="demo-ruleForm"
            :size="formSize" :disabled="shotnap.type === 'look'"
        >
            <el-row>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('enterpriseManage.enterpriseName') + $t('colon')" prop="blocName">
                        <el-input
                            v-model="formData.blocName"
                            :placeholder="$t('system.organizationManage.enterpriseManage.inputEnterpriseName')"
                            maxlength="30"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.orgUnifiedCreditCode') + $t('colon')" prop="usci">
                        <el-input v-model="formData.usci" :placeholder="$t('medicalManage.orgUnifiedPlace')" maxlength="18" />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('enterpriseManage.enterpriseAbbreviation') + $t('colon')" prop="alias">
                        <el-input v-model="formData.alias" :placeholder="$t('medicalManage.orgAbbreviationPlaceholder')" maxlength="18" />
                    </el-form-item>
                </el-col>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item
                        :label="$t('enterpriseManage.enterpriseEconomicCategory') + $t('colon')"
                        prop="economyType.value"
                    >
                        <el-select
                            v-model="formData.economyType.value"
                            :placeholder="$t('medicalManage.selectEconomicPlaceholder')"
                        >
                            <el-option
                                v-for="item in formData.economyType.options" :key="item.value"
                                :label="item.label" :value="item.value"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item prop="orgType.value" :label="$t('enterpriseManage.enterpriseType') + $t('colon')">
                        <el-cascader
                            v-model="formData.orgType.value"
                            :placeholder="$t('enterpriseManage.enterpriseType')" :options="formData.orgType.options"
                            :props="OrgProps" clearable filterable
                        />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="24">
                    <span>
                        {{ $t('enterpriseManage.enterpriseAddressInfo') }}
                    </span>
                    <el-divider />
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.region') + $t('colon')" prop="region.value">
                        <el-cascader
                            v-model="formData.region.value" :options="formData.region.options"
                            :props="regionCascaderProps" :placeholder="$t('organizationOrder.selRegion')" clearable
                        />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="18" class="margin-lt-rt">
                    <el-form-item :label="$t('enterpriseManage.enterpriseAddress') + $t('colon')" prop="address">
                        <el-input v-model="formData.address" type="textarea" maxlength="300" show-word-limit />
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
            <el-row v-for="(member, index) of formData.members" :key="index">
                <el-form-item
                    :label="$t('medicalManage.coreMembersList[0]') + $t('colon')" style="width: 24%;"
                    :prop="member.name"
                >
                    <el-input v-model="member.name" :placeholder="$t('medicalManage.memberPace[0]')" />
                </el-form-item>
                <el-form-item
                    :label="$t('medicalManage.coreMembersList[1]') + $t('colon')" :prop="member.position"
                    style="width: 24%;"
                >
                    <el-input
                        v-model="member.position" :disabled="member.disabled"
                        :placeholder="$t('medicalManage.memberPace[1]')"
                    />
                </el-form-item>
                <el-form-item
                    :label="$t('medicalManage.coreMembersList[2]') + $t('colon')" prop="member.tenure"
                    style="width: 24%;"
                >
                    <el-date-picker
                        v-model="member.tenure" type="daterange"
                        :start-placeholder="$t('medicalManage.memberPace[2]')"
                        :end-placeholder="$t('medicalManage.memberPace[3]')" :default-value="[
                            new Date(moment().format('YYYY-MM-DD')),
                            new Date(moment().add(1, 'months').format('YYYY-MM-DD')),
                        ]"
                    />
                </el-form-item>
                <div v-if="member.button === 'add'" class="pointer add" @click="addMember(formData.members)">
                    <svg viewBox="0 0 1024 1024" width="1.2em" height="1.2em" class="mt-1.8 text-lg color-theme">
                        <path
                            fill="currentColor"
                            d="M328 544h152v152c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V544h152c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H544V328c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v152H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8"
                        />
                        <path
                            fill="currentColor" opacity="0.9"
                            d="M880 19H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32m-40 728H184V184h656z"
                        />
                    </svg>
                </div>
                <div v-if="member.button === 'delete'" class="pointer del" @click="delMember(formData.members, index)">
                    <svg viewBox="0 0 1024 1024" width="1.2em" height="1.2em" class="mt-1.8 text-lg color-red">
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
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('enterpriseManage.natureBusiness') + $t('colon')" prop="businessScope">
                        <el-input
                            v-model="formData.businessScope"
                            :placeholder="$t('enterpriseManage.natureBusinessPlace')"
                        />
                    </el-form-item>
                </el-col>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('enterpriseManage.businessTerm') + $t('colon')" prop="operatingPeriod">
                        <el-date-picker
                            v-model="formData.operatingPeriod" type="daterange" :default-value="[
                                new Date(moment().format('YYYY-MM-DD')),
                                new Date(moment().add(1, 'months').format('YYYY-MM-DD')),
                            ]"
                        />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.phone') + $t('colon')" prop="telephone">
                        <el-input v-model="formData.telephone" :placeholder="$t('medicalManage.phonePlaceholder')" @input="inputLength($event, 'telephone', 35)" />
                    </el-form-item>
                </el-col>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.facsimile') + $t('colon')" prop="fax">
                        <el-input v-model="formData.fax" :placeholder="$t('medicalManage.facsimilePlace')" @input="inputLength($event, 'fax', 15)" />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="9" class="margin-lt-rt">
                    <el-form-item :label="$t('medicalManage.website') + $t('colon')" prop="website">
                        <el-input v-model="formData.website" :placeholder="$t('medicalManage.websitePlace')" maxlength="100" />
                    </el-form-item>
                </el-col>
            </el-row>

            <el-form-item class="margin-lt-rt" :label="$t('medicalManage.logo') + $t('colon')" prop="logo">
                <el-upload
                    ref="logoUpload" v-model:file-list="formData.logo.fileList" :before-upload="beforeUpload"
                    action="/system/file/1.0/upload/uploadLocalPathFile" list-type="picture-card"
                    :on-preview="handleLogoPictureCardPreview" :on-remove="handleRemove" :on-success="uploadLogoSuccess"
                    :on-exceed="handleLogoExceed" accept=".jpg,.png,.pdf,gif" :limit="1"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                    <template #tip>
                        <div class="el-upload__tip">
                            {{ $t('uploadLimitation') }}
                        </div>
                    </template>
                </el-upload>
                <el-dialog v-model="formData.logo.dialogVisible">
                    <img w-full :src="formData.logo.dialogImageUrl" alt="Preview Image">
                </el-dialog>
            </el-form-item>

            <el-form-item
                class="margin-lt-rt" :label="$t('medicalManage.images') + $t('colon')"
                prop="introductionPhoto"
            >
                <el-upload
                    ref="IPUpload" v-model:file-list="formData.introductionPhoto.fileList"
                    :before-upload="introductionPhotoBeforeUpload"
                    action="/system/file/1.0/upload/uploadLocalPathFile" list-type="picture-card"
                    :on-preview="handleIPictureCardPreview" :on-remove="handleRemove" :on-success="uploadIPSuccess"
                    :on-exceed="handleIPExceed" accept=".jpg,.png,.pdf,gif"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                    <template #tip>
                        <div class="el-upload__tip">
                            {{ $t('uploadLimitation') }}
                        </div>
                    </template>
                </el-upload>
                <el-dialog v-model="formData.introductionPhoto.dialogVisible">
                    <img w-full :src="formData.introductionPhoto.dialogImageUrl" alt="Preview Image">
                </el-dialog>
            </el-form-item>
            <el-row>
                <el-col :span="18">
                    <el-form-item
                        :label="$t('enterpriseManage.enterpriseIntroduction') + $t('colon')"
                        prop="introduction" class="margin-lt-rt"
                    >
                        <el-input
                            v-model="formData.introduction" type="textarea" maxlength="500" show-word-limit
                            :placeholder="$t('enterpriseManage.enterpriseIntroductionPlace')"
                        />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="18">
                    <div class="operate margin-lt-rt">
                        <el-button @click="resetForm">
                            {{ $t('cancel') }}
                        </el-button>
                        <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">
                            {{ $t('submit[0]') }}
                        </el-button>
                    </div>
                </el-col>
            </el-row>
        </el-form>
    </div>
</template>

<script lang="ts" setup>
import {
    addEnterprise,
    getAllListByType,
    getEnconomyType,
    getProvinceList,
    getRegionList,
    loadBlocDetail,
} from '@/api/enterprise-manage'
import { Plus } from '@element-plus/icons-vue'
import {
    type CascaderOption,
    type CascaderProps,
    type ComponentSize,
    ElMessage,
    type FormInstance,
    type FormRules,
    genFileId,
    type UploadProps,
    type UploadRawFile,
} from 'element-plus'
import { flow } from 'lodash'
import * as asMoment from 'moment'
import { reactive, ref } from 'vue'
import type { Members, OrgType, RuleForm } from '@/api/enterprise-manage/index.interface'
// import { json } from 'stream/consumers'
// import { url } from 'inspector'
import { getAccessToken } from '@packages/utils'

getEnterpriseType('org_type')
sendGetAllListByType('economy_type')
sendGetProvinceList()
const { t } = useI18n()
const { default: moment } = asMoment as unknown as any

const router = useRouter()
const loading = ref(false)
const formSize = ref<ComponentSize>('default')
const ruleFormRef = ref<FormInstance>()
const formData = reactive<RuleForm | any>({
    blocName: '',
    usci: '',
    alias: '',
    economyType: {
        value: '',
        options: [],
    },
    orgType: {
        value: [],
        options: [],
    },
    region: {
        value: [],
        options: [],
    },
    address: '',
    members: [
        {
            name: '',
            inaugurationEndTime: '',
            inaugurationStartTime: '',
            position: t('system.organizationManage.enterpriseManage.supervisor'),
            tenure: '',
            button: 'add',
            disabled: true,
        },
        {
            name: '',
            inaugurationEndTime: '',
            inaugurationStartTime: '',
            position: t('system.organizationManage.enterpriseManage.executiveDirector'),
            tenure: '',
            disabled: true,
        },
        {
            name: '',
            inaugurationEndTime: '',
            inaugurationStartTime: '',
            position: t('system.organizationManage.enterpriseManage.legalPerson'),
            tenure: '',
            disabled: true,
        },
    ],
    businessScope: '',
    operatingPeriod: [],
    telephone: '',
    fax: '',
    website: '',
    introduction: '',
    introductionPhoto: {
        fileList: [],
        values: [],
        dialogImageUrl: '',
        dialogVisible: false,
    },
    logo: {
        fileList: [],
        values: [],
        dialogImageUrl: '',
        dialogVisible: false,
    },
})
const OrgProps = ref<CascaderProps>({
    value: 'dictValue',
    label: 'dictLabel',
    children: 'childs',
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
            .then((res: { data: any[] }) => {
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
const rules = reactive<FormRules<RuleForm>>({
    'blocName': [{ required: true, message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
    'alias': [{ required: true, message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
    'usci': [{ required: true, message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
    'economyType.value': [
        { required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' },
    ],
    'orgType.value': [{ required: true, message: t('enterpriseManage.selPlace'), trigger: 'change' }],
    'region.value': [
        {
            required: true,
            message: t('enterpriseManage.selPlace'),
            trigger: 'change',
        },
    ],
    'address': [
        {
            message: t('enterpriseManage.inputPlace'),
            trigger: 'blur',
        },
    ],
    'businessScope': [{ message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
    'operatingPeriod': [],
    'telephone': [
        {
            validator: (_, value: string, callback: (...args: any) => void) => {
                const newValue = value.split(';')
                const checkStatus = newValue.every(element => /^(?:\d+?.-\d+|\d+)$/.test(element))

                if (!value || checkStatus) {
                    callback()
                    return
                }

                callback(t('enterpriseManage.correctPhoneNumber'))
            },
        },
    ],
    'fax': [{ message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
    'website': [{ message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
    'introduction': [{ message: t('enterpriseManage.inputPlace'), trigger: 'blur' }],
})
const shotnap = computed(() => router.currentRoute.value.query)

const logoUpload = ref()
const IPUpload = ref()

onMounted(() => {
    if (shotnap.value.type === 'look') {
        getBlocDetail()
    }
})

async function getBlocDetail() {
    const callback = (data: string) => {
        if (!data) return []
        return JSON.parse(data).map((item: any) => {
            const data = getAccessToken()
            return {
                name: '',
                url: `${data.domainName}/${item}`,
            }
        })
    }
    const { data } = await loadBlocDetail({ pk: shotnap.value.pk as string })
    const { countryCode, provinceCode, cityCode, regionCode } = data
    formData.blocName = data.blocName
    formData.usci = data.usci
    formData.alias = data.alias
    formData.address = data.address
    formData.members = data.members.map((item: { inaugurationEndTime: any, inaugurationStartTime: any }) => ({
        ...item,
        tenure: [item.inaugurationEndTime, item.inaugurationStartTime],
    }))
    formData.economyType.value = data.economyType
    formData.orgType.value = data.orgType
    formData.businessScope = data.businessScope
    formData.operatingPeriod = data.operatingPeriod.split('~')
    formData.region.value = [countryCode, provinceCode, cityCode, regionCode]
    formData.telephone = data.telephone
    formData.fax = data.fax
    formData.website = data.website
    formData.introduction = data.introduction

    formData.introductionPhoto.fileList = callback(data.introductionPhoto)
    formData.logo.fileList = callback(data.logo)
}

function handleData(data: RuleForm) {
    const {
        address,
        alias,
        blocName,
        businessScope,
        economyType,
        fax,
        introduction,
        introductionPhoto,
        logo,
        members,
        operatingPeriod: [start = '', end = ''],
        orgType: {
            // eslint-disable-next-line no-empty-pattern
            value: [],
        },
        region,
        telephone,
        usci,
        website,
    } = data as any
    const [countryCode, provinceCode, cityCode, regionCode] = region.value
    const formatDate = (time: string) => moment(time).format('YYYY-MM-DD')
    const orgTypeValue = (data.orgType as OrgType).value
    const orgTypeLastIndex = orgTypeValue?.length - 1

    return {
        address,
        alias,
        blocName,
        businessScope,
        fax,
        introduction,
        economyType: economyType.value[0],
        members: members.map((item: { tenure?: any, name?: any, position?: any }) => {
            const { name, position } = item
            const [inaugurationStartTime, inaugurationEndTime] = item.tenure
            return {
                name,
                position,
                inaugurationStartTime: formatDate(inaugurationStartTime),
                inaugurationEndTime: formatDate(inaugurationEndTime),
            }
        }),
        operatingPeriod: `${formatDate(start)}~${formatDate(end)}`,
        orgType: orgTypeValue[orgTypeLastIndex],
        provinceCode,
        cityCode,
        regionCode,
        countryCode,
        introductionPhoto: JSON.stringify(introductionPhoto.values),
        logo: JSON.stringify(logo.values),
        telephone,
        usci,
        website,
    }
}
async function submitForm(formEl: FormInstance | undefined) {
    if (!formEl) return
    loading.value = true
    await formEl.validate((valid) => {
        if (valid) {
            const conbine = flow([handleData, addEnterprise])(formData)
            conbine
                .then((res: any) => {
                    if (res) {
                        router.push('/org-management/enterprise-manage')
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

function inputLength(value: string, field: string | number, maxLength = 35) {
  // 使用正则表达式：只允许数字和分号
  const regex = /^[0-9;]*$/

  // 在输入法输入过程中，处理拼音与中文字符
  const validValue = value.split('').filter(char => regex.test(char)).join('')

  // 如果输入不符合正则，恢复到有效的值
  if (value !== validValue) {
    formData[field] = validValue
    return
  }

  // 限制输入的长度
  if (validValue.length > maxLength) {
    formData[field] = validValue.slice(0, maxLength)
  } else {
    formData[field] = validValue
  }
}

const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
    console.log(uploadFile, uploadFiles)
}

const handleLogoPictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
    formData.logo.dialogImageUrl = uploadFile.url!
    formData.logo.dialogVisible = true
}
const handleIPictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
    formData.introductionPhoto.dialogImageUrl = uploadFile.url!
    formData.introductionPhoto.dialogVisible = true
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
const delMember = (members: Members[], index: number) => members.splice(index, 1)
// const uploadCheckFormat = (file: UploadRawFile, callback: (arg0: { fileType: boolean; size: boolean }) => any) => {
//     const fileType = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif']
//     const size = file.size / 1024 / 1024 < 10 // 小于 10MB

//     return callback({
//         fileType: !fileType.includes(file.type),
//         size
//     })

// }
function beforeUpload(file: UploadRawFile) {
    const isValid = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'].includes(file.type)
    const isValidSize = file.size / 1024 / 1024 < 10 // 小于 10MB

    if (!isValid) {
        ElMessage({
            message: t('uploadTips'),
            type: 'warning',
        })
        return false
    } else if (!isValidSize) {
        ElMessage(t('uploadFileTooLarge'))
        return false
    }
    return isValid
}

function introductionPhotoBeforeUpload(file: UploadRawFile) {
    if (formData.introductionPhoto.fileList.length >= 5) {
        ElMessage({
            message: '最多上传5张.',
            type: 'warning',
        })
        return false
    }

    return beforeUpload(file)
}

function uploadLogoSuccess(response: any) {
    if (!response.data) return

    const {
        data: {
            taskRecord: { fileIdentifier },
        },
    } = response
    formData.logo.values.push(fileIdentifier)
}

const handleLogoExceed: UploadProps['onExceed'] = (files) => {
    const file = files[0] as UploadRawFile

    logoUpload.value!.clearFiles()
    file.uid = genFileId()
    logoUpload.value!.handleStart(file)
    logoUpload.value!.submit()
}

const handleIPExceed: UploadProps['onExceed'] = (files) => {
    const file = files[0] as UploadRawFile

    IPUpload.value!.clearFiles()
    file.uid = genFileId()
    IPUpload.value!.handleStart(file)
    IPUpload.value!.submit()
}

function uploadIPSuccess(response: any) {
    if (!response.data) return

    const {
        data: {
            taskRecord: { fileIdentifier },
        },
    } = response
    formData.introductionPhoto.values.push(fileIdentifier)
}

// 获取经济类别
async function sendGetAllListByType(type: 'economy_type') {
    const { data } = await getEnconomyType({ type })
    formData.economyType.options = data.map((item: { dictValue: any, dictLabel: any }) => ({
        value: item.dictValue,
        label: item.dictLabel,
    }))
}

// 获取企业类别
async function getEnterpriseType(type: 'org_type') {
    const { data } = await getAllListByType({ type })
    formData.orgType.options = data
}
async function sendGetProvinceList() {
    const { data } = await getProvinceList('country')
    formData.region.options = data
}
</script>

<style lang="scss" scoped>
.margin-lt-rt {
    padding: 0 25px;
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
