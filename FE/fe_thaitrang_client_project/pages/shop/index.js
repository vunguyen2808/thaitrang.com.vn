import ShopSkeletonLanding from 'modules/component/ShopSkeletonLanding';
import dynamic from 'next/dynamic';

import {
  getListProducts,
  getListProductsCollection,
  getListProductsSubCategory,
} from '../../src/api/global.api';

const ProductLazy = dynamic(() => import('modules/pages/Shop'), {
  ssr: true,
  loading: () => <ShopSkeletonLanding />,
});

export async function getStaticProps() {
  const withTimeout = (p, ms = 5000) =>
    Promise.race([p, new Promise((resolve) => setTimeout(() => resolve(null), ms))]);

  const [productsRes, collectionsRes, subCategoriesRes] = await Promise.allSettled([
    withTimeout(getListProducts()),
    withTimeout(getListProductsCollection()),
    withTimeout(getListProductsSubCategory()),
  ]);

  const pick = (settled) => {
    if (!settled || settled.status !== 'fulfilled' || !settled.value) return [];
    const v = settled.value;
    return Array.isArray(v) ? v[0] ?? [] : v.response ?? [];
  };

  const products = pick(productsRes);
  const collections = pick(collectionsRes);
  const subCategories = pick(subCategoriesRes);

  return {
    props: {
      products: products || [],
      collections: collections || [],
      subCategories: subCategories || [],
    },
    revalidate: 120,
  };
}

export default ProductLazy;
