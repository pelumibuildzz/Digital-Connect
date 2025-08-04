import Footer from "@/components/footer";
import "./globals.css";
import Navbar from "@/components/navbar";

export const metadata = {
  title: "Digital Connect",
  description: "Nigeria's 1# Internet Service Provider",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="w-screen min-h-screen bg-primary text-white overflow-x-hidden">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
