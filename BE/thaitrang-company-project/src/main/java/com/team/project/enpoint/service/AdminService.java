package com.team.project.enpoint.service;

import com.team.project.database.dto.PostDto;
import com.team.project.database.entity.*;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.ProductFileType;
import com.team.project.database.model.PurchaseStatus;
import com.team.project.database.service.*;
import com.team.project.enpoint.request.*;
import com.team.project.enpoint.response.*;
import com.team.project.lib.rest.RestException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
public class AdminService {
    private final BannerFileEntityService bannerFileEntityService;
    private final PostCategoryEntityService postCategoryEntityService;
    private final PostEntityService postEntityService;
    private final ProductCollectionEntityService productCollectionEntityService;
    private final ProductCategoryEntityService productCategoryEntityService;
    private final ProductSubCategoryEntityService productSubCategoryEntityService;
    private final ProductFileEntityService productFileEntityService;
    private final ProductEntityService productEntityService;
    private final PurchaseEntityService purchaseEntityService;
    private final PurchaseTransactionEntityService purchaseTransactionEntityService;

    public AdminService(BannerFileEntityService bannerFileEntityService, PostCategoryEntityService postCategoryEntityService, PostEntityService postEntityService, ProductCollectionEntityService productCollectionEntityService, ProductCategoryEntityService productCategoryEntityService, ProductSubCategoryEntityService productSubCategoryEntityService, ProductFileEntityService productFileEntityService, ProductEntityService productEntityService, PurchaseEntityService purchaseEntityService, PurchaseTransactionEntityService purchaseTransactionEntityService) {
        this.bannerFileEntityService = bannerFileEntityService;
        this.postCategoryEntityService = postCategoryEntityService;
        this.postEntityService = postEntityService;
        this.productCollectionEntityService = productCollectionEntityService;
        this.productCategoryEntityService = productCategoryEntityService;
        this.productSubCategoryEntityService = productSubCategoryEntityService;
        this.productFileEntityService = productFileEntityService;
        this.productEntityService = productEntityService;
        this.purchaseEntityService = purchaseEntityService;
        this.purchaseTransactionEntityService = purchaseTransactionEntityService;
    }

    // BannerFile
    @Transactional
    public List<BannerFileInfo> getAllBannerFile() {
        List<BannerFileEntity> list = bannerFileEntityService.findAll();
        return list.stream().map(BannerFileInfo::from).toList();
    }

    @Transactional
    public BannerFileInfo createBannerFile(BannerFileCreateForm form) {
        BannerFileEntity entity = bannerFileEntityService.create(form);
        return BannerFileInfo.from(entity);
    }

    @Transactional
    public BannerFileInfo updateBannerFile(UUID id, BannerFileUpdateForm form) {
        BannerFileEntity entity = bannerFileEntityService.update(id, form);
        return BannerFileInfo.from(entity);
    }

    @Transactional
    public BannerFileInfo updateBannerFileStatus(UUID id, ActiveStatus status) {
        BannerFileEntity entity = bannerFileEntityService.updateStatus(id, status);
        return BannerFileInfo.from(entity);
    }

    @Transactional
    public BannerFileInfo replaceBannerFile(UUID id, FileMetaCreateForm form) {
        BannerFileEntity entity = bannerFileEntityService.replace(id, form);
        return BannerFileInfo.from(entity);
    }

    @Transactional
    public BannerFileInfo deleteBannerFile(UUID id) {
        BannerFileEntity entity = bannerFileEntityService.delete(id);
        return BannerFileInfo.from(entity);
    }

    // PostCategory
    public List<PostCategoryInfo> getAllPostCategory() {
        List<PostCategoryEntity> list = postCategoryEntityService.findAll();
        return list.stream().map(PostCategoryInfo::from).toList();
    }

    @Transactional
    public PostCategoryView getPostCategory(UUID id) {
        PostCategoryEntity entity = postCategoryEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostCategoryNotFound"));
        return PostCategoryView.from(entity);
    }

    @Transactional
    public PostCategoryInfo createPostCategory(PostCategoryCreateUpdateForm form) {
        PostCategoryEntity entity = postCategoryEntityService.create(form);
        return PostCategoryInfo.from(entity);
    }

    @Transactional
    public PostCategoryInfo updatePostCategory(UUID id, PostCategoryCreateUpdateForm form) {
        PostCategoryEntity entity = postCategoryEntityService.update(id, form);
        return PostCategoryInfo.from(entity);
    }

    @Transactional
    public PostCategoryInfo updatePostCategoryStatus(UUID id, ActiveStatus status) {
        PostCategoryEntity entity = postCategoryEntityService.updateStatus(id, status);
        return PostCategoryInfo.from(entity);
    }

    @Transactional
    public PostCategoryInfo deletePostCategory(UUID id) {
        PostCategoryEntity entity = postCategoryEntityService.delete(id);
        return PostCategoryInfo.from(entity);
    }

    // Post
    @Transactional
    public List<PostDto> getAllPost() {
        return postEntityService.findAllDto();
    }

    @Transactional
    public PostView getPost(UUID id) {
        PostEntity entity = postEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        return PostView.from(entity);
    }

    @Transactional
    public PostView createPost(PostCreateForm form) {
        PostEntity entity = postEntityService.create(form);
        return PostView.from(entity);
    }

    @Transactional
    public PostView updatePost(UUID id, PostUpdateForm form) {
        PostEntity entity = postEntityService.update(id, form);
        return PostView.from(entity);
    }

    @Transactional
    public PostView updatePostStatus(UUID id, ActiveStatus status) {
        PostEntity entity = postEntityService.updateStatus(id, status);
        return PostView.from(entity);
    }

    @Transactional
    public PostView updatePostPopular(UUID id, boolean popular) {
        PostEntity entity = postEntityService.updatePostPopular(id, popular);
        return PostView.from(entity);
    }

    @Transactional
    public PostView replacePostFile(UUID id, FileMetaCreateForm form) {
        PostEntity entity = postEntityService.replaceFile(id, form);
        return PostView.from(entity);
    }

    @Transactional
    public PostView deletePost(UUID id) {
        PostEntity entity = postEntityService.delete(id);
        return PostView.from(entity);
    }

    // ProductCollection
    public List<ProductCollectionInfo> getAllProductCollection() {
        List<ProductCollectionEntity> list = productCollectionEntityService.findAll();
        return list.stream().map(ProductCollectionInfo::from).toList();
    }

    @Transactional
    public ProductCollectionView getProductCollection(UUID id) {
        ProductCollectionEntity entity = productCollectionEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        return ProductCollectionView.from(entity);
    }

    @Transactional
    public ProductCollectionInfo createProductCollection(ProductCollectionCreateUpdateForm form) {
        ProductCollectionEntity entity = productCollectionEntityService.create(form);
        return ProductCollectionInfo.from(entity);
    }

    @Transactional
    public ProductCollectionInfo updateProductCollection(UUID id, ProductCollectionCreateUpdateForm form) {
        ProductCollectionEntity entity = productCollectionEntityService.update(id, form);
        return ProductCollectionInfo.from(entity);
    }

    @Transactional
    public ProductCollectionInfo updateProductCollectionStatus(UUID id, ActiveStatus status) {
        ProductCollectionEntity entity = productCollectionEntityService.updateStatus(id, status);
        return ProductCollectionInfo.from(entity);
    }

    @Transactional
    public ProductCollectionInfo replaceProductCollectionFile(UUID id, FileMetaCreateForm form) {
        ProductCollectionEntity entity = productCollectionEntityService.replace(id, form);
        return ProductCollectionInfo.from(entity);
    }

    @Transactional
    public ProductCollectionInfo deleteProductCollection(UUID id) {
        ProductCollectionEntity entity = productCollectionEntityService.delete(id);
        return ProductCollectionInfo.from(entity);
    }

    // ProductCategory
    @Transactional
    public List<ProductCategoryInfo> getAllProductCategory() {
        List<ProductCategoryEntity> list = productCategoryEntityService.findAllProductCategory();
        return list.stream().map(ProductCategoryInfo::from).toList();
    }

    @Transactional
    public ProductCategoryInfo createProductCategory(ProductCategoryCreateUpdateForm form) {
        ProductCategoryEntity entity = productCategoryEntityService.create(form);
        return ProductCategoryInfo.from(entity);
    }

    @Transactional
    public ProductCategoryInfo updateProductCategory(UUID id, ProductCategoryCreateUpdateForm form) {
        ProductCategoryEntity entity = productCategoryEntityService.update(id, form);
        return ProductCategoryInfo.from(entity);
    }

    @Transactional
    public ProductCategoryInfo deleteProductCategory(UUID id) {
        ProductCategoryEntity entity = productCategoryEntityService.delete(id);
        return ProductCategoryInfo.from(entity);
    }

    // ProductSubCategory
    public List<ProductSubCategoryInfo> getAllProductSubCategory() {
        List<ProductSubCategoryEntity> list = productSubCategoryEntityService.findAll();
        return list.stream().map(ProductSubCategoryInfo::from).toList();
    }

    @Transactional
    public ProductSubCategoryView getProductSubCategory(UUID id) {
        ProductSubCategoryEntity entity = productSubCategoryEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductSubCategoryNotFound"));
        return ProductSubCategoryView.from(entity);
    }

    @Transactional
    public ProductSubCategoryInfo createProductSubCategory(ProductSubCategoryCreateUpdateForm form) {
        ProductSubCategoryEntity entity = productSubCategoryEntityService.create(form);
        return ProductSubCategoryInfo.from(entity);
    }

    @Transactional
    public ProductSubCategoryInfo updateProductSubCategory(UUID id, ProductSubCategoryCreateUpdateForm form) {
        ProductSubCategoryEntity entity = productSubCategoryEntityService.update(id, form);
        return ProductSubCategoryInfo.from(entity);
    }

    @Transactional
    public ProductSubCategoryInfo updateProductSubCategoryStatus(UUID id, ActiveStatus status) {
        ProductSubCategoryEntity entity = productSubCategoryEntityService.updateStatus(id, status);
        return ProductSubCategoryInfo.from(entity);
    }

    @Transactional
    public ProductSubCategoryInfo deleteProductSubCategory(UUID id) {
        ProductSubCategoryEntity entity = productSubCategoryEntityService.delete(id);
        return ProductSubCategoryInfo.from(entity);
    }

    // ProductFile
    @Transactional
    public ProductFileInfo createProductFile(ProductFileType type, FileMetaCreateForm form, UUID productId) {
        ProductFileEntity entity = productFileEntityService.create(type, form, productId);
        return ProductFileInfo.from(entity);
    }

    @Transactional
    public ProductFileInfo updateProductFileStatus(UUID id, ActiveStatus status) {
        ProductFileEntity entity = productFileEntityService.updateStatus(id, status);
        return ProductFileInfo.from(entity);
    }

    @Transactional
    public ProductFileInfo replaceProductFile(UUID id, FileMetaCreateForm form, ProductFileType type) {
        ProductFileEntity entity = productFileEntityService.replaceFile(id, form, type);
        return ProductFileInfo.from(entity);
    }

    @Transactional
    public ProductFileInfo deleteProductFile(UUID id) {
        ProductFileEntity entity = productFileEntityService.delete(id);
        return ProductFileInfo.from(entity);
    }

    // Product
    @Transactional
    public List<ProductBasicInfo> getAllProduct() {
        List<ProductEntity> list = productEntityService.findAll();
        return list.stream().map(ProductBasicInfo::from).toList();
    }

    @Transactional
    public ProductView getProduct(UUID id) {
        ProductEntity entity = productEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        return ProductView.from(entity);
    }

    @Transactional
    public ProductView createProduct(ProductCreateUpdateForm form) {
        ProductEntity entity = productEntityService.create(form);
        return ProductView.from(entity);
    }

    @Transactional
    public ProductView updateProduct(UUID id, ProductCreateUpdateForm form) {
        ProductEntity entity = productEntityService.update(id, form);
        return ProductView.from(entity);
    }

    @Transactional
    public ProductView updateProductStatus(UUID id, ActiveStatus status) {
        ProductEntity entity = productEntityService.updateStatus(id, status);
        return ProductView.from(entity);
    }

    @Transactional
    public ProductView updateProductTrending(UUID id, boolean trending) {
        ProductEntity entity = productEntityService.updateTrending(id, trending);
        return ProductView.from(entity);
    }

    @Transactional
    public ProductView updateProductNewArrival(UUID id, boolean newArrival) {
        ProductEntity entity = productEntityService.updateNewArrival(id, newArrival);
        return ProductView.from(entity);
    }

    @Transactional
    public ProductView deleteProduct(UUID id) {
        productFileEntityService.deleteAll(id);
        ProductEntity entity = productEntityService.delete(id);
        return ProductView.from(entity);
    }

    //Purchase
    public List<PurchaseInfo> getAllPurchase() {
        List<PurchaseEntity> list = purchaseEntityService.findAll();
        return list.stream().map(PurchaseInfo::from).toList();
    }

    @Transactional
    public PurchaseInfo createPurchase(PurchaseCreateUpdateForm form) {
        PurchaseEntity entity = purchaseEntityService.create(form);
        form.getProducts().forEach(p -> {
            ProductEntity product = productEntityService.findById(p.getProductId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
            purchaseTransactionEntityService.create(ProductInfo.from(product), p.getQuantity(), entity);
        });
        return PurchaseInfo.from(entity);
    }

    @Transactional
    public PurchaseInfo updatePurchase(UUID id, PurchaseCreateUpdateForm form) {
        PurchaseEntity entity = purchaseEntityService.update(id, form);
        entity.getTransactions().clear();
        form.getProducts().forEach(p -> {
            ProductEntity product = productEntityService.findById(p.getProductId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
            PurchaseTransactionEntity transaction = purchaseTransactionEntityService.create(ProductInfo.from(product), p.getQuantity(), entity);
            entity.getTransactions().add(transaction);
        });
        purchaseEntityService.save(entity);
        return PurchaseInfo.from(entity);
    }

    @Transactional
    public PurchaseInfo updatePurchaseStatus(UUID id, PurchaseStatus status) {
        PurchaseEntity entity = purchaseEntityService.updateStatus(id, status);
        return PurchaseInfo.from(entity);
    }

    @Transactional
    public PurchaseInfo deletePurchase(UUID id) {
        PurchaseEntity entity = purchaseEntityService.delete(id);
        return PurchaseInfo.from(entity);
    }
}
