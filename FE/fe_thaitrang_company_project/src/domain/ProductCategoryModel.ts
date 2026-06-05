import {ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";

export class ProductCategoryRequest {
    id?: string
    nameVI: string
    nameEN: string

    constructor(request?: ProductCategoryRequest) {
        this.nameVI = request?.nameVI || ''
        this.nameEN = request?.nameEN || ''
    }
}

export interface ProductCategoryResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    nameVI: string
    nameEN: string
    subCategories: ProductSubCategoryResponse[]
}
