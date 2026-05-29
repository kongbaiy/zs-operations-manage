import { api } from '@packages/utils'

import type { FindOrderByPk } from '../organization-manage/index.interface'
import type { AllListByType, EMListQuery, OrgLevelByType } from './index.interface'

/**
 * 资费管理-资费列表
 */
export function getEMList(params: EMListQuery) {
  return api.post('/cloud/organ/1.0/enterpriseBloc/findBlocPage', params)
}
// 获取企业类型
export function getAllListByType(params: AllListByType) {
  return api.get('/system/manage/1.0/dictsys/allListByType', { params })
}
// 获取上级组织
export function getAllOrgUpListByType(params: AllListByType) {
  return api.get('/system/manage/1.0/dictnhc/allListByType', { params })
}
// 获取企业经济类型类别
export function getEnconomyType(params: AllListByType) {
  return api.get('/system/manage/1.0/dictdata/allListByType', { params })
}
// 获取机构等级
export function getOrgLevelByParentCode(params: OrgLevelByType) {
  return api.get('/system/manage/1.0/dictdata/listByParentCode', { params })
}
// 获取省
export function getProvinceList(provincial: string = 'provincial') {
  return api.get(`/system/manage/1.0/dictdata/listByType?type=${provincial}`)
}
// 获取地区
export function getRegionList(parentCode: string = '') {
  return api.get(`/system/manage/1.0/dictdata/listByParentCode?parentCode=${parentCode}`)
}
// 增加企业
export function addEnterprise(params: any) {
  return api.post(`/cloud/organ/1.0/enterpriseBloc/add`, params)
}

export const loadBlocDetail = (params: FindOrderByPk) => api.get(`/cloud/organ/1.0/enterpriseBloc/loadBlocDetail`, { params })
export const BlocUpdate = (params: FindOrderByPk) => api.post(`/cloud/organ/1.0/enterpriseBloc/update`, params)

export const deleteEnterprise = (pk: string) => api.get(`/cloud/organ/1.0/enterpriseBloc/delete?pk=${pk}`)
