// pages/shop/[id].js
import BlogDetails from 'modules/pages/Blog/detail';

import { getPostById } from '../../src/api/global.api';

export default function Page(props) {
  return <BlogDetails {...props} />;
}

export async function getServerSideProps({ params }) {
  const { id } = params;

  try {
    const postRes = await getPostById(id);

    const post = Array.isArray(postRes) ? postRes[0] : postRes?.response ?? null;

    if (!post) return { notFound: true };

    return {
      props: {
        post,
      },
    };
  } catch (err) {
    return { notFound: true };
  }
}
