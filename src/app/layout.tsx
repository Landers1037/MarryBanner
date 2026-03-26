import type { Metadata } from "next";
import "./globals.css";

/**
 * 页面元数据
 */
export const metadata: Metadata = {
  title: "Marry Me 💍",
  description: "A romantic proposal",
};

/**
 * 根布局组件
 * @param children 子组件
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-dancing">{children}</body>
    </html>
  );
}
