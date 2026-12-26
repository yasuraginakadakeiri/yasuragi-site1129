import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "グループホーム やすらぎの家｜静岡市駿河区（中田・小鹿・三番町・敷地）",
  description: "静岡市駿河区にある障がい者グループホーム「やすらぎの家」。穏やかに、自分らしく暮らせる居場所を提供いたします。定員5名の少人数制で、きめ細やかなサポートを行っています。",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "グループホーム やすらぎの家",
  url: "https://yasuragihome.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning={true}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700&family=Zen+Maru+Gothic:wght@400;700&display=swap"
        />
      </head>
      <body className="font-m-plus-rounded antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}