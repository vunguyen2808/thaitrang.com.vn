import {ProductResponse} from "@app/domain/ProductModel";

export interface PurchaseTransactionResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    product: ProductResponse
    quantity: number
    purchaseId: string
}
