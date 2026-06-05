import {RestResponse} from '@app/interfaces/table';
import {readAuthority} from '@app/services/localStorage.service';
import {httpApi} from './http.api';
import {PostCategoryRequest, PostCategoryResponse} from "@app/domain/PostCategoryModel";
import {FileMetaCreateForm, ProductFileResponse, ProductFileType} from "@app/domain/ProductFileModel";
import {PostRequest, PostResponse} from "@app/domain/PostModel";
import {ProductCollectionRequest, ProductCollectionResponse} from "@app/domain/ProductCollectionModel";
import {ProductCategoryRequest, ProductCategoryResponse} from "@app/domain/ProductCategoryModel";
import {ProductSubCategoryRequest, ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";
import {ProductRequest, ProductResponse} from "@app/domain/ProductModel";
import {BannerFileRequest, BannerFileResponse} from "@app/domain/BannerFileModel";
import {PurchaseRequest, PurchaseResponse} from "@app/domain/PurchaseModel";

// BannerFile
export const getAllBannerFile = (): Promise<RestResponse<BannerFileResponse>> =>
    httpApi
        .get<RestResponse<BannerFileResponse>>(`${readAuthority().toLocaleLowerCase()}/banner-file`)
        .then(({data}) => data)

export const createBannerFile = (request: BannerFileRequest): Promise<RestResponse<BannerFileResponse>> =>
    httpApi
        .post<RestResponse<BannerFileResponse>>(`${readAuthority().toLocaleLowerCase()}/banner-file`, {...request})
        .then(({data}) => data)

export const updateBannerFile = (id: string, request: BannerFileRequest): Promise<RestResponse<PostCategoryResponse>> =>
    httpApi
        .put<RestResponse<PostCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/banner-file/${id}`, {...request})
        .then(({data}) => data)

export const updateBannerFileStatus = (id: string, status: string): Promise<RestResponse<BannerFileResponse>> =>
    httpApi
        .put<RestResponse<BannerFileResponse>>(`${readAuthority().toLocaleLowerCase()}/banner-file/${id}/${status}`)
        .then(({data}) => data)

export const replaceBannerFile = (id: string, request: FileMetaCreateForm): Promise<RestResponse<BannerFileResponse>> =>
    httpApi
        .put<RestResponse<BannerFileResponse>>(`${readAuthority().toLocaleLowerCase()}/banner-file/${id}/file`, {...request})
        .then(({data}) => data)

export const deleteBannerFile = (id: string): Promise<RestResponse<BannerFileResponse>> =>
    httpApi
        .delete<RestResponse<BannerFileResponse>>(`${readAuthority().toLocaleLowerCase()}/banner-file/${id}`)
        .then(({data}) => data)

// PostCategory
export const getAllPostCategory = (): Promise<RestResponse<PostCategoryResponse[]>> =>
    httpApi
        .get<RestResponse<PostCategoryResponse[]>>(`${readAuthority().toLocaleLowerCase()}/post-category`)
        .then(({data}) => data)

export const createPostCategory = (request: PostCategoryRequest): Promise<RestResponse<PostCategoryResponse>> =>
    httpApi
        .post<RestResponse<PostCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/post-category`, {...request})
        .then(({data}) => data)

export const updatePostCategory = (id: string, request: PostCategoryRequest): Promise<RestResponse<PostCategoryResponse>> =>
    httpApi
        .put<RestResponse<PostCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/post-category/${id}`, {...request})
        .then(({data}) => data)

export const updatePostCategoryStatus = (id: string, status: string): Promise<RestResponse<PostCategoryResponse>> =>
    httpApi
        .put<RestResponse<PostCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/post-category/${id}/${status}`)
        .then(({data}) => data)

export const deletePostCategory = (id: string): Promise<RestResponse<PostCategoryResponse>> =>
    httpApi
        .delete<RestResponse<PostCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/post-category/${id}`)
        .then(({data}) => data)

// Post
export const getAllPost = (): Promise<RestResponse<PostResponse[]>> =>
    httpApi
        .get<RestResponse<PostResponse[]>>(`${readAuthority().toLocaleLowerCase()}/post`)
        .then(({data}) => data)

export const getPost = (id: string): Promise<RestResponse<PostResponse>> =>
    httpApi
        .get<RestResponse<PostResponse>>(`${readAuthority().toLocaleLowerCase()}/post/${id}`)
        .then(({data}) => data)

export const createPost = (request: PostRequest): Promise<RestResponse<PostResponse>> =>
    httpApi
        .post<RestResponse<PostResponse>>(`${readAuthority().toLocaleLowerCase()}/post`, {...request})
        .then(({data}) => data)

export const updatePost = (id: string, request: PostRequest): Promise<RestResponse<PostResponse>> =>
    httpApi
        .put<RestResponse<PostResponse>>(`${readAuthority().toLocaleLowerCase()}/post/${id}`, {...request})
        .then(({data}) => data)

export const updatePostStatus = (id: string, status: string): Promise<RestResponse<PostResponse>> =>
    httpApi
        .put<RestResponse<PostResponse>>(`${readAuthority().toLocaleLowerCase()}/post/${id}/${status}`)
        .then(({data}) => data)

export const updatePostPopular = (id: string, popular: boolean): Promise<RestResponse<PostResponse>> =>
    httpApi
        .put<RestResponse<PostResponse>>(`${readAuthority().toLocaleLowerCase()}/post/${id}/popular?popular=${popular}`)
        .then(({data}) => data)

export const deletePost = (id: string): Promise<RestResponse<PostResponse>> =>
    httpApi
        .delete<RestResponse<PostResponse>>(`${readAuthority().toLocaleLowerCase()}/post/${id}`)
        .then(({data}) => data)

// ProductCollection
export const getAllProductCollection = (): Promise<RestResponse<ProductCollectionResponse[]>> =>
    httpApi
        .get<RestResponse<ProductCollectionResponse[]>>(`${readAuthority().toLocaleLowerCase()}/product-collection`)
        .then(({data}) => data)

export const getProductCollection = (id: string): Promise<RestResponse<ProductCollectionResponse>> =>
    httpApi
        .get<RestResponse<ProductCollectionResponse>>(`${readAuthority().toLocaleLowerCase()}/product-collection/${id}`)
        .then(({data}) => data)

export const createProductCollection = (request: ProductCollectionRequest): Promise<RestResponse<ProductCollectionResponse>> =>
    httpApi
        .post<RestResponse<ProductCollectionResponse>>(`${readAuthority().toLocaleLowerCase()}/product-collection`, {...request})
        .then(({data}) => data)

export const updateProductCollection = (id: string, request: ProductCollectionRequest): Promise<RestResponse<ProductCollectionResponse>> =>
    httpApi
        .put<RestResponse<ProductCollectionResponse>>(`${readAuthority().toLocaleLowerCase()}/product-collection/${id}`, {...request})
        .then(({data}) => data)

export const updateProductCollectionStatus = (id: string, status: string): Promise<RestResponse<ProductCollectionResponse>> =>
    httpApi
        .put<RestResponse<ProductCollectionResponse>>(`${readAuthority().toLocaleLowerCase()}/product-collection/${id}/${status}`)
        .then(({data}) => data)

export const replaceProductCollectionFile = (id: string, request: FileMetaCreateForm): Promise<RestResponse<BannerFileResponse>> =>
    httpApi
        .put<RestResponse<BannerFileResponse>>(`${readAuthority().toLocaleLowerCase()}/product-collection/${id}/file`, {...request})
        .then(({data}) => data)

export const deleteProductCollection = (id: string): Promise<RestResponse<ProductCollectionResponse>> =>
    httpApi
        .delete<RestResponse<ProductCollectionResponse>>(`${readAuthority().toLocaleLowerCase()}/product-collection/${id}`)
        .then(({data}) => data)

// ProductCategory
export const getAllProductCategory = (): Promise<RestResponse<ProductCategoryResponse[]>> =>
    httpApi
        .get<RestResponse<ProductCategoryResponse[]>>(`${readAuthority().toLocaleLowerCase()}/product-category`)
        .then(({data}) => data)

export const createProductCategory = (request: ProductCategoryRequest): Promise<RestResponse<ProductCategoryResponse>> =>
    httpApi
        .post<RestResponse<ProductCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-category`, {...request})
        .then(({data}) => data)

export const updateProductCategory = (id: string, request: ProductCategoryRequest): Promise<RestResponse<ProductCategoryResponse>> =>
    httpApi
        .put<RestResponse<ProductCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-category/${id}`, {...request})
        .then(({data}) => data)

export const deleteProductCategory = (id: string): Promise<RestResponse<ProductCategoryResponse>> =>
    httpApi
        .delete<RestResponse<ProductCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-category/${id}`)
        .then(({data}) => data)

// ProductSubCategory
export const getAllProductSubCategory = (): Promise<RestResponse<ProductSubCategoryResponse[]>> =>
    httpApi
        .get<RestResponse<ProductSubCategoryResponse[]>>(`${readAuthority().toLocaleLowerCase()}/product-sub-category`)
        .then(({data}) => data)

export const getProductSubCategory = (id: string): Promise<RestResponse<ProductSubCategoryResponse>> =>
    httpApi
        .get<RestResponse<ProductSubCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-sub-category/${id}`)
        .then(({data}) => data)

export const createProductSubCategory = (request: ProductSubCategoryRequest): Promise<RestResponse<ProductSubCategoryResponse>> =>
    httpApi
        .post<RestResponse<ProductSubCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-sub-category`, {...request})
        .then(({data}) => data)

export const updateProductSubCategory = (id: string, request: ProductSubCategoryRequest): Promise<RestResponse<ProductSubCategoryResponse>> =>
    httpApi
        .put<RestResponse<ProductSubCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-sub-category/${id}`, {...request})
        .then(({data}) => data)

export const updateProductSubCategoryStatus = (id: string, status: string): Promise<RestResponse<ProductSubCategoryResponse>> =>
    httpApi
        .put<RestResponse<ProductSubCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-sub-category/${id}/${status}`)
        .then(({data}) => data)

export const deleteProductSubCategory = (id: string): Promise<RestResponse<ProductSubCategoryResponse>> =>
    httpApi
        .delete<RestResponse<ProductSubCategoryResponse>>(`${readAuthority().toLocaleLowerCase()}/product-sub-category/${id}`)
        .then(({data}) => data)

// ProductFile
export const createProductFile = (id: string, type: ProductFileType, request: FileMetaCreateForm): Promise<RestResponse<ProductFileResponse>> =>
    httpApi
        .post<RestResponse<ProductFileResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}/product-file?type=${type}`, {...request})
        .then(({data}) => data)

export const updateProductFileStatus = (id: string, status: string): Promise<RestResponse<ProductFileResponse>> =>
    httpApi
        .put<RestResponse<ProductFileResponse>>(`${readAuthority().toLocaleLowerCase()}/product-file/${id}/${status}`)
        .then(({data}) => data)

export const replaceProductFile = (id: string, request: FileMetaCreateForm): Promise<RestResponse<ProductFileResponse>> =>
    httpApi
        .put<RestResponse<ProductFileResponse>>(`${readAuthority().toLocaleLowerCase()}/product-file/${id}`, {...request})
        .then(({data}) => data)

export const deleteProductFile = (id: string): Promise<RestResponse<ProductFileResponse>> =>
    httpApi
        .delete<RestResponse<ProductFileResponse>>(`${readAuthority().toLocaleLowerCase()}/product-file/${id}`)
        .then(({data}) => data)

// Product
export const getAllProduct = (): Promise<RestResponse<ProductResponse[]>> =>
    httpApi
        .get<RestResponse<ProductResponse[]>>(`${readAuthority().toLocaleLowerCase()}/product`)
        .then(({data}) => data)

export const getProduct = (id: string): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .get<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}`)
        .then(({data}) => data)

export const createProduct = (request: ProductRequest): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .post<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product`, {...request})
        .then(({data}) => data)

export const updateProduct = (id: string, request: ProductRequest): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .put<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}`, {...request})
        .then(({data}) => data)

export const updateProductStatus = (id: string, status: string): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .put<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}/${status}`)
        .then(({data}) => data)

export const updateProductTrending = (id: string, trending: boolean): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .put<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}/trending?trending=${trending}`)
        .then(({data}) => data)

export const updateProductNewArrival = (id: string, newArrival: boolean): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .put<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}/new-arrival?newArrival=${newArrival}`)
        .then(({data}) => data)

export const deleteProduct = (id: string): Promise<RestResponse<ProductResponse>> =>
    httpApi
        .delete<RestResponse<ProductResponse>>(`${readAuthority().toLocaleLowerCase()}/product/${id}`)
        .then(({data}) => data)

// Purchase
export const getAllPurchase = (): Promise<RestResponse<PurchaseResponse[]>> =>
    httpApi
        .get<RestResponse<PurchaseResponse[]>>(`${readAuthority().toLocaleLowerCase()}/purchase`)
        .then(({data}) => data)

export const createPurchase = (request: PurchaseRequest): Promise<RestResponse<PurchaseResponse>> =>
    httpApi
        .post<RestResponse<PurchaseResponse>>(`${readAuthority().toLocaleLowerCase()}/purchase`, {...request})
        .then(({data}) => data)

export const updatePurchase = (id: string, request: PurchaseRequest): Promise<RestResponse<PurchaseResponse>> =>
    httpApi
        .put<RestResponse<PurchaseResponse>>(`${readAuthority().toLocaleLowerCase()}/purchase/${id}`, {...request})
        .then(({data}) => data)

export const updatePurchaseStatus = (id: string, status: string): Promise<RestResponse<PurchaseResponse>> =>
    httpApi
        .put<RestResponse<PurchaseResponse>>(`${readAuthority().toLocaleLowerCase()}/purchase/${id}/${status}`)
        .then(({data}) => data)

export const deletePurchase = (id: string): Promise<RestResponse<PurchaseResponse>> =>
    httpApi
        .delete<RestResponse<PurchaseResponse>>(`${readAuthority().toLocaleLowerCase()}/purchase/${id}`)
        .then(({data}) => data)
