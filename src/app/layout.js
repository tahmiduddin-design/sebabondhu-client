import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "SebaBondhu | Social Development Events",
  description: "Community-driven social service and volunteering platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="forest">
      <body className={`${jakarta.className} min-h-screen flex flex-col bg-base-100 text-base-content`}>
        <Toaster position="top-right" />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}