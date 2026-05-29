import { api } from '@packages/utils'

import type {
    AuditListType,
    SubmitReview,
} from './index.interface'

// 人员审核列表
export const pageList = (params: AuditListType) => api.post('/cloud/organ/1.0/userAuthentication/pageList', params)

// 根据pk查询申请详情
export const findApplyDetail = (pk: string | number) => api.get(`/cloud/organ/1.0/userAuthentication/findUserAuthenticationDetail?pk=${pk}`)

// 人员审核
export const reviewedApply = (params: SubmitReview) => api.post(`/cloud/organ/1.0/userAuthentication/reviewedUserAuthentication`, params)

// 获取图片前缀信息
export const imagePrefix = () => api.get(`/system/file/1.0/upload/domainName`)
