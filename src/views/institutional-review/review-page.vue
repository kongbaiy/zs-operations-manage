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
                    <span class="item-content">{{ authenticationInfo.areaAddress || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.institutionalReview.contacts') + $t('colon')
                        }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.applyUserName || '暂无' }}</span>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24" class="col-show">
                    <p class="item-title">
                        {{ $t('system.organizationManage.institutionalReview.contactNumber')
                            + $t('colon') }}
                    </p>
                    <span class="item-content">{{ authenticationInfo.applyPhone || '暂无' }}</span>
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
            <!-- 营业执照上传 -->
            <el-form-item :label="$t('system.organizationManage.institutionalReview.businessLicense') + $t('colon')">
                <el-upload
                    v-model:file-list="fileListOne" action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" accept=".jpg,.png,.jpeg" multiple
                    :limit="2"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item :label="$t('system.organizationManage.institutionalReview.permit') + $t('colon')">
                <el-upload
                    v-model:file-list="fileListTwo" action="/system/file/1.0/upload/uploadLocalPathFile"
                    list-type="picture-card" :on-preview="handlePictureCardPreview" accept=".jpg,.png,.jpeg" multiple
                    :limit="2"
                >
                    <el-icon>
                        <plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
        </el-form>
        <el-row>
            <el-col :span="24" class="flex! items-center">
                <span class="info-title">
                    {{ $t('system.organizationManage.institutionalReview.reviewInfo') }}
                </span>
            </el-col>
        </el-row>
        <el-divider />
        <el-row>
            <el-col :span="24" class="col-show">
                <p class="item-title">
                    {{ $t('system.organizationManage.institutionalReview.didItPass')
                        + $t('colon') }}
                </p>
                <el-radio-group v-model="didItPass" :disabled="PageType === '1'">
                    <el-radio :value="4" size="large">
                        通过
                    </el-radio>
                    <el-radio :value="3" size="large">
                        驳回
                    </el-radio>
                </el-radio-group>
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="24" class="col-show">
                <p class="item-title">
                    {{ $t('system.organizationManage.institutionalReview.reviewComments')
                        + $t('colon') }}
                </p>
                <el-input
                    v-model="reviewComments" :disabled="PageType === '1'" style="width: 340px;" maxlength="100" show-word-limit
                    type="textarea"
                />
            </el-col>
        </el-row>
        <el-row>
            <div class="footer-btn">
                <el-button style="margin-right: 20px;" @click="onClose">
                    取消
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
import { findApplyDetail, imagePrefix, reviewedApply } from '@/api/institutional-review/index'
import { Plus } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import type { UploadProps } from 'element-plus'

const router = useRouter()
const route = useRoute()
// const { t } = useI18n()

const PageType = ref() // 页面类型
const infoPk = ref() // 页面类型
const fileListOne = ref<any[]>([]) // 营业执照
const fileListTwo = ref<any[]>([]) // 许可证
const didItPass = ref() // 审核状态 (3-未通过，4-已认证）
const reviewComments = ref() // 审核意见

onMounted(() => {
    PageType.value = route.query.state
    infoPk.value = route.query.id
    getAuthenticationInfo()
})

const authenticationInfo = ref<any>({}) // 认证信息
function getAuthenticationInfo() {
    imagePrefix().then((res: any) => {
        const imgUrl = res.data.domainName
        findApplyDetail(infoPk.value).then((res: any) => {
            const imgArrB = JSON.parse(res.data?.businessLicense)
            const imgArrM = JSON.parse(res.data?.medicalLicense)
            imgArrB.forEach((item: any, index: number) => {
                fileListOne.value.push({
                    id: index,
                    isOriginal: true,
                    url: `${imgUrl}/${item}`,
                })
            })
            imgArrM.forEach((item: any, index: number) => {
                fileListTwo.value.push({
                    id: index,
                    isOriginal: true,
                    url: `${imgUrl}/${item}`,
                })
            })
            authenticationInfo.value = res.data
            reviewComments.value = res.data.reviewedOpinion
            didItPass.value = Number(res.data.status)
        })
    })
}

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

// 提交修改
function onSubmitEdit() {
    const body = {
        pk: infoPk.value,
        reviewedOpinion: reviewComments.value,
        status: didItPass.value,
    }
    reviewedApply(body).then(() => {
        router.go(-1)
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

:deep(.el-form-item__content) {
    margin-left: 80px;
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

.footer-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: 40px;
}
</style>
