<template>
    <div class="add-enterprise">
        <!-- 选择服务方 -->
        <el-row>
            <el-col :span="24" class="flex! items-center">
                <span class="info-title">
                    {{ (PageType === 'look' || PageType
                        === 'toExamine') ? $t('system.cooperativeManage.collaborationInfo') : $t('system.cooperativeManage.chooseAServiceProvider')
                    }}
                </span>
            </el-col>
        </el-row>
        <el-form
            ref="serviceFormRef" :model="serviceProviderInfo"
            :rules="serviceRules" :disabled="PageType === 'look' || PageType === 'toExamine'" status-icon
        >
            <el-form-item
                :label="$t(`system.cooperativeManage.${(PageType === 'look' || PageType === 'toExamine') ? 'institutionName' : 'selectInstitution'}`) + $t('colon')"
                prop="receiverOrgName"
            >
                <el-select
                    v-model="serviceProviderInfo.receiverOrgName" style="width: 230px;" placeholder="请选择服务方机构"
                    clearable filterable @change="serviceOrgChange"
                >
                    <el-option
                        v-for="item in serviceProviderOrgList" :key="item.orgCode" :label="item.orgName"
                        :value="item.orgCode"
                    />
                </el-select>
            </el-form-item>
            <el-form-item :label="$t('system.cooperativeManage.address') + $t('colon')">
                <span>{{ serviceProviderInfo.serviceAddress || '' }}</span>
            </el-form-item>
            <el-form-item :label="$t('system.cooperativeManage.serviceItems') + $t('colon')" prop="serviceProject">
                <el-checkbox-group v-model="serviceProviderInfo.serviceProject">
                    <el-checkbox
                        v-for="item in serviceProjectList" :key="item.code" :value="item.code"
                        :name="item.label"
                    >
                        {{ item.label }}
                    </el-checkbox>
                </el-checkbox-group>
            </el-form-item>
            <el-form-item :label="$t('system.cooperativeManage.serviceDuration') + $t('colon')" required>
                <el-form-item prop="serviceTimeStart">
                    <el-date-picker
                        v-model="serviceProviderInfo.serviceTimeStart" :disabled-date="disabledDate"
                        type="datetime" placeholder="请选择服务开始时间"
                    />
                </el-form-item>
                <span style="margin: 0 16px 20px;">到</span>
                <el-form-item prop="serviceTimeEnd">
                    <el-date-picker
                        v-model="serviceProviderInfo.serviceTimeEnd" :disabled-date="disabledDate"
                        type="datetime" placeholder="请选择服务结束时间"
                    />
                </el-form-item>
            </el-form-item>
        </el-form>
        <!-- 申请服务方信息 -->
        <el-row>
            <el-col :span="24" class="flex! items-center">
                <span class="info-title">
                    {{ $t('system.cooperativeManage.applyServiceInfo') }}
                </span>
            </el-col>
        </el-row>
        <el-form :model="applicantInfo" status-icon>
            <el-form-item :label="$t('system.cooperativeManage.institutionName') + $t('colon')">
                <span>{{ applicantInfo.orgName || '' }}</span>
            </el-form-item>
            <el-form-item :label="$t('system.cooperativeManage.address') + $t('colon')">
                <span>{{ applicantInfo.address || '' }}</span>
            </el-form-item>
            <el-form-item
                v-if="PageType === 'look'"

                :label="$t('system.cooperativeManage.relatedAgreements') + $t('colon')"
            >
                <span style="color: #409eef;cursor: pointer;" @click="generateProtocol">查看协议模板</span>
            </el-form-item>
        </el-form>
        <!-- 合作方审批 -->
        <template v-if="PageType === 'look' && detailsInfo && detailsInfo.approvalsEntity">
            <el-row>
                <el-col :span="24" class="flex! items-center">
                    <span class="info-title">
                        {{ $t('system.cooperativeManage.partnerApproval') }}
                    </span>
                </el-col>
            </el-row>
            <el-form :model="detailsInfo" :disabled="true" status-icon>
                <el-form-item :label="$t('system.cooperativeManage.approvalResult') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.approvalResultPartner === 1 ? '通过' : '拒绝' }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approvalNotes') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.commentPartner || '' }}</span>
                </el-form-item>
                <el-form-item
                    v-if="detailsInfo.approvalsEntity.approvalResultPartner === 1"
                    :label="$t('system.cooperativeManage.relatedAgreements') + $t('colon')"
                >
                    <el-upload
                        v-model:file-list="fileListAgreement"
                        action="/system/file/1.0/upload/uploadLocalPathFile" list-type="picture-card"
                        :before-upload="beforeUpload" :on-preview="handlePictureCardPreview" :on-remove="handleRemove"
                        :on-success="(res: any) => handleAvatarSuccess(res, 1)" accept=".jpg,.png,.jpeg" multiple
                    >
                        <el-icon>
                            <plus />
                        </el-icon>
                    </el-upload>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approver') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.approverPartner || '' }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approvalTime') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.approvalTimePartner || '' }}</span>
                </el-form-item>
            </el-form>
        </template>
        <!-- 监管方审批 -->
        <template
            v-if="PageType === 'look' && detailsInfo && detailsInfo.approvalsEntity && detailsInfo.approvalsEntity.approvalTimeRegulator"
        >
            <el-row>
                <el-col :span="24" class="flex! items-center">
                    <span class="info-title">
                        {{ $t('system.cooperativeManage.regulatoryApproval') }}
                    </span>
                </el-col>
            </el-row>
            <el-form status-icon>
                <el-form-item :label="$t('system.cooperativeManage.approvalResult') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.approvalResultRegulator === 1 ? '通过' : '拒绝' }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approvalNotes') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.commentRegulator || '' }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approver') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.approverRegulator || '' }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approvalTime') + $t('colon')">
                    <span>{{ detailsInfo.approvalsEntity.approvalTimeRegulator || '' }}</span>
                </el-form-item>
            </el-form>
        </template>
        <!-- 审批信息 -->
        <template v-if="PageType === 'toExamine'">
            <el-row>
                <el-col :span="24" class="flex! items-center">
                    <span class="info-title">
                        {{ $t('system.cooperativeManage.approvalInfo') }}
                    </span>
                </el-col>
            </el-row>
            <el-form
                ref="examineFormRef" :model="examineInfo" :rules="examineRules"
                :disabled="PageType !== 'toExamine'" status-icon
            >
                <el-form-item
                    :label="$t('system.cooperativeManage.approvalResult') + $t('colon')"
                    prop="approvalResult"
                >
                    <el-radio-group v-model="examineInfo.approvalResult">
                        <el-radio :value="5">
                            通过
                        </el-radio>
                        <el-radio :value="3">
                            拒绝
                        </el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item :label="$t('system.cooperativeManage.approvalNotes') + $t('colon')" prop="approvalNotes">
                    <el-input v-model="examineInfo.approvalNotes" style="width: 400px;" type="textarea" />
                </el-form-item>
                <el-form-item
                    :label="$t('system.cooperativeManage.relatedAgreements') + $t('colon')"
                    :prop="examineInfo.approvalResult === 5 ? 'relatedAgreements' : 'relatedAgreementsNo'"
                >
                    <el-upload
                        v-model:file-list="fileListAgreement"
                        action="/system/file/1.0/upload/uploadLocalPathFile" list-type="picture-card"
                        :before-upload="beforeUpload" :on-preview="handlePictureCardPreview" :on-remove="handleRemove"
                        :on-success="(res: any) => handleAvatarSuccess(res, 1)" accept=".jpg,.png,.jpeg" multiple
                    >
                        <el-icon>
                            <plus />
                        </el-icon>
                    </el-upload>
                </el-form-item>
            </el-form>
        </template>
        <el-row>
            <div class="footer-btn">
                <el-button style="margin-right: 20px;" @click="onClose">
                    返回
                </el-button>
            </div>
        </el-row>
        <el-dialog v-model="dialogVisible" style="width: 860px;">
            <img w-full :src="dialogImageUrl" alt="图片" style="width: 820px;">
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
import { imagePrefix, organizationInfo, selectCooperationByPk, selectCooperationService, serviceOrgList } from '@/api/cooperation-manage/index'
import { Plus } from '@element-plus/icons-vue'
import { onMounted, reactive, ref } from 'vue'
import type { FormInstance, FormRules, UploadProps } from 'element-plus'

const router = useRouter()
const route = useRoute()

const PageType = ref() // 页面类型
const infoPk = ref() // 页面类型

onMounted(() => {
    PageType.value = route.query.type
    infoPk.value = Number(route.query.pk)
    getServiceList()
    getServiceOrgList()
    if (PageType.value === 'add') {
        getOrganizationInfo()
    } else {
        getDetailsInfo()
    }
})

function disabledDate(time: any) {
    // 禁用今天之前的日期
    return time.getTime() < Date.now() - 8.64e7
}

// 服务方信息
const serviceProviderInfo: any = reactive({
    receiverOrgCode: '', // 接收服务机构code --- 我发起的就是我提供服务的
    receiverOrgName: '', // 服务方机构
    serviceAddress: '', // 服务方地址
    serviceLegalPerson: '', // 服务方法人
    serviceProject: [], // 服务项目
    serviceTimeStart: '', // 服务时长-开始
    serviceTimeEnd: '', // 服务时长-结束
})
// 申请方信息
const applicantInfo = ref<any>({
    applicantCode: '',
})

// 服务方机构列表
const serviceProviderOrgList: any = ref([])
// 获取服务方机构列表
function getServiceOrgList() {
    serviceOrgList().then((res: { data: any }) => {
        serviceProviderOrgList.value = res.data
    })
}
// 服务方机构选择
function serviceOrgChange(val: any) {
    serviceProviderOrgList.value.forEach((item: { orgCode: any, orgName: any, address: any }) => {
        if (item.orgCode === val) {
            serviceProviderInfo.receiverOrgCode = item.orgCode
            serviceProviderInfo.receiverOrgName = item.orgName
            serviceProviderInfo.serviceAddress = item.address
        }
    })
}
const serviceProjectList: any = ref([])
// 查询服务列表
function getServiceList() {
    selectCooperationService().then((res: { data: any }) => {
        serviceProjectList.value = res.data
    })
}

// 获取机构信息
async function getOrganizationInfo() {
    const { data } = await organizationInfo()
    const userInfo = JSON.parse(sessionStorage.getItem('__ACCESS_TOKEN_KEY__') || '{}').userInfo
    applicantInfo.value = { ...userInfo, ...data }
}

// 表单验证
const serviceFormRef = ref<FormInstance>()
const serviceRules = reactive<FormRules>({
    receiverOrgName: [
        {
            required: true,
            message: '请选择服务方机构',
            trigger: 'change',
        },
    ],
    serviceProject: [
        {
            type: 'array',
            required: true,
            message: '请选择服务项目',
            trigger: 'change',
        },
    ],
    serviceTimeStart: [
        {
            type: 'date',
            required: true,
            message: '请选择服务开始时间',
            trigger: 'change',
        },
    ],
    serviceTimeEnd: [
        {
            type: 'date',
            required: true,
            message: '请选择服务结束时间',
            trigger: 'change',
        },
    ],
})

// 审核表单
const examineInfo: any = reactive({
    approvalResult: 0, // 审批结果
    approvalNotes: '', // 审批备注
    relatedAgreements: [], // 相关协议
})
const examineFormRef = ref<FormInstance>()
const examineRules = reactive<FormRules>({
    approvalResult: [
        {
            required: true,
            message: '请选择审批结果',
            trigger: 'change',
        },
    ],
    approvalNotes: [
        { required: true, message: '请输入审批备注', trigger: 'blur' },
    ],
    relatedAgreements: [
        { required: true, message: '请上传相关协议图片', trigger: 'change' },
    ],
    relatedAgreementsNo: [
        { required: false },
    ],
})

// 上传的协议-回显
const fileListAgreement: any = ref([])
// 文件上传前校验
const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']
    const isJpgOrPng = allowedTypes.includes(rawFile.type)
    const isLt10M = rawFile.size / 1024 / 1024 < 10

    if (!isJpgOrPng) {
        ElMessage.error('上传图片只能是 JPEG/JPG/PNG 格式!')
        return false
    }
    if (!isLt10M) {
        ElMessage.error('上传图片大小不能超过 10MB!')
        return false
    }
    return true
}
// 图片上传成功
function handleAvatarSuccess(val: any, type: number) {
    console.log(type)
    examineInfo.relatedAgreements.push({ objectKey: `imagcenter/${val.data.taskRecord.objectKey}` })
}
// 图片预览
const dialogImageUrl = ref('')
const dialogVisible = ref(false)
const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
    dialogImageUrl.value = uploadFile.url!
    dialogVisible.value = true
}
// 删除图片
const handleRemove: UploadProps['onRemove'] = (uploadFile: any) => {
    let find = null
    if (uploadFile.isOriginal) find = examineInfo.relatedAgreements.findIndex((o: { objectKey: any }) => o.objectKey === uploadFile.objectKey)
    else find = examineInfo.relatedAgreements.findIndex((o: { objectKey: string }) => o.objectKey === `imagcenter/${uploadFile.response.data.taskRecord.objectKey}`)
    if (find !== -1) examineInfo.relatedAgreements.splice(find, 1)
}

// 根据pk查询合作关系申请详情
const detailsInfo = ref<any>() // 获取的详情信息
function getDetailsInfo() {
    selectCooperationByPk(infoPk.value).then((res: any) => {
        if (res.data.stampedAgreementUrls) {
            imagePrefix().then((resImg: { data: { domainName: any } }) => {
                const imgUrl = resImg.data.domainName
                const imgArr = JSON.parse(res.data.stampedAgreementUrls)
                imgArr.forEach((item: any, index: number) => {
                    fileListAgreement.value.push({
                        id: index,
                        isOriginal: true,
                        url: `${imgUrl}/${item}`,
                        objectKey: `${item}`,
                    })
                })
            })
        }
        detailsInfo.value = res.data
        serviceProviderInfo.receiverOrgCode = res.data.providerOrgCode
        serviceProviderInfo.receiverOrgName = res.data.providerOrgName
        serviceProviderInfo.serviceTimeStart = res.data.serviceStartTime
        serviceProviderInfo.serviceTimeEnd = res.data.serviceEndTime
        serviceProviderInfo.serviceAddress = res.data.providerOrgAddress
        serviceProviderInfo.serviceProject = JSON.parse(res.data.service)

        applicantInfo.value.address = res.data.receiverOrgAddress
        applicantInfo.value.applicantCode = res.data.receiverOrgCode
        applicantInfo.value.orgName = res.data.receiverOrgName
    })
}

// 点击了返回
function onClose() {
    router.go(-1)
}

// 查看协议模板
function generateProtocol() {
    router.push({
        path: '/org-management/agreement-info',
        query: {
            pk: infoPk.value,
        },
    })
}
</script>

<style lang="scss" scoped>
::v-deep(.el-form) {
    .el-row {
        @apply w-full gap-4;
    }
}

:deep(.el-form-item__label) {
    width: 140px;
}

:deep(.el-form-item) {
    margin-bottom: 20px;
}

.info-title {
    padding-bottom: 20px;
    font-weight: 600;
}

.footer-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: 40px;
}
</style>
