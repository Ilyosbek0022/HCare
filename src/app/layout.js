import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./components/ui/profile.css"
import "./components/ui/upgradecard.css"
import "./components/ui/options.css"
import "./components/ui/chatgpt.css"
import "./components/ui/tracker.css"
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Health App",
  description: "Health taracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
