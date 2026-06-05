/* eslint-disable @next/next/no-sync-scripts */
/* eslint-disable @next/next/no-document-import-in-page */
/* eslint-disable react/no-unknown-property */
import Document, { Head, Html, Main, NextScript } from 'next/document';

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="vi">
        <Head>
          {/* Open Graph */}
          <meta charSet="UTF-8" />
          <meta property="og:title" content="Thái Trang" />
          <meta property="og:description" content="" />
          <meta property="og:image" content="/logo.png" />
          <meta property="og:url" content="https://www.thaitrang.com.vn/" />
          <meta property="og:type" content="website" />

          {/* Icons / Manifest */}
          <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="shortcut icon" href="/favicon.ico" />
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />

          {/* Performance: preconnect trước */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />

          {/* Google Fonts - preload + apply async (tránh chặn render) */}
          <link
            href="https://fonts.googleapis.com/css2?family=Saira:wght@400;500;600;700&display=swap&subset=vietnamese"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Thasadith:ital,wght@0,400;0,700;1,400;1,700&display=swap"
            rel="stylesheet"
          />

          {/* CSS bên thứ ba (ví dụ jsTree) - async apply */}
          <link
            rel="preload"
            as="style"
            href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.3.12/themes/default/style.min.css"
          />
          <link
            href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.3.12/themes/default/style.min.css"
            rel="stylesheet"
            media="print"
            onLoad="this.media='all'"
          />
          <noscript>
            {`<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/jstree/3.3.12/themes/default/style.min.css"/>`}
          </noscript>

          {/* Nếu bạn dùng slick-carousel CSS qua CDN, có thể thêm preload tương tự:
          <link
            rel="preload"
            as="style"
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css"
          />
          <link
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css"
            rel="stylesheet"
            media="print"
            onLoad="this.media='all'"
          />
          <noscript>
            {`<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css"/>`}
          </noscript>
          */}
        </Head>

        <body>
          <Main />
          <NextScript />
          <style jsx global>{`
            #__next {
              height: 100%;
              min-height: 100vh;
              background: #ffffff;
            }
          `}</style>
          <div id="recaptcha-container"></div>
        </body>
      </Html>
    );
  }
}
