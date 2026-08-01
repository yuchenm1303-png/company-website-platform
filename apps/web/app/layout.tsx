import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NEXORA｜产业数字化与综合服务",
    template: "%s｜NEXORA"
  },
  description: "连接企业品牌、数字化平台、微信服务与访客门禁的一体化企业门户。",
  robots: {
    index: false,
    follow: false
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
