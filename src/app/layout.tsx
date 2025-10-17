import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Piknic | Biz bilan bog‘laning",
  description: "Piknic kompaniyasi bilan bog‘lanish sahifasi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow mt-[70px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
