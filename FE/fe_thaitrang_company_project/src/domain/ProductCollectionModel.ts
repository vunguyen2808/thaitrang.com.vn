import {StatusEnum} from "@app/domain/Enum";
import {FileMetaCreateForm, FileMetaInfo} from "@app/domain/ProductFileModel";

export class ProductCollectionRequest {
    id?: string
    nameVI: string
    nameEN: string
    status: StatusEnum
    file?: FileMetaCreateForm | null

    constructor(request?: ProductCollectionRequest) {
        this.nameVI = request?.nameVI || ''
        this.nameEN = request?.nameEN || ''
        this.status = request?.status || StatusEnum.ACTIVE
        this.file = request?.file || null
    }
}

export interface ProductCollectionResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    nameVI: string
    nameEN: string
    status: StatusEnum
    file: FileMetaInfo
}
