package com.team.project.enpoint.controller;

import com.team.project.database.dto.PostDto;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.ProductFileType;
import com.team.project.database.model.PurchaseStatus;
import com.team.project.enpoint.request.*;
import com.team.project.enpoint.response.*;
import com.team.project.enpoint.service.AdminService;
import com.team.project.lib.rest.RestResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@Tag(name = "2. AdminController")
@RequestMapping("/api/admin")
public class AdminController extends AbstractSecuredController {
    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/banner-file")
    public RestResponse<List<BannerFileInfo>> getAllBannerFile() {
        List<BannerFileInfo> list = adminService.getAllBannerFile();
        return RestResponse.success(list);
    }

    @PostMapping("/banner-file")
    public RestResponse<BannerFileInfo> createBannerFile(@RequestBody @Valid BannerFileCreateForm form) {
        BannerFileInfo info = adminService.createBannerFile(form);
        return RestResponse.success(info);
    }

    @PutMapping("/banner-file/{id}")
    public RestResponse<BannerFileInfo> updateBannerFile(@PathVariable UUID id, @RequestBody @Valid BannerFileUpdateForm form) {
        BannerFileInfo info = adminService.updateBannerFile(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/banner-file/{id}/{status}")
    public RestResponse<BannerFileInfo> updateBannerFileStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        BannerFileInfo info = adminService.updateBannerFileStatus(id, status);
        return RestResponse.success(info);
    }

    @PutMapping("/banner-file/{id}/file")
    public RestResponse<BannerFileInfo> replaceBannerFile(@PathVariable UUID id, @RequestBody FileMetaCreateForm form) {
        BannerFileInfo info = adminService.replaceBannerFile(id, form);
        return RestResponse.success(info);
    }

    @DeleteMapping("/banner-file/{id}")
    public RestResponse<BannerFileInfo> deleteBannerFile(@PathVariable UUID id) {
        BannerFileInfo info = adminService.deleteBannerFile(id);
        return RestResponse.success(info);
    }

    @GetMapping("/post-category")
    public RestResponse<List<PostCategoryInfo>> getAllPostCategory() {
        List<PostCategoryInfo> list = adminService.getAllPostCategory();
        return RestResponse.success(list);
    }

    @GetMapping("/post-category/{id}")
    public RestResponse<PostCategoryView> getPostCategory(@PathVariable UUID id) {
        PostCategoryView info = adminService.getPostCategory(id);
        return RestResponse.success(info);
    }

    @PostMapping("/post-category")
    public RestResponse<PostCategoryInfo> createPostCategory(@RequestBody @Valid PostCategoryCreateUpdateForm form) {
        PostCategoryInfo info = adminService.createPostCategory(form);
        return RestResponse.success(info);
    }

    @PutMapping("/post-category/{id}")
    public RestResponse<PostCategoryInfo> updatePostCategory(@PathVariable UUID id, @RequestBody @Valid PostCategoryCreateUpdateForm form) {
        PostCategoryInfo info = adminService.updatePostCategory(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/post-category/{id}/{status}")
    public RestResponse<PostCategoryInfo> updatePostCategoryStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        PostCategoryInfo info = adminService.updatePostCategoryStatus(id, status);
        return RestResponse.success(info);
    }

    @DeleteMapping("/post-category/{id}")
    public RestResponse<PostCategoryInfo> deletePostCategory(@PathVariable UUID id) {
        PostCategoryInfo info = adminService.deletePostCategory(id);
        return RestResponse.success(info);
    }

    @GetMapping("/post")
    public RestResponse<List<PostDto>> getAllPost() {
        List<PostDto> list = adminService.getAllPost();
        return RestResponse.success(list);
    }

    @GetMapping("/post/{id}")
    public RestResponse<PostView> getPost(@PathVariable UUID id) {
        PostView info = adminService.getPost(id);
        return RestResponse.success(info);
    }

    @PostMapping("/post")
    public RestResponse<PostView> createPost(@RequestBody @Valid PostCreateForm form) {
        PostView info = adminService.createPost(form);
        return RestResponse.success(info);
    }

    @PutMapping("/post/{id}")
    public RestResponse<PostView> updatePost(@PathVariable UUID id, @RequestBody @Valid PostUpdateForm form) {
        PostView info = adminService.updatePost(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/post/{id}/{status}")
    public RestResponse<PostView> updatePostStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        PostView info = adminService.updatePostStatus(id, status);
        return RestResponse.success(info);
    }

    @PutMapping("/post/{id}/popular")
    public RestResponse<PostView> updatePostPopular(@PathVariable UUID id, @RequestParam boolean popular) {
        PostView info = adminService.updatePostPopular(id, popular);
        return RestResponse.success(info);
    }

    @PutMapping("/post/{id}/file")
    public RestResponse<PostView> replacePostFile(@PathVariable UUID id, @RequestBody @Valid FileMetaCreateForm form) {
        PostView info = adminService.replacePostFile(id, form);
        return RestResponse.success(info);
    }

    @DeleteMapping("/post/{id}")
    public RestResponse<PostView> deletePost(@PathVariable UUID id) {
        PostView info = adminService.deletePost(id);
        return RestResponse.success(info);
    }

    @GetMapping("/product-collection")
    public RestResponse<List<ProductCollectionInfo>> getAllProductCollection() {
        List<ProductCollectionInfo> list = adminService.getAllProductCollection();
        return RestResponse.success(list);
    }

    @GetMapping("/product-collection/{id}")
    public RestResponse<ProductCollectionView> getProductCollection(@PathVariable UUID id) {
        ProductCollectionView info = adminService.getProductCollection(id);
        return RestResponse.success(info);
    }

    @PostMapping("/product-collection")
    public RestResponse<ProductCollectionInfo> createProductCollection(@RequestBody @Valid ProductCollectionCreateUpdateForm form) {
        ProductCollectionInfo info = adminService.createProductCollection(form);
        return RestResponse.success(info);
    }

    @PutMapping("/product-collection/{id}")
    public RestResponse<ProductCollectionInfo> updateProductCollection(@PathVariable UUID id, @RequestBody @Valid ProductCollectionCreateUpdateForm form) {
        ProductCollectionInfo info = adminService.updateProductCollection(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/product-collection/{id}/{status}")
    public RestResponse<ProductCollectionInfo> updateProductCollectionStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        ProductCollectionInfo info = adminService.updateProductCollectionStatus(id, status);
        return RestResponse.success(info);
    }

    @PutMapping("/product-collection/{id}/file")
    public RestResponse<ProductCollectionInfo> replaceProductCollectionFile(@PathVariable UUID id, @RequestBody FileMetaCreateForm form) {
        ProductCollectionInfo info = adminService.replaceProductCollectionFile(id, form);
        return RestResponse.success(info);
    }

    @DeleteMapping("/product-collection/{id}")
    public RestResponse<ProductCollectionInfo> deleteProductCollection(@PathVariable UUID id) {
        ProductCollectionInfo info = adminService.deleteProductCollection(id);
        return RestResponse.success(info);
    }

    @GetMapping("/product-category")
    public RestResponse<List<ProductCategoryInfo>> getAllProductCategory() {
        List<ProductCategoryInfo> list = adminService.getAllProductCategory();
        return RestResponse.success(list);
    }

    @PostMapping("/product-category")
    public RestResponse<ProductCategoryInfo> createProductCategory(@RequestBody @Valid ProductCategoryCreateUpdateForm form) {
        ProductCategoryInfo info = adminService.createProductCategory(form);
        return RestResponse.success(info);
    }

    @PutMapping("/product-category/{id}")
    public RestResponse<ProductCategoryInfo> updateProductCategory(@PathVariable UUID id, @RequestBody @Valid ProductCategoryCreateUpdateForm form) {
        ProductCategoryInfo info = adminService.updateProductCategory(id, form);
        return RestResponse.success(info);
    }

    @DeleteMapping("/product-category/{id}")
    public RestResponse<ProductCategoryInfo> deleteProductCategory(@PathVariable UUID id) {
        ProductCategoryInfo info = adminService.deleteProductCategory(id);
        return RestResponse.success(info);
    }

    @GetMapping("/product-sub-category")
    public RestResponse<List<ProductSubCategoryInfo>> getAllProductSubCategory() {
        List<ProductSubCategoryInfo> list = adminService.getAllProductSubCategory();
        return RestResponse.success(list);
    }

    @GetMapping("/product-sub-category/{id}")
    public RestResponse<ProductSubCategoryView> getProductSubCategory(@PathVariable UUID id) {
        ProductSubCategoryView info = adminService.getProductSubCategory(id);
        return RestResponse.success(info);
    }

    @PostMapping("/product-sub-category")
    public RestResponse<ProductSubCategoryInfo> createProductSubCategory(@RequestBody @Valid ProductSubCategoryCreateUpdateForm form) {
        ProductSubCategoryInfo info = adminService.createProductSubCategory(form);
        return RestResponse.success(info);
    }

    @PutMapping("/product-sub-category/{id}")
    public RestResponse<ProductSubCategoryInfo> updateProductSubCategory(@PathVariable UUID id, @RequestBody @Valid ProductSubCategoryCreateUpdateForm form) {
        ProductSubCategoryInfo info = adminService.updateProductSubCategory(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/product-sub-category/{id}/{status}")
    public RestResponse<ProductSubCategoryInfo> updateProductSubCategoryStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        ProductSubCategoryInfo info = adminService.updateProductSubCategoryStatus(id, status);
        return RestResponse.success(info);
    }

    @DeleteMapping("/product-sub-category/{id}")
    public RestResponse<ProductSubCategoryInfo> deleteProductSubCategory(@PathVariable UUID id) {
        ProductSubCategoryInfo info = adminService.deleteProductSubCategory(id);
        return RestResponse.success(info);
    }

    @PostMapping("/product/{id}/product-file")
    public RestResponse<ProductFileInfo> createProductFile(
            @PathVariable UUID id, @RequestBody @Valid FileMetaCreateForm form, @RequestParam ProductFileType type) {
        ProductFileInfo info = adminService.createProductFile(type, form, id);
        return RestResponse.success(info);
    }

    @PutMapping("/product-file/{id}/{status}")
    public RestResponse<ProductFileInfo> updateProductFileStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        ProductFileInfo info = adminService.updateProductFileStatus(id, status);
        return RestResponse.success(info);
    }

    @PutMapping("/product-file/{id}")
    public RestResponse<ProductFileInfo> replaceProductFile(@PathVariable UUID id, @RequestBody @Valid FileMetaCreateForm form, @RequestParam ProductFileType type) {
        ProductFileInfo info = adminService.replaceProductFile(id, form, type);
        return RestResponse.success(info);
    }

    @DeleteMapping("/product-file/{id}")
    public RestResponse<ProductFileInfo> deleteProductFile(@PathVariable UUID id) {
        ProductFileInfo info = adminService.deleteProductFile(id);
        return RestResponse.success(info);
    }

    @GetMapping("/product")
    public RestResponse<List<ProductBasicInfo>> getAllProduct() {
        List<ProductBasicInfo> list = adminService.getAllProduct();
        return RestResponse.success(list);
    }

    @GetMapping("/product/{id}")
    public RestResponse<ProductView> getProduct(@PathVariable UUID id) {
        ProductView info = adminService.getProduct(id);
        return RestResponse.success(info);
    }

    @PostMapping("/product")
    public RestResponse<ProductView> createProduct(@RequestBody @Valid ProductCreateUpdateForm form) {
        ProductView info = adminService.createProduct(form);
        return RestResponse.success(info);
    }

    @PutMapping("/product/{id}")
    public RestResponse<ProductView> updateProduct(@PathVariable UUID id, @RequestBody @Valid ProductCreateUpdateForm form) {
        ProductView info = adminService.updateProduct(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/product/{id}/{status}")
    public RestResponse<ProductView> updateProductStatus(@PathVariable UUID id, @PathVariable ActiveStatus status) {
        ProductView info = adminService.updateProductStatus(id, status);
        return RestResponse.success(info);
    }

    @PutMapping("/product/{id}/trending")
    public RestResponse<ProductView> updateProductTrending(@PathVariable UUID id, @RequestParam boolean trending) {
        ProductView info = adminService.updateProductTrending(id, trending);
        return RestResponse.success(info);
    }

    @PutMapping("/product/{id}/new-arrival")
    public RestResponse<ProductView> updateProductNewArrival(@PathVariable UUID id, @RequestParam boolean newArrival) {
        ProductView info = adminService.updateProductNewArrival(id, newArrival);
        return RestResponse.success(info);
    }

    @DeleteMapping("/product/{id}")
    public RestResponse<ProductView> deleteProduct(@PathVariable UUID id) {
        ProductView info = adminService.deleteProduct(id);
        return RestResponse.success(info);
    }

    @GetMapping("/purchase")
    public RestResponse<List<PurchaseInfo>> getAllPurchase() {
        List<PurchaseInfo> list = adminService.getAllPurchase();
        return RestResponse.success(list);
    }

    @PostMapping("/purchase")
    public RestResponse<PurchaseInfo> createPurchase(@RequestBody @Valid PurchaseCreateUpdateForm form) {
        PurchaseInfo info = adminService.createPurchase(form);
        return RestResponse.success(info);
    }

    @PutMapping("/purchase/{id}")
    public RestResponse<PurchaseInfo> updatePurchase(@PathVariable UUID id, @RequestBody @Valid PurchaseCreateUpdateForm form) {
        PurchaseInfo info = adminService.updatePurchase(id, form);
        return RestResponse.success(info);
    }

    @PutMapping("/purchase/{id}/{status}")
    public RestResponse<PurchaseInfo> updatePurchaseStatus(@PathVariable UUID id, @PathVariable PurchaseStatus status) {
        PurchaseInfo info = adminService.updatePurchaseStatus(id, status);
        return RestResponse.success(info);
    }

    @DeleteMapping("/purchase/{id}")
    public RestResponse<PurchaseInfo> deletePurchase(@PathVariable UUID id) {
        PurchaseInfo info = adminService.deletePurchase(id);
        return RestResponse.success(info);
    }
}
