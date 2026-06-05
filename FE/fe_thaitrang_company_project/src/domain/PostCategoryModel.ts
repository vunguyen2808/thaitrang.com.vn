import {StatusEnum} from "@app/domain/Enum";

export class PostCategoryRequest {
    id?: string
    nameVI: string
    nameEN: string
    status: StatusEnum

    constructor(request?: PostCategoryRequest) {
        this.nameVI = request?.nameVI || ''
        this.nameEN = request?.nameEN || ''
        this.status = request?.status || StatusEnum.ACTIVE
    }
}

export interface PostCategoryResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    nameVI: string
    nameEN: string
    status: StatusEnum
}
