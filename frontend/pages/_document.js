import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <meta name="description" content="Compare prices across Amazon, Flipkart, Meesho and save money" />
        <meta name="keywords" content="price comparison, amazon price, flipkart price, meesho price, save money" />
        <meta name="author" content="PriceCompare" />
        <meta property="og:title" content="PriceCompare - Compare & Save" />
        <meta property="og:description" content="Compare prices across all major e-commerce platforms" />
        <meta property="og:type" content="website" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}