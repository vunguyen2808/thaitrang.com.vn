import {StatusEnum} from "@app/domain/Enum";
import {ProductCategoryResponse} from "@app/domain/ProductCategoryModel";

export class ProductSubCategoryRequest {
    id?: string
    nameVI: string
    nameEN: string
    categoryId: string
    category?: ProductCategoryResponse
    status: StatusEnum

    constructor(request?: ProductSubCategoryRequest) {
        this.nameVI = request?.nameVI || ''
        this.nameEN = request?.nameEN || ''
        this.categoryId = request?.categoryId || ''
        this.status = request?.status || StatusEnum.ACTIVE
    }
}

export interface ProductSubCategoryResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    nameVI: string
    nameEN: string
    status: StatusEnum
    category: ProductCategoryResponse
}
