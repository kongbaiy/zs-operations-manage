import type {
    IKeyword,
    IPage,
} from '../common.interface'

export interface AuditListType extends IPage, IKeyword {
    createdTimes: string
}

export interface SubmitReview {
    pk: string | number
    status: string | number
    reviewedOpinion?: string
}