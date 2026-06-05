import { httpApi } from "./http.api";

export const getBannerFile = () =>
  httpApi.get("global/banner-file").then(({ data }) => data);

export const getProductById = (id) =>
  httpApi.get(`global/product/${id}`).then(({ data }) => data);

export const getListProducts = (collectionId, categoryId, subCategoryId) => {
  let url = `global/product`;

  if (categoryId || collectionId || subCategoryId) {
    url += "?";
    if (collectionId) {
      url += `collectionId=${encodeURIComponent(collectionId)}&`;
    }
    if (categoryId) {
      url += `categoryId=${encodeURIComponent(categoryId)}&`;
    }
    if (subCategoryId) {
      url += `subCategoryId=${encodeURIComponent(subCategoryId)}&`;
    }
    url = url.endsWith("&") ? url.slice(0, -1) : url;
  }
  return httpApi.get(url).then(({ data }) => data);
};

export const getListProductsNewArrival = () =>
  httpApi.get("global/product/new-arrival").then(({ data }) => data);

export const getListProductsTrending = (collectionId) =>
  httpApi
    .get(
      `global/product/trending${
        collectionId ? `?collectionId=${collectionId}` : ""
      }`
    )
    .then(({ data }) => data);

export const getListProductsCategory = () =>
  httpApi.get("global/product-category").then(({ data }) => data);

export const getListProductsSubCategory = () =>
  httpApi.get("global/product-sub-category").then(({ data }) => data);

export const getListProductsCollection = () =>
  httpApi.get("global/product-collection").then(({ data }) => data);

export const getListPost = (categoryId) =>
  httpApi
    .get(`global/post${categoryId ? `?categoryId=${categoryId}` : ""}`)
    .then(({ data }) => data);

export const getPostById = (id) =>
  httpApi.get(`global/post/${id}`).then(({ data }) => data);

export const getListPostCategory = () =>
  httpApi.get("global/post-category").then(({ data }) => data);

export const createPurchase = (request) =>
  httpApi.post("global/purchase", { ...request }).then(({ data }) => data);
