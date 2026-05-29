import { api } from '@packages/utils'

// 机构审核列表
export const pageList = (params: any) => api.post('/cloud/organ/1.0/organizationApply/pageList', params)

// 根据pk查询申请详情
export const findApplyDetail = (pk: any) => api.get(`/cloud/organ/1.0/organizationApply/findApplyDetail?pk=${pk}`)

// 机构资质审核
export const reviewedApply = (params: any) => api.post(`/cloud/organ/1.0/organizationApply/reviewedApply`, params)

// 获取图片前缀信息
export const imagePrefix = () => api.get(`/system/file/1.0/upload/domainName`)
