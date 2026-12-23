import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import "../style.css";
import { copy, locales, siteName, type Route } from "@/content/portfolio";
import Header from "@/components/Header";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: { default: siteName, template: `%s — ${siteName}` },
    description: copy[locale]?.intro,
  };
}

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  return (
    <html
      data-scroll-behavior="smooth"
      lang={locale === "zh" ? "zh-CN" : "en"}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              if (localStorage.getItem("ain.theme") === "dark") document.documentElement.dataset.theme = "dark";
              if (/^[/](zh|en)[/]?$/.test(location.pathname) && !location.hash &&
                  !sessionStorage.getItem("ain.seen") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
                document.documentElement.dataset.intro = "pending";
              }
            } catch {}`,
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          {copy[locale].skip}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
