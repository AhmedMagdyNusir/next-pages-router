import Nav from "@/components/nav";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter();

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"}>
      <Nav />
      <Component {...pageProps} />
    </div>
  );
}

// The 'Component' prop is the active page, so whenever you navigate between routes, 'Component' will change to the new active page.
// Therefore, any props you send to 'Component' will be received by the page.

// For example, if you return <Component {...pageProps} test="hello" /> from the App component,
// The Home page (and all other pages) will receive the test prop with the value of "hello.

// The 'pageProps' prop is the initial props that were preloaded for your page by one of the data fetching methods, otherwise it's an empty object.
// Data fetching methods are getServerSideProps, getStaticProps, and getInitialProps.
