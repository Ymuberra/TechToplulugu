import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Target, Lightbulb, Users, Award, Code, Calendar, Trophy, Linkedin, Twitter } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const values = [
  { icon: Target, title: "Misyon", desc: "Teknoloji alanında bilgi üretmek ve paylaşmak, öğrencilerin mesleki gelişimlerine katkıda bulunmak." },
  { icon: Lightbulb, title: "Vizyon", desc: "Türkiye'nin en yenilikçi ve aktif üniversite teknoloji topluluğu olmak." },
  { icon: Users, title: "Topluluk", desc: "Farklı bölümlerden öğrencileri ortak bir tutkuyla bir araya getiriyoruz." },
  { icon: Award, title: "Başarılar", desc: "Ulusal ve uluslararası yarışmalarda elde ettiğimiz derecelerle gurur duyuyoruz." },
];

const stats = [
  { value: "300+", label: "Aktif Üye", icon: Users },
  { value: "10+", label: "Etkinlik", icon: Calendar },
  { value: "10+", label: "Proje", icon: Code },
  { value: "12", label: "Ödül", icon: Trophy },
];

const About = () => {
  const [boardMembers, setBoardMembers] = useState<any[]>([]);
  const [timeline, setTimeline] = useState<any[]>([]);

  useEffect(() => {
    const host = window.location.hostname;
    fetch(`http://${host}:5001/api/board`)
      .then(res => res.json())
      .then(data => setBoardMembers(data))
      .catch(err => console.error("Yönetim kurulu alınamadı", err));

    fetch(`http://${host}:5001/api/achievements`)
      .then(res => res.json())
      .then(data => {
        const sortedData = data.sort((a: any, b: any) => parseInt(a.year) - parseInt(b.year));
        setTimeline(sortedData);
      })
      .catch(err => console.error("Başarılar alınamadı", err));
  }, []);

  const isPresident = (role: string) => {
    const r = role.toLowerCase().trim();
    return (r === 'başkan' || r === 'topluluk başkanı' || r === 'president') && !r.includes('yardımcısı');
  };

  const isVicePresident = (role: string) => {
    const r = role.toLowerCase();
    return r.includes('yardımcısı') || r.includes('vice president');
  };

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }} />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="badge-glow mb-6 inline-block">🎓 Hakkımızda</span>
          </motion.div>
          <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-display tracking-tight mb-6">
            Teknolojiyi Birlikte <span className="text-primary">Keşfediyoruz</span>
          </motion.h1>
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            2018'den bu yana üniversitemizin en aktif teknoloji topluluğu olarak workshop'lar, hackathon'lar ve projelerle geleceğin mühendislerini yetiştiriyoruz.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.08}>
                <div className="card-elevated p-6 text-center">
                  <stat.icon className="w-6 h-6 mx-auto mb-3 text-primary" />
                  <div className="text-3xl md:text-4xl font-bold font-display text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title">Değerlerimiz</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="card-elevated p-8 text-center h-full group">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* BAŞARILARIMIZ (Kartlı Görünüm) */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="section-title">Başarılarımız</h2>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-lg">Önemli ödüllerimiz, derecelerimiz ve kurumsal sertifikalarımız.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {timeline.slice().reverse().map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.1}>
                <div className="card-elevated p-8 h-full group hover:border-primary/20 transition-all border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <Trophy className="w-8 h-8 text-primary p-1.5 bg-primary/10 rounded-lg" />
                    <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">{item.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* YOLCULUĞUMUZ (Timeline Görünümü) */}
      <section className="py-24 bg-background overflow-hidden border-t border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground">Yolculuğumuz</h2>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Kuruluşumuzdan bugüne önemli dönüm noktaları.</p>
            </div>
          </ScrollReveal>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
            {timeline.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.08}>
                <div className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-2 z-10 ring-4 ring-background" />
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left md:ml-auto'}`}>
                    <span className="text-primary font-display font-bold text-lg">{item.year}</span>
                    <h3 className="font-display font-bold text-xl text-foreground mt-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground">Yönetim Kurulu</h2>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-lg">Topluluğumuzu ileriye taşıyan ekibimiz.</p>
            </div>
          </ScrollReveal>

          <div className="max-w-6xl mx-auto">
            {/* 1. BAŞKAN */}
            <div className="flex justify-center mb-12">
              {boardMembers.filter(m => isPresident(m.role)).map((member) => (
                <ScrollReveal key={member.id}>
                  <div className="w-64 md:w-72 card-elevated overflow-hidden group border-2 border-primary/20">
                    <div className="aspect-[4/5] overflow-hidden relative">
                      <img 
                        src={member.image?.startsWith('http') ? member.image : `http://${window.location.hostname}:5001${member.image || '/Baskan.jpeg'}`} 
                        alt={member.name} 
                        className="w-full h-full object-cover" 
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        {member.linkedin && <a href={member.linkedin} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white"><Linkedin className="w-4 h-4" /></a>}
                        {member.twitter && <a href={member.twitter} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white"><Twitter className="w-4 h-4" /></a>}
                      </div>
                    </div>
                    <div className="p-5 text-center bg-primary/5">
                      <h3 className="font-display font-bold text-lg text-foreground">{member.name}</h3>
                      <p className="text-xs font-bold text-primary uppercase mt-1">{member.role}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* 2. YARDIMCILAR */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {boardMembers.filter(m => isVicePresident(m.role)).map((member, i) => (
                <ScrollReveal key={member.id} delay={i * 0.1}>
                  <div className="w-56 card-elevated overflow-hidden group">
                    <div className="aspect-[4/5] overflow-hidden relative">
                      <img 
                        src={member.image?.startsWith('http') ? member.image : `http://${window.location.hostname}:5001${member.image || '/Baskan.jpeg'}`} 
                        alt={member.name} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="font-display font-bold text-base text-foreground">{member.name}</h3>
                      <p className="text-xs font-semibold text-primary mt-1">{member.role}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* 3. SEVİYE: DİĞERLERİ */}
            <div className="flex flex-wrap justify-center gap-6">
              {boardMembers.filter(m => !isPresident(m.role) && !isVicePresident(m.role)).map((member, i) => (
                <ScrollReveal key={member.id} delay={i * 0.05}>
                  <div className="w-44 md:w-52 card-elevated overflow-hidden group shadow-sm border border-border/50">
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={member.image?.startsWith('http') ? member.image : `http://${window.location.hostname}:5001${member.image || '/Baskan.jpeg'}`} 
                        alt={member.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" 
                      />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="font-display font-bold text-sm text-foreground truncate">{member.name}</h3>
                      <p className="text-[10px] text-muted-foreground mt-1 truncate uppercase tracking-wider">{member.role}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
