import { Fraunces, Inter } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

// Fraunces for headings, Inter for body text.
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-headings" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Bushra — Designer & Developer",
  description: "Portfolio of Bushra, a graphic designer and front-end developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
