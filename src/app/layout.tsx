import { AntdRegistry } from "@ant-design/nextjs-registry";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "antd/dist/reset.css";
import "../App.css";
import "../index.css";
import "../utilities.css";
import { profile } from "../data/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.summary,
  icons: {
    icon: "/hat-girl.png",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  );
}

export default RootLayout;
