import { Html, Head, Main, NextScript } from "next/document";

// _document is only rendered on the server, so event handlers like onClick cannot be used in this file.
// <Html>, <Head />, <Main /> and <NextScript /> are required for the page to be properly rendered.

export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

// the <Head /> component here is not the same as next/head.
// The <Head /> from next/document is used to add custom elements to the <head> tag of the page like meta tags, title, and more.
// Do not add application logic here or custom CSS.
// Leave this file as it is.
