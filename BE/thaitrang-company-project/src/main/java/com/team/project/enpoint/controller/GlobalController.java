package com.team.project.enpoint.controller;

import com.team.project.config.AppProperties;
import com.team.project.enpoint.request.PurchaseCreateUpdateForm;
import com.team.project.enpoint.response.*;
import com.team.project.enpoint.service.GlobalService;
import com.team.project.lib.rest.RestResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@Tag(name = "4. GlobalController")
@RequestMapping("/api/global")
public class GlobalController extends AbstractSecuredController {
    private final GlobalService globalService;
    private final AppProperties appProperties;

    public GlobalController(GlobalService globalService, AppProperties appProperties) {
        this.globalService = globalService;
        this.appProperties = appProperties;
    }

    @GetMapping("/banner-file")
    public RestResponse<List<BannerFileInfo>> getAllBannerFile() {
        List<BannerFileInfo> list = globalService.getAllBannerFile();
        return RestResponse.success(list);
    }

    @GetMapping("/post-category")
    public RestResponse<List<PostCategoryInfo>> getAllPostCategory() {
        List<PostCategoryInfo> list = globalService.getAllPostCategory();
        return RestResponse.success(list);
    }

    @GetMapping("/post")
    public RestResponse<List<PostInfo>> getAllPost(@RequestParam(required = false) UUID categoryId) {
        List<PostInfo> list = globalService.getAllPost(categoryId);
        return RestResponse.success(list);
    }

    @GetMapping("/post/{id}")
    public RestResponse<PostView> getPost(@PathVariable UUID id) {
        PostView info = globalService.getPost(id);
        return RestResponse.success(info);
    }

    @GetMapping("/product-collection")
    public RestResponse<List<ProductCollectionView>> getAllProductCollection() {
        List<ProductCollectionView> list = globalService.getAllProductCollection();
        return RestResponse.success(list);
    }

    @GetMapping("/product-category")
    public RestResponse<List<ProductCategoryInfo>> getAllProductCategory() {
        List<ProductCategoryInfo> list = globalService.getAllProductCategory();
        return RestResponse.success(list);
    }

    @GetMapping("/product-sub-category")
    public RestResponse<List<ProductSubCategoryInfo>> getAllProductSubCategory() {
        List<ProductSubCategoryInfo> list = globalService.getAllProductSubCategory();
        return RestResponse.success(list);
    }

    @GetMapping("/product")
    public RestResponse<List<ProductInfo>> getAllProduct(
            @RequestParam(required = false) UUID collectionId,
            @RequestParam(required = false) UUID categoryId,
            @RequestParam(required = false) UUID subCategoryId) {
        List<ProductInfo> list = globalService.getAllProduct(collectionId, categoryId, subCategoryId);
        return RestResponse.success(list);
    }

    @GetMapping("/product/trending")
    public RestResponse<List<ProductInfo>> getAllProductTrending(@RequestParam(required = false) UUID collectionId) {
        List<ProductInfo> list = globalService.getAllProductTrending(collectionId);
        return RestResponse.success(list);
    }

    @GetMapping("/product/new-arrival")
    public RestResponse<List<ProductInfo>> getAllNewArrival() {
        List<ProductInfo> list = globalService.getAllNewArrival();
        return RestResponse.success(list);
    }

    @GetMapping("/product/{id}")
    public RestResponse<ProductView> getProduct(@PathVariable UUID id) {
        ProductView info = globalService.getProduct(id);
        return RestResponse.success(info);
    }

    @GetMapping("/purchase/{phone}")
    public RestResponse<List<PurchaseInfo>> getAllPurchase(@PathVariable String phone) {
        List<PurchaseInfo> list = globalService.getAllPurchase(phone);
        return RestResponse.success(list);
    }

    @PostMapping("/purchase")
    public RestResponse<PurchaseInfo> createPurchase(@RequestBody @Valid PurchaseCreateUpdateForm form) {
        PurchaseInfo info = globalService.createPurchase(form);
        return RestResponse.success(info);
    }

    @GetMapping("/version")
    public RestResponse<String> serverInformation() {
        return RestResponse.success(appProperties.getVersion());
    }
}
