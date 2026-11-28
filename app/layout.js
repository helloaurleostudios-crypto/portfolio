import "./globals.css";

export const metadata = {
  title: "Manav Verma | Web Developer",
  description: "Web developer building Shopify storefronts, responsive websites and business web tools.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
