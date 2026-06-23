import { ArrowRight, Calendar, Users, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="badge-glow mb-10 mx-auto w-fit">
              🚀 2026 Bahar Dönemi Etkinlikleri Başladı
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-8 font-display tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Teknolojiyle
            <br />
            Geleceği{" "}
            <span className="text-primary">İnşa Et</span>
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-white/60 mb-6 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Üniversitemizin en aktif teknoloji topluluğuna katıl. Workshop'lar, hackathon'lar ve networking etkinlikleriyle kendini geliştir.
          </motion.p>

          <motion.p
            className="text-sm md:text-base text-white/40 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
          >
            Yazılım geliştirme, yapay zeka, siber güvenlik, bulut bilişim ve daha birçok alanda düzenlediğimiz etkinliklerle
            geleceğin teknolojilerini birlikte keşfediyoruz.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button size="lg" className="gap-2 font-semibold rounded-xl text-base px-8 h-13" asChild>
              <Link to="/galeri">
                Keşfet <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 rounded-xl text-base px-8 h-13 border-white/20 bg-transparent text-white/70 hover:bg-white/10 hover:text-white backdrop-blur-sm" asChild>
              <Link to="/hakkimizda">Hakkımızda</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {[
              { icon: Users, value: "300+", label: "Aktif Üye" },
              { icon: Calendar, value: "10+", label: "Etkinlik" },
              { icon: Code, value: "10+", label: "Proje" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className="text-3xl font-bold text-white font-display">{stat.value}</div>
                <div className="text-xs text-white/40 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
