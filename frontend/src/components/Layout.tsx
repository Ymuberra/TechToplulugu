import { ReactNode, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { socket } from "../socket";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  useEffect(() => {
    // Ziyaretçiyi kaydet (IP ve süre kontrolü backend'de yapılıyor)
    fetch(`http://${window.location.hostname}:5001/api/log-visit`).catch(err => console.error("Ziyaret kaydı yapılamadı:", err));

    // Socket bağlantısı socket.ts üzerinden otomatik sağlanıyor.
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1" style={{ paddingTop: "var(--nav-height)" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
