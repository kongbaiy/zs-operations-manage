<template>
    <div class="agreement-container">
        <div ref="agreementContent">
            <h2 style="font-size: 18px;font-weight: 600;">
                远程医疗服务合作协议
            </h2>
            <div class="form-section">
                <el-row>
                    <el-col :span="12" class="flex! items-center">
                        <h3>甲方（接受远程医疗服务方）：</h3>
                    </el-col>
                    <el-col :span="12" class="flex! items-center">
                        <h3>乙方（提供远程医疗服务方）：</h3>
                    </el-col>
                </el-row>
                <el-row style="margin-top: 14px;">
                    <el-col :span="12" class="flex!">
                        <span style="width: 50px;">名称：</span>
                        <span style="width: calc(100% - 50px);">{{ agreementContentInfo.receiverOrgName || "" }}</span>
                    </el-col>
                    <el-col :span="12" class="flex!">
                        <span style="width: 50px;">名称：</span>
                        <span style="width: calc(100% - 50px);">{{ agreementContentInfo.providerOrgName || "" }}</span>
                    </el-col>
                </el-row>
                <el-row style="margin-top: 14px;">
                    <el-col :span="12" class="flex!">
                        <span style="width: 50px;">地址：</span>
                        <span style="width: calc(100% - 50px);">{{ agreementContentInfo.receiverOrgAddress || ""
                        }}</span>
                    </el-col>
                    <el-col :span="12" class="flex!">
                        <span style="width: 50px;">地址：</span>
                        <span style="width: calc(100% - 50px);">{{ agreementContentInfo.providerOrgAddress || ""
                        }}</span>
                    </el-col>
                </el-row>
                <el-row style="margin-top: 14px;">
                    <el-col :span="12" class="flex!">
                        <span>法定代表人：</span>
                    </el-col>
                    <el-col :span="12" class="flex!">
                        <span>法定代表人：</span>
                    </el-col>
                </el-row>
            </div>

            <div class="agreement-content">
                <h3>鉴于甲乙双方希望在平等互利的基础上就远程医疗服务事宜达成合作，经友好协商一致，特订立本协议如下：.</h3>

                <h4>一、合作内容</h4>
                <p>1.甲方同意利用其医疗资源和技术优势，通过左松远程协作平台为乙方及其患者提供远程医疗服务。</p>
                <p>2.远程医疗服务包括但不限于远程会诊、远程诊断、远程影像解读、远程门诊、远程检验质控、远程医学培训等远程医疗服务及卫生行政部门规定的其他项目。</p>
                <p>3.双方应共同制定服务流程及标准操作规程，确保服务质量与安全。</p>

                <h4>二、双方权利和义务</h4>
                <p><strong>1.甲方的权利和义务</strong></p>
                <p>• 提供高质量的远程医疗服务，并对所提供的服务承担责任。</p>
                <p>• 对乙方提出的远程医疗需求及时响应，并按约定时间完成服务。</p>
                <p>• 定期向乙方通报最新医疗技术和服务动态。</p>

                <p><strong>2.乙方的权利和义务</strong></p>
                <p>• 按照规定准备并提交患者的相关资料，保证资料的真实性和完整性。</p>
                <p>• 协助甲方进行远程医疗服务的技术支持和沟通协调工作。</p>
                <p>• 支付相应的服务费用。</p>

                <h4>三、保密条款</h4>
                <p>双方应对在合作过程中知悉的对方商业秘密和技术秘密严格保密，未经对方书面同意，不得向第三方披露或使用。</p>

                <h4>四、费用结算</h4>
                <p>双方应根据实际情况商定具体的收费标准和服务费用支付方式，并以附件形式作为本协议的一部分。</p>

                <h4>五、协议期限与解除</h4>
                <p>1.本协议自双方签字盖章之日起生效，有效期为1年。</p>
                <p>2.若一方欲提前终止本协议，需提前1个月书面通知另一方。</p>
                <p>3.如遇不可抗力导致无法履行本协议时，受影响的一方应及时通知另一方，并可中止履行直至障碍消除。</p>

                <h4>六、争议解决</h4>
                <p>因执行本协议所发生的一切争议，双方应首先通过友好协商解决；协商不成时，任何一方均可向有管辖权的人民法院提起诉讼。</p>

                <h4>七、其他条款</h4>
                <p>本协议未尽事宜，双方可另行签订补充协议，补充协议与本协议具有同等法律效力。</p>

                <div class="signature-section">
                    <div class="signature-party">
                        <p>甲方（盖章）：</p>
                        <p>法定代表人或授权代表（签字）：</p>
                        <p>日期：</p>
                    </div>
                    <div class="signature-party">
                        <p>乙方（盖章）：</p>
                        <p>法定代表人或授权代表（签字）：</p>
                        <p>日期：</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="action-buttons">
            <el-button @click="onClose">
                取消
            </el-button>
            <el-button type="primary" @click="generatePDF">
                下载协议
            </el-button>
            <!-- <el-button type="primary" v-if="pageType === 'operate'" @click="submitAgreement">提交</el-button> -->
        </div>
    </div>
</template>

<script lang="ts" setup>
import { selectCooperationByPk } from '@/api/cooperation-manage/index'
import html2pdf from 'html2pdf.js'

const router = useRouter()
const route = useRoute()
const infoPk = ref() // 页面类型
const pageType = ref() // 页面类型

onMounted(() => {
    infoPk.value = route.query.pk
    pageType.value = route.query.type
    getDetailsInfo()
})

const agreementContent = ref(null)
const agreementContentInfo: any = ref({}) // 合同信息
// 根据pk查询合作关系申请详情
function getDetailsInfo() {
    selectCooperationByPk(infoPk.value).then((res: any) => {
        agreementContentInfo.value = res.data
    })
}

function generatePDF() {
    const element = agreementContent.value
    const opt = {
        margin: 10,
        filename: '远程医疗服务合作协议.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    }

    html2pdf().from(element).set(opt).save()
}

// 点击了取消
function onClose() {
    router.go(-1)
}

// const submitAgreement = () => {
//     if (infoPk.value) {
//         let body = {
//             pk: infoPk.value,
//             status: 1
//         }
//         updateStatus(body).then(() => {
//             router.push('/collaborative-manage/initiated')
//         })
//     }
// };
</script>

<style scoped lang="scss">
.agreement-container {
    max-width: 900px;
    padding: 20px;
    margin: 0 auto;
    font-family: "Microsoft YaHei", sans-serif;
}

h2 {
    margin-bottom: 30px;
    color: #333;
    text-align: center;
}

.head-info-box {
    display: flex;
    align-items: center;
    width: 800px;

    .head-name {
        display: flex;
        max-width: 300px;
        margin: 10px 0;
    }
}

.form-section {
    display: flex;
    flex-direction: column;
    margin-bottom: 40px;
}

.party-section {
    width: 48%;
}

.agreement-content {
    margin-bottom: 30px;
    line-height: 1.8;
}

.agreement-content h4 {
    margin-top: 20px;
    color: #333;
}

.signature-section {
    display: flex;
    justify-content: space-between;
    margin-top: 50px;
}

.signature-party {
    width: 45%;
}

.action-buttons {
    display: flex;
    gap: 20px;
    justify-content: center;
    margin-top: 30px;
}

.el-form-item {
    margin-bottom: 15px;
}
</style>
