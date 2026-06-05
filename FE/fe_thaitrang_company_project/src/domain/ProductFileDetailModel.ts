export interface ProductFileDetailResponse {
    id: string
    viewUrl: string
    viewDownloadUrl: string
    compressLevel: CompressLevel
    createdDate: string
    lastModifiedDate: string
}

export enum CompressLevel {
    SOFT = 'SOFT',
    MEDIUM = 'MEDIUM',
    HARD = 'HARD',
}