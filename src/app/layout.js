import { Inter_Tight } from "next/font/google";
import "./globals.css";
import Light from "@/components/Light";
import SiteHeader from "@/components/SiteHeader";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vihas Sanchith — Software Engineer",
  description:
    "Portfolio of M. Vihas Sanchith, a Software Engineering undergraduate building intuitive, UX-focused software.",
};

export const viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={interTight.variable}>
      <body>
        <noscript>
          <style>{".rv,.fr .de,.field li,.band li{opacity:1!important;transform:none!important;filter:none!important}"}</style>
        </noscript>
        <Light />
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
