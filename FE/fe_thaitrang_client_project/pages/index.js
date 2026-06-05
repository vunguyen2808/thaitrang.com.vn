import SkeletonLanding from 'modules/component/SkeletonLanding';
import dynamic from 'next/dynamic';

import {
  getBannerFile,
  getListPost,
  getListProductsCollection,
  getListProductsNewArrival,
  getListProductsTrending,
} from '../src/api/global.api';

const LandingLazy = dynamic(() => import('modules/landing/List'), {
  ssr: true,
  loading: () => <SkeletonLanding />,
});

export async function getStaticProps() {
  const withTimeout = (p, ms = 5000) =>
    Promise.race([p, new Promise((resolve) => setTimeout(() => resolve(null), ms))]);

  const [bannerRes, collectionsRes, trendingRes, newArrivalRes, blogRes] = await Promise.allSettled(
    [
      withTimeout(getBannerFile()),
      withTimeout(getListProductsCollection()),
      withTimeout(getListProductsTrending()),
      withTimeout(getListProductsNewArrival()),
      withTimeout(getListPost()),
    ],
  );

  const pick = (settled) => {
    if (!settled || settled.status !== 'fulfilled' || !settled.value) return [];
    const v = settled.value;
    return Array.isArray(v) ? v[0] ?? [] : v.response ?? [];
  };

  const banner = pick(bannerRes);
  const collections = pick(collectionsRes);
  const trending = pick(trendingRes);
  const newArrivals = pick(newArrivalRes);
  const blog = pick(blogRes);

  return {
    props: {
      banner: banner || [],
      collections: collections || [],
      trending: trending || [],
      newArrivals: newArrivals || [],
      blog: blog || [],
    },
    revalidate: 120
  };
}

export default LandingLazy;
