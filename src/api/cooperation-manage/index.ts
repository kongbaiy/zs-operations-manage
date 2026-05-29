import { api } from '@packages/utils'

// 查询合作关系状态码表
export const selectCooperationStatus = () => api.get(`/organization/organ/1.0/cooperationAgreements/selectCooperationEnum?type=status`)

// 合作关系-列表
export const getPostageList = (params: any) => api.post('/organization/organ/1.0/cooperationAgreements/pageList', params)

// 获取已认证的服务机构
export const serviceOrgList = () => api.get('/organization/organ/1.0/orgBlocApply/selectFinshApplyOrg')

// 根据pk查询合作关系申请详情
export const selectCooperationByPk = (pk: number | string) => api.get(`/organization/organ/1.0/cooperationAgreements/selectCooperationByPk?pk=${pk}`)

// 查询服务列表
export const selectCooperationService = () => api.get(`/organization/organ/1.0/cooperationAgreements/selectCooperationEnum?type=service`)

// 发起合作关系申请
export const addApply = (params: any) => api.post(`/organization/organ/1.0/cooperationAgreements/add`, params)

// 编辑合作关系申请记录
export const updateRecordedInfo = (params: any) => api.post('/organization/organ/1.0/cooperationAgreements/update', params)

// 修改状态（提交、撤回等）
export const updateStatus = (params: any) => api.get(`/organization/organ/1.0/cooperationAgreements/updateStatus?pk=${params.pk}&status=${params.status}`)

// 审核合作关系申请
export const reviewedCooperation = (params: any) => api.post('/organization//organ/1.0/cooperationAgreements/reviewedCooperation', params)

// 获取图片前缀信息
export const imagePrefix = () => api.get(`/system/file/1.0/upload/domainName`)

// 获取机构信息
export const organizationInfo = () => api.get('/organization/organ/1.0/myOrgOrBloc/selectMyOrgOrBloc')
