// In this page, I'll focus on localization.

import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";

export default function TermsAndConditions() {
  const router = useRouter();

  // Based on the locals provided in the next.config.js, the router contains 'locale' (the current locale), 'locales' (all available locales), and 'defaultLocale'.
  // console.log(router);

  // The default locale can be omitted in the URL.

  function changeAndSaveLocale(locale: string) {
    // Save the locale in a cookie so that it can be used when the user visits the site again.
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000;`;
    router.push(router.pathname, undefined, { locale });
  }

  function translate(en: string, ar: string, fr: string) {
    switch (router.locale) {
      case "en":
        return en;
      case "ar":
        return ar;
      case "fr":
        return fr;
      default:
        return en;
    }
  }

  return (
    <>
      <Head>
        <title>{translate("Terms and Conditions", "البنود والشروط", "Termes et Conditions")}</title>
      </Head>

      <div>
        <main>
          <h1>{translate("Terms and Conditions", "البنود والشروط", "Termes et Conditions")}</h1>
          <p>
            {translate("These are the terms and conditions.", "هذه هي البنود والشروط.", "Ce sont les termes et conditions.")}
          </p>
        </main>

        <hr />

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "250px" }}>
          {/* Transition between locales using Link component */}
          <Link href={router.pathname} locale="en">
            Change Language to English
          </Link>
          <Link href={router.pathname} locale="ar">
            Change Language to Arabic
          </Link>
          <Link href={router.pathname} locale="fr">
            Change Language to French
          </Link>

          {/* Transition between locales programmatically using router.push */}
          <button onClick={() => router.push(router.pathname, undefined, { locale: "en" })}>
            Change Language to English
          </button>
          <button onClick={() => router.push(router.pathname, undefined, { locale: "ar" })}>
            Change Language to Arabic
          </button>
          <button onClick={() => router.push(router.pathname, undefined, { locale: "fr" })}>
            Change Language to French
          </button>

          {/* If you have a href that already includes the locale you can opt-out of automatically handling the locale prefixing */}
          <Link href="/en/terms-and-conditions" locale={false}>
            To /en/terms-and-conditions
          </Link>
          <Link href="/ar/terms-and-conditions" locale={false}>
            To /ar/terms-and-conditions
          </Link>
          <Link href="/fr/terms-and-conditions" locale={false}>
            To /fr/terms-and-conditions
          </Link>

          {/* Change locale and save it in a cookie */}
          <button onClick={() => changeAndSaveLocale("en")}>Change and Save Language to English</button>
          <button onClick={() => changeAndSaveLocale("ar")}>Change and Save Language to Arabic</button>
          <button onClick={() => changeAndSaveLocale("fr")}>Change and Save Language to French</button>
        </div>
      </div>
    </>
  );
}

// To change just the locale and maintain all other route information including query parameters
// const { pathname, query } = router;
// router.push({ pathname, query }, undefined, { locale: 'ar' });
