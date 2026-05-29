import type { IKeyword, IPage } from '../common.interface'

export interface IPostageListSectoral extends IPage, IKeyword {
  name?: string
  status?: string
}

export interface ISectoralTableTree extends IPage {
  sessionId: string
  status: boolean
}

export interface IUserTableParams {
  careerCode: string
  departmentCode: string
  industryVal: string
  keyWord: string
  limit: number
  page: number
  postVal: string
  status: string
}