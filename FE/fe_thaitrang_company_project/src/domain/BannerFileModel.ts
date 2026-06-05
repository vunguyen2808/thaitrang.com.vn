import {FileMetaCreateForm, FileMetaInfo} from "@app/domain/ProductFileModel";
import {StatusEnum} from "@app/domain/Enum";

export class BannerFileRequest {
    id?: string
    titleVI: string
    titleEN: string
    descriptionVI: string
    descriptionEN: string
    link: string
    status: StatusEnum
    file?: FileMetaCreateForm | null

    constructor(request?: BannerFileRequest) {
        this.titleVI = request?.titleVI || ''
        this.titleEN = request?.titleEN || ''
        this.descriptionVI = request?.descriptionVI || ''
        this.descriptionEN = request?.descriptionEN || ''
        this.link = request?.link || ''
        this.status = request?.status || StatusEnum.ACTIVE
        this.file = request?.file || null
    }
}

export interface BannerFileResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    titleVI: string
    titleEN: string
    descriptionVI: string
    descriptionEN: string
    link: string
    status: StatusEnum
    file: FileMetaInfo
}
