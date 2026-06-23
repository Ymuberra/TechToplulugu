import { useState, useEffect } from "react";
import { type Announcement } from "@/lib/mockData";
import { Calendar, ArrowRight, Bell, Zap, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";

const AnnouncementSection = () => {
  const [announcementsList, setAnnouncementsList] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`http://${window.location.hostname}:5001/api/announcements`)
      .then(res => res.json())
      .then(data => {
        setAnnouncementsList(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Duyurular yüklenirken hata oluştu:", err);
        setIsLoading(false);
      });
  }, []);

  return (
    <section className="py-32 bg-muted/20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
                <Bell className="w-3 h-3" /> Haber Merkezi
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight tracking-tight">Son Haberler & <br/> Duyurular</h2>
              <div className="w-24 h-1.5 bg-primary mt-6 rounded-full" />
            </div>
            <p className="text-muted-foreground text-sm max-w-sm">
              Topluluğumuzdaki en güncel gelişmelerden, eğitimlerden ve önemli kararlardan haberdar olun.
            </p>
          </div>
        </ScrollReveal>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-[400px] bg-muted animate-pulse rounded-[2.5rem]" />
            ))}
          </div>
        ) : announcementsList.length === 0 ? (
          <div className="text-center py-20 bg-background/50 rounded-[2.5rem] border-2 border-dashed border-border">
            <p className="text-muted-foreground font-medium">Henüz bir duyuru paylaşılmadı.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {announcementsList.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 0.1}>
                <article className="group h-full bg-background border border-border/50 rounded-[2.5rem] overflow-hidden flex flex-col transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-2">
                  {/* Category & Icon */}
                  <div className="p-8 pb-0 flex justify-between items-start">
                    <div className={`p-4 rounded-3xl ${
                      item.category === 'Eğitim' ? 'bg-purple-500/10 text-purple-500' :
                      item.category === 'Haber' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-primary/10 text-primary'
                    }`}>
                      {item.category === 'Eğitim' ? <BookOpen className="w-6 h-6" /> :
                       item.category === 'Haber' ? <Zap className="w-6 h-6" /> :
                       <Bell className="w-6 h-6" />}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground bg-muted/30 px-3 py-1 rounded-full uppercase tracking-wider">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.created_at || item.date).toLocaleDateString("tr-TR")}
                    </div>
                  </div>

                  <div className="p-8 pt-6 flex flex-col flex-grow">
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">{item.category}</span>
                    <h3 className="font-display font-bold text-xl text-foreground mb-4 group-hover:text-primary transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow line-clamp-3">
                      {item.summary || item.content}
                    </p>
                    
                    <div className="pt-6 border-t border-border/50">
                      <Link
                        to={`/haberler/${item.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-foreground group-hover:text-primary transition-all"
                      >
                        Haberin Tamamı <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AnnouncementSection;
