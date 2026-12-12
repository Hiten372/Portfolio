import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html lang="en" className="scroll-smooth">
      <Head>
        <link rel="icon" href="/images/favicon-32x32.png" />
        <link
          rel="preload"
          href="/fonts/outfit.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
      (function () {
        try {
          var t = localStorage.getItem("theme");
          var dark =
            t === "dark" ||
            (!t && window.matchMedia("(prefers-color-scheme: dark)").matches);
          document.documentElement.classList.toggle("dark", dark);
        } catch (e) {}
      })();
    `,
          }}
        />
      </Head>
      <body className="relative overflow-x-hidden font-outfit leading-relaxed bg-[#fcfcfd] text-zinc-800 selection:bg-violet-500/20 selection:text-violet-600 dark:bg-darkTheme dark:text-zinc-100 transition-colors duration-300">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
