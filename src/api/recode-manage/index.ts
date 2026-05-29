import { api } from '@packages/utils'

// 获取表格数据
export const getRecordData = (params?: number) => api.post('/sso/manage/1.0/sysLogininfor/pageList', params)
export const getLogsData = (params?: number) => api.post('/sso/manage/1.0/cldSysOperLog/pageList', params)
export const getEnum = () => api.get('/sso/manage/1.0/cldSysOperLog')
