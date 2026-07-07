import type { Metadata } from "next";
import "../globals.css";
import ReduxProvider from "../providers/reduxProvider";
import CommonHeaderPage from "./commonHeader/header";
import SideBarMenuPage from "./sidebarMenu/page";

export const metadata: Metadata = {
  title: "AI World",
  description: "AI World Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="h-screen overflow-hidden">
        <ReduxProvider>
          <div className="flex flex-col h-screen">
            <CommonHeaderPage />

            <div className="flex flex-1 overflow-hidden">
              <SideBarMenuPage />

              <main className="flex-1 p-6 overflow-auto bg-slate-100">
                {children}
              </main>
            </div>
          </div>
        </ReduxProvider>
      </body>
    </html>
  );
}
