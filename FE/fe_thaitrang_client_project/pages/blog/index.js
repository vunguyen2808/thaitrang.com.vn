import BlogSkeletonLanding from 'modules/component/BlogSkeletonLanding';
import dynamic from 'next/dynamic';

import { getListPost, getListPostCategory } from '../../src/api/global.api';

const BlogLazy = dynamic(() => import('modules/pages/Blog'), {
  ssr: true,
  loading: () => <BlogSkeletonLanding />,
});

export async function getStaticProps() {
  const withTimeout = (p, ms = 5000) =>
    Promise.race([p, new Promise((resolve) => setTimeout(() => resolve(null), ms))]);

  const [blogRes, blogCategoryRes] = await Promise.allSettled([
    withTimeout(getListPost()),
    withTimeout(getListPostCategory()),
  ]);

  const pick = (settled) => {
    if (!settled || settled.status !== 'fulfilled' || !settled.value) return [];
    const v = settled.value;
    return Array.isArray(v) ? v[0] ?? [] : v.response ?? [];
  };

  const blog = pick(blogRes);
  const blogCategory = pick(blogCategoryRes);

  return {
    props: {
      blog,
      blogCategory,
    },
    revalidate: 120,
  };
}

export default BlogLazy;
