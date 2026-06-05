package com.team.project.enpoint.service;

import com.team.project.database.entity.*;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.service.*;
import com.team.project.enpoint.request.PurchaseCreateUpdateForm;
import com.team.project.enpoint.response.*;
import com.team.project.lib.rest.RestException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
public class GlobalService {
    private final AccountEntityService accountEntityService;
    private final BannerFileEntityService bannerFileEntityService;
    private final PostCategoryEntityService postCategoryEntityService;
    private final PostEntityService postEntityService;
    private final ProductCollectionEntityService productCollectionEntityService;
    private final ProductCategoryEntityService productCategoryEntityService;
    private final ProductSubCategoryEntityService productSubCategoryEntityService;
    private final ProductEntityService productEntityService;
    private final PurchaseEntityService purchaseEntityService;
    private final PurchaseTransactionEntityService purchaseTransactionEntityService;
    private final EmailService emailService;

    public GlobalService(AccountEntityService accountEntityService, BannerFileEntityService bannerFileEntityService, PostCategoryEntityService postCategoryEntityService, PostEntityService postEntityService, ProductCollectionEntityService productCollectionEntityService, ProductCategoryEntityService productCategoryEntityService, ProductSubCategoryEntityService productSubCategoryEntityService, ProductEntityService productEntityService, PurchaseEntityService purchaseEntityService, PurchaseTransactionEntityService purchaseTransactionEntityService, EmailService emailService) {
        this.accountEntityService = accountEntityService;
        this.bannerFileEntityService = bannerFileEntityService;
        this.postCategoryEntityService = postCategoryEntityService;
        this.postEntityService = postEntityService;
        this.productCollectionEntityService = productCollectionEntityService;
        this.productCategoryEntityService = productCategoryEntityService;
        this.productSubCategoryEntityService = productSubCategoryEntityService;
        this.productEntityService = productEntityService;
        this.purchaseEntityService = purchaseEntityService;
        this.purchaseTransactionEntityService = purchaseTransactionEntityService;
        this.emailService = emailService;
    }

    // BannerFile
    @Transactional
    public List<BannerFileInfo> getAllBannerFile() {
        List<BannerFileEntity> list = bannerFileEntityService.findAllByStatus(ActiveStatus.ACTIVE);
        return list.stream().map(BannerFileInfo::from).toList();
    }

    // PostCategory
    public List<PostCategoryInfo> getAllPostCategory() {
        List<PostCategoryEntity> list = postCategoryEntityService.findAllByStatus(ActiveStatus.ACTIVE);
        return list.stream().map(PostCategoryInfo::from).toList();
    }

    // Post
    @Transactional
    public List<PostInfo> getAllPost(UUID categoryId) {
        if (categoryId != null) {
            return postEntityService.findAllInfoByCategoryIdAndStatus(categoryId);
        }
        return postEntityService.findAllInfoByStatus();
    }

    @Transactional
    public PostView getPost(UUID id) {
        PostEntity post = postEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        return PostView.from(post);
    }

    // ProductCollection
    @Transactional
    public List<ProductCollectionView> getAllProductCollection() {
        List<ProductCollectionEntity> list = productCollectionEntityService.findAllByStatus(ActiveStatus.ACTIVE);
        return list.stream().map(ProductCollectionView::from).toList();
    }

    // ProductCategory
    public List<ProductCategoryInfo> getAllProductCategory() {
        List<ProductCategoryEntity> list = productCategoryEntityService.findAll();
        return list.stream().map(ProductCategoryInfo::from).toList();
    }

    // ProductSubCategory
    public List<ProductSubCategoryInfo> getAllProductSubCategory() {
        List<ProductSubCategoryEntity> list = productSubCategoryEntityService.findAllByStatus(ActiveStatus.ACTIVE);
        return list.stream().map(ProductSubCategoryInfo::from).toList();
    }

    // Product
    @Transactional
    public List<ProductInfo> getAllProduct(UUID collectionId, UUID categoryId, UUID subCategoryId) {
        List<ProductEntity> list;
        if (collectionId != null) {
            list = productEntityService.findAllInfoByCollectionIdAndStatus(collectionId, ActiveStatus.ACTIVE);
        } else if (subCategoryId != null) {
            list = productEntityService.findAllInfoBySubCategoryIdAndStatus(subCategoryId, ActiveStatus.ACTIVE);
        } else if (categoryId != null) {
            list = productCategoryEntityService.findById(categoryId)
                    .map(category -> category.getSubCategories().stream()
                            .flatMap(subCategory ->
                                    productEntityService.findAllInfoBySubCategoryIdAndStatus(subCategory.getId(), ActiveStatus.ACTIVE).stream()
                            )
                            .toList()
                    )
                    .orElseGet(List::of);
        } else {
            list = productEntityService.findAllInfoByStatus();
        }
        return list.stream().map(ProductInfo::from).toList();
    }

    @Transactional
    public ProductView getProduct(UUID id) {
        ProductEntity entity = productEntityService.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        return ProductView.from(entity);
    }

    @Transactional
    public List<ProductInfo> getAllProductTrending(UUID collectionId) {
        List<ProductEntity> list;
        if (collectionId != null) {
            list = productEntityService.findAllInfoByCollectionIdAndTrendingAndStatus(collectionId, true, ActiveStatus.ACTIVE);
        } else {
            list = productEntityService.findAllInfoByTrendingAndStatus(true, ActiveStatus.ACTIVE);
        }
        return list.stream().map(ProductInfo::from).toList();
    }

    @Transactional
    public List<ProductInfo> getAllNewArrival() {
        List<ProductEntity> list = productEntityService.findAllInfoByNewArrivalAndStatus(true, ActiveStatus.ACTIVE);
        return list.stream().map(ProductInfo::from).toList();
    }

    //Purchase
    public List<PurchaseInfo> getAllPurchase(String phone) {
        List<PurchaseEntity> list = purchaseEntityService.findByCustomerPhone(phone);
        return list.stream().map(PurchaseInfo::from).toList();
    }

    @Transactional
    public PurchaseInfo createPurchase(PurchaseCreateUpdateForm form) {
        AccountEntity account = accountEntityService.findByUserLogin("admin")
                .orElseThrow(() -> RestException.badRequest("Exception.AccountNotFound"));
        PurchaseEntity entity = purchaseEntityService.create(form);
        form.getProducts().forEach(p -> {
            ProductEntity product = productEntityService.findById(p.getProductId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
            purchaseTransactionEntityService.create(ProductInfo.from(product), p.getQuantity(), entity);
        });
        emailService.sendEmailPurchaseOrderAsync(account, entity);
        return PurchaseInfo.from(entity);
    }
}
