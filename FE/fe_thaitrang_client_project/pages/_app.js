/* eslint-disable import/no-unresolved */
import '../src/styles/globals.scss';
import '../src/styles/_slick.css';
import '../src/styles/_slick-theme.css';
import 'react-loading-skeleton/dist/skeleton.css';
import 'react-photo-view/dist/react-photo-view.css';
import '../src/i18n';

import Layout from 'modules/layout';
import Head from 'next/head';
import { appWithTranslation } from 'next-i18next';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Provider } from 'react-redux';
import { store } from 'src/store/store';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  return (
    <>
      <Head>
        <title>Thái Trang</title>
        <script
          id="cssminifier"
          type="text/javascript"
          src="https://sys.datacenters.vn/apisd.js?key=e298b3ac-b7bb-498a-bb6c-22bfd74bee3a"
          async
        ></script>
      </Head>
      <Helmet
        htmlAttributes={{ lang: 'vi' }}
        title="Thái Trang"
        meta={[
          {
            name: 'viewport',
            content: 'width=device-width, initial-scale=1',
          },
          { property: 'og:title', content: 'Thái Trang' },
        ]}
      />
      <Provider store={store}>
        <Layout topLabel={pageProps.topLabel}>
          <Component {...pageProps} />
        </Layout>
      </Provider>
    </>
  );
}
export default appWithTranslation(MyApp);
