// pages/shop/[id].js
import ShopDetails from 'modules/pages/Shop/details';

import { getListProducts, getProductById } from '../../src/api/global.api';

export default function Page(props) {
  return <ShopDetails {...props} />;
}

export async function getServerSideProps({ params }) {
  const { id } = params;

  try {
    const productRes = await getProductById(id);

    const product = Array.isArray(productRes) ? productRes[0] : productRes?.response ?? null;

    if (!product) return { notFound: true };

    let relatedProducts = [];
    /*if (product?.category?.id) {
      const listRes = await getListProducts(null, null, product?.category?.id);
      relatedProducts = Array.isArray(listRes) ? listRes[0] : listRes?.response ?? [];
    }*/

    return {
      props: {
        product,
        relatedProducts,
      },
    };
  } catch (err) {
    return { notFound: true };
  }
}
