import {StatusEnum} from "@app/domain/Enum";
import {PostCategoryResponse} from "@app/domain/PostCategoryModel";
import {FileMetaCreateForm, FileMetaInfo} from "@app/domain/ProductFileModel";

export class PostRequest {
    id?: string
    titleVI: string
    titleEN: string
    descriptionVI: string
    descriptionEN: string
    contentVI: string
    contentEN: string
    popular: boolean
    file?: FileMetaCreateForm | null
    category?: PostCategoryResponse
    postCategoryId: string
    status: StatusEnum

    constructor(request?: PostRequest) {
        this.titleVI = request?.titleVI || ''
        this.titleEN = request?.titleEN || ''
        this.descriptionVI = request?.descriptionVI || ''
        this.descriptionEN = request?.descriptionEN || ''
        this.contentVI = request?.contentVI || ''
        this.contentEN = request?.contentEN || ''
        this.popular = request?.popular || false
        this.file = request?.file || null
        this.postCategoryId = request?.postCategoryId || ''
        this.status = request?.status || StatusEnum.ACTIVE
    }
}

export interface PostResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    titleVI: string
    titleEN: string
    descriptionVI: string
    descriptionEN: string
    contentVI: string
    contentEN: string
    status: StatusEnum
    popular: boolean
    file: FileMetaInfo
    category: PostCategoryResponse
}
