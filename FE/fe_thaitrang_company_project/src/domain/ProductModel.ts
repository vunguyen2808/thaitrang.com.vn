import {StatusEnum} from "@app/domain/Enum";
import {ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";
import {ProductCollectionResponse} from "@app/domain/ProductCollectionModel";
import {FileMetaCreateForm, ProductFileResponse} from "@app/domain/ProductFileModel";

export class ProductRequest {
    id?: string
    nameVI: string
    nameEN: string
    introduceVI: string
    introduceEN: string
    descriptionVI: string
    descriptionEN: string
    informationVI: string
    informationEN: string
    price: number
    originalPrice: number
    discount: number
    trending: boolean
    newArrival: boolean
    status: StatusEnum
    subCategoryId: string | null
    collectionId: string | null
    files?: FileMetaCreateForm[] | null
    category?: ProductSubCategoryResponse
    collection?: ProductCollectionResponse

    constructor(request?: ProductRequest) {
        this.nameVI = request?.nameVI || ''
        this.nameEN = request?.nameEN || ''
        this.introduceVI = request?.introduceVI || ''
        this.introduceEN = request?.introduceEN || ''
        this.descriptionVI = request?.descriptionVI || ''
        this.descriptionEN = request?.descriptionEN || ''
        this.informationVI = request?.informationVI || ''
        this.informationEN = request?.informationEN || ''
        this.price = request?.price || 0
        this.originalPrice = request?.originalPrice || 0
        this.discount = request?.discount || 0
        this.trending = request?.trending || false
        this.newArrival = request?.newArrival || false
        this.subCategoryId = request?.subCategoryId || ''
        this.collectionId = request?.collectionId || ''
        this.status = request?.status || StatusEnum.ACTIVE
        this.category = request?.category
        this.collection = request?.collection
    }
}

export interface ProductResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    nameVI: string
    nameEN: string
    introduceVI: string
    introduceEN: string
    descriptionVI: string
    descriptionEN: string
    informationVI: string
    informationEN: string
    price: number
    originalPrice: number
    discount: number
    trending: boolean
    newArrival: boolean
    status: StatusEnum
    category: ProductSubCategoryResponse
    collection: ProductCollectionResponse
    files: ProductFileResponse[]
    fileCount: number
}
