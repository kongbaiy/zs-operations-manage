<template>
    <div class="add-enterprise">
        <el-row>
            <el-col :span="24" class="flex! items-center">
                <span class="info-title">
                    {{ $t('system.organizationManage.institutionalReview.basicInfo') }}
                </span>
            </el-col>
        </el-row>
        <el-divider />
        <div class="row-content">
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.institutionalReview.organizationType')
                            + $t('colon') }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.orgTypeLabel || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.institutionalReview.institutionName')
                            + $t('colon') }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.orgName || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.institutionalReview.unifiedCreditCode')
                            + $t('colon') }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.usci || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.institutionalReview.district') + $t('colon')
                        }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.provinceOrCity || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.personnelReview.applicant') + $t('colon')
                        }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.userName || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.personnelReview.applicantPhone')
                            + $t('colon') }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.userPhone || '暂无' }}</span>
                </el-col>
            </el-row>
        </div>
        <el-row style="margin-top: 30px;">
            <el-col :span="24" class="flex! items-center">
                <span class="info-title">
                    {{ $t('system.organizationManage.institutionalReview.authenticationInfo') }}
                </span>
            </el-col>
        </el-row>
        <el-divider />
        <el-form style="margin-left: 100px;" label-position="top" :disabled="true">
            <el-form-item :label="$t('system.organizationManage.institutionalReview.iDCardInfo') + $t('colon')">
                <el-upload
                    v-model:file-list="fileListID" action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" accept=".jpg,.png,.jpeg" multiple
                    :limit="2"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item>
                <span class="face-auth">实名认证</span>
                <el-tag type="success">
                    已通过
                </el-tag>
            </el-form-item>
            <el-form-item
                v-if="medicalPC.length"
                :label="$t('system.organizationManage.institutionalReview.medicalPC') + $t('colon')"
            >
                <el-upload
                    v-model:file-list="medicalPC" action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" accept=".jpg,.png,.jpeg" multiple
                    :limit="2"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item
                v-if="physicianQC.length"
                :label="$t('system.organizationManage.institutionalReview.physicianQC') + $t('colon')"
            >
                <el-upload
                    v-model:file-list="physicianQC" action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" accept=".jpg,.png,.jpeg" multiple
                    :limit="2"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item
                v-if="technicalQC.length"
                :label="$t('system.organizationManage.institutionalReview.professionalTechnicalQC') + $t('colon')"
            >
                <el-upload
                    v-model:file-list="technicalQC" action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" accept=".jpg,.png,.jpeg" multiple
                    :limit="2"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
        </el-form>

        <template
            v-if="(authenticationInfo.status === 0 && PageType === '2') || (authenticationInfo.status !== 0 && PageType === '1')"
        >
            <el-row>
                <el-col :span="24" class="flex! items-center">
                    <span class="info-title">
                        {{ $t('system.organizationManage.institutionalReview.reviewInfo') }}
                    </span>
                </el-col>
            </el-row>
            <el-divider />
            <el-form
                ref="toExamineFormRef" label-position="left" :rules="reviewRules" :model="reviewForm"
                label-width="120px" class="review-form"
            >
                <el-form-item
                    prop="didItPass"
                    :label="$t('system.organizationManage.institutionalReview.didItPass') + $t('colon')"
                >
                    <el-radio-group v-model="reviewForm.didItPass" :disabled="PageType === '1'">
                        <el-radio :value="2">
                            通过
                        </el-radio>
                        <el-radio :value="1">
                            拒绝
                        </el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item
                    v-if="reviewForm.didItPass === 1" prop="nCR"
                    :label="$t('system.organizationManage.institutionalReview.nCR') + $t('colon')"
                >
                    <el-checkbox-group v-model="reviewForm.nCR" :disabled="PageType === '1'">
                        <el-checkbox
                            :label="$t('system.organizationManage.institutionalReview.iDCardInfo')"
                            :value="1"
                        />
                        <el-checkbox
                            :label="$t('system.organizationManage.personnelReview.qualificationCertificate')"
                            :value="2"
                        />
                        <!-- <el-checkbox :label="$t('system.organizationManage.institutionalReview.medicalPC')" value="2" />
                    <el-checkbox :label="$t('system.organizationManage.institutionalReview.physicianQC')" value="3" />
                    <el-checkbox :label="$t('system.organizationManage.institutionalReview.professionalTechnicalQC')"
                        value="4" /> -->
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item
                    :prop="reviewForm.didItPass === 1 ? 'reviewComments' : 'reviewCommentsN'"
                    :label="$t('system.organizationManage.institutionalReview.reviewComments') + $t('colon')"
                >
                    <el-input
                        v-model="reviewForm.reviewComments" :disabled="PageType === '1'" style="width: 340px;"
                        maxlength="100" show-word-limit type="textarea"
                    />
                </el-form-item>
            </el-form>
        </template>
        <el-row>
            <div class="footer-btn">
                <el-button style="margin-right: 20px;" @click="onClose">
                    返回
                </el-button>
                <el-button v-if="PageType === '2'" type="primary" @click="onSubmitEdit">
                    提交
                </el-button>
            </div>
        </el-row>

        <el-dialog v-model="dialogVisible" style="width: 640px;">
            <img w-full :src="dialogImageUrl" alt="图片" style="width: 608px;">
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
import { findApplyDetail, reviewedApply } from '@/api/personnel-review/index'
import { Plus } from '@element-plus/icons-vue'
import { onMounted, reactive, ref } from 'vue'
import type { FormRules, UploadProps } from 'element-plus'

const router = useRouter()
const route = useRoute()
// const { t } = useI18n()

const PageType = ref() // 页面类型
const infoPk = ref() // 页面类型

onMounted(() => {
    PageType.value = route.query.state
    infoPk.value = route.query.id
    getAuthenticationInfo()
})

const reviewForm = reactive({
    didItPass: null, // 审核状态 (1-未通过，2-通过）
    nCR: [], // 不符合项
    reviewComments: '', // 审核意见
})

const fileListID = ref<any[]>([]) // 二代身份证信息
const medicalPC = ref<any[]>([]) // 医师执业证
const physicianQC = ref<any[]>([]) // 医师资格证
const technicalQC = ref<any[]>([]) // 专业技术资格证
const authenticationInfo = ref<any>({}) // 认证信息
function getAuthenticationInfo() {
    findApplyDetail(infoPk.value).then((res: any) => {
        if (Array.isArray(res.data.idCardPhoto)) {
            res.data.idCardPhoto.forEach((item: any, index: number) => {
                fileListID.value.push({
                    url: item,
                    id: index,
                })
            })
        }
        if (Array.isArray(res.data.certificatePhoto)) {
            medicalPC.value = [{
                url: res.data.certificatePhoto[0] || '',
                id: 1,
            }]
            physicianQC.value = [{
                url: res.data.certificatePhoto[1] || '',
                id: 1,
            }]
            technicalQC.value = [{
                url: res.data.certificatePhoto[2] || '',
                id: 1,
            }]
        }
        authenticationInfo.value = res.data
        if (res.data.reviewNcr) {
            const nCRArr = res.data.reviewNcr.split(',')
            reviewForm.nCR = nCRArr.map(Number)
        }
        reviewForm.reviewComments = res.data.reviewComment
        reviewForm.didItPass = res.data.status
    })
}

const toExamineFormRef = ref()
const reviewRules = reactive<FormRules<any>>({
    reviewComments: [
        { required: true, message: '请输入审核意见', trigger: 'blur' },
    ],
    reviewCommentsN: [
        { required: false, message: '请输入审核意见', trigger: 'blur' },
    ],
    didItPass: [
        { required: true, message: '请选择审核状态', trigger: 'change' },
    ],
    nCR: [
        { type: 'array', required: true, message: '请选择不符合项', trigger: 'change' },
    ],
})

// 图片预览
const dialogImageUrl = ref()
const dialogVisible = ref(false)
const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
    dialogImageUrl.value = uploadFile.url!
    dialogVisible.value = true
}

function onClose() {
    router.go(-1)
}

// 提交审核
interface Body {
    pk: number
    reviewComment?: string
    status: number
    reviewNcr?: any
}
function onSubmitEdit() {
    toExamineFormRef.value?.validate((valid: boolean) => {
        if (valid) {
            const body: Body = {
                pk: Number(infoPk.value),
                reviewComment: reviewForm.reviewComments,
                status: reviewForm.didItPass as unknown as number,
                reviewNcr: reviewForm.nCR,
            }
            body.reviewNcr = body.reviewNcr.join(',')
            reviewedApply(body).then((res: any) => {
                if (res.code === 200) {
                    ElMessage.success('操作成功')
                    router.go(-1)
                }
            })
        }
    })
}
</script>

<style lang="scss" scoped>
::v-deep(.el-form) {
    .el-row {
        @apply w-full gap-4;
    }
}

.info-title {
    font-weight: 600;
}

.row-content {
    box-sizing: border-box;
    padding-left: 20px;
}

.col-show {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

    .item-title {
        width: 160px;
        font-size: var(--el-form-label-font-size);
        color: var(--el-text-color-regular);
        text-align: end;
    }

    .item-content {
        font-size: inherit;
        color: var(--el-disabled-text-color);
    }
}

/* stylelint-disable-next-line selector-class-pattern */
:deep(.el-upload--picture-card) {
    width: 208px;
    height: 120px;
    color: red;
    background-color: rgba(0, 111, 242, 0.05);
}

:deep(.el-upload-list__item) {
    width: 208px;
    height: 120px;
}

.face-auth {
    margin-right: 10px;
    font-size: var(--el-form-label-font-size);
    color: var(--el-text-color-regular);
}

.review-form {
    margin-left: 80px;

    :deep(.el-form-item__label) {
        display: flex;
        justify-content: flex-end;
        font-size: 16px;
        color: #606266;
    }
}

.footer-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: 40px;
}
</style>
