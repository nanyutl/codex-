import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clarity · 待办清单",
  description: "一个简洁、专注的个人待办清单。",
  openGraph: {
    title: "Clarity · 待办清单",
    description: "今天，想完成什么？",
    images: [{ url: "/og.png", width: 1720, height: 941, alt: "Clarity 待办清单" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clarity · 待办清单",
    description: "今天，想完成什么？",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
