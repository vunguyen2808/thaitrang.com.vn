import {StatusEnum} from "@app/domain/Enum";
import {ProductFileDetailResponse} from "@app/domain/ProductFileDetailModel";

export interface FileMetaCreateForm {
    fileName: string
    contentType: string
    contentBase64: string
}

export interface FileMetaInfo {
    id: string
    fileName: string
    accessKey: string
    contentType: string
    createdDate: string
    fileSize: number
    viewUrl: string
    downloadUrl: string
}

export interface ProductFileResponse {
    id: string
    fileName: string
    type: ProductFileType
    status: StatusEnum
    fileDetails: ProductFileDetailResponse[]
    createdDate: string
    lastModifiedDate: string
}

export enum ProductFileType {
    MAIN = 'MAIN',
    SUB = 'SUB',
    PHOTO = 'PHOTO',
}