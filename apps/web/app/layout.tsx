import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "企业名称｜创新技术与综合服务",
    template: "%s｜企业名称"
  },
  description: "面向产业客户提供专业、可靠、持续创新的产品与综合服务。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
