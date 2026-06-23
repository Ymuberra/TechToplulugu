import { Link } from "react-router-dom";
import { Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const siteMap = [
    { title: "Keşfet", links: [{ label: "Ana Sayfa", path: "/" }, { label: "Galeri", path: "/galeri" }, { label: "Hakkımızda", path: "/hakkimizda" }] },
    { title: "Yönetim", links: [{ label: "Admin Girişi", path: "/admin/giris" }] },
  ];

  return (
    <footer className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1400&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,25%,8%)] via-[hsl(220,25%,8%,0.92)] to-[hsl(220,25%,8%,0.85)]" />

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center border border-white/10">
                <span style={{ fontFamily: "var(--font-logo)" }} className="text-3xl text-white tracking-wider">
                  TEC
                </span>
              </div>
              <span className="font-bold font-display text-3xl text-white tracking-tight">TechTopluluğu</span>
            </div>
            <p className="text-white/40 text-base leading-relaxed mb-6 font-medium">
              Teknoloji ve inovasyonu seven üniversite öğrencilerinin buluşma noktası.
            </p>
            <div className="flex items-center gap-2 text-base text-white/40">
              <Mail className="w-5 h-5" />
              <span>info@techtoplulugu.edu.tr</span>
            </div>
          </div>

          <div className="flex gap-20">
            {siteMap.map((section) => (
              <div key={section.title}>
                <h4 className="font-display font-bold text-sm uppercase tracking-[0.15em] mb-5 text-white/50">
                  {section.title}
                </h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.path} className="text-base text-white/70 hover:text-white transition-colors flex items-center gap-1.5 group font-medium">
                        {link.label}
                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="container mx-auto px-4 py-5 text-center text-xs text-white/25 font-medium">
          © 2026 TechTopluluğu — Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
