import {PurchaseTransactionResponse} from "@app/domain/PurchaseTransactionModel";
import {ProductResponse} from "@app/domain/ProductModel";

export class PurchaseRequest {
    id?: string
    customerName: string
    customerEmail: string
    customerPhone: string
    customerAddress: string
    note: string
    status?: PurchaseStatusEnum
    products?: ProductRequest[] | null
    transactions?: ProductResponse[] | null

    constructor(request?: PurchaseRequest) {
        this.customerName = request?.customerName || ''
        this.customerEmail = request?.customerEmail || ''
        this.customerPhone = request?.customerPhone || ''
        this.customerAddress = request?.customerAddress || ''
        this.note = request?.note || ''
        this.products = request?.products || null
        this.transactions = request?.transactions || null
    }
}

export class ProductRequest {
    quantity: number
    productId: string

    constructor(request?: ProductRequest) {
        this.quantity = request?.quantity || 0
        this.productId = request?.productId || ''
    }
}

export interface PurchaseResponse {
    createdDate: Date
    lastModifiedDate: Date
    id: string
    customerName: string
    customerEmail: string
    customerPhone: string
    customerAddress: string
    note: string
    status: PurchaseStatusEnum
    transactions: PurchaseTransactionResponse[]
}

export enum PurchaseStatusEnum {
    PENDING = 'PENDING',
    CONFIRM = 'CONFIRM',
    PROCESSING = 'PROCESSING',
    SUCCESS = 'SUCCESS',
    CANCEL = 'CANCEL',
}
