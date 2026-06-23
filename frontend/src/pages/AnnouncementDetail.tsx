import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { type Announcement } from "@/lib/mockData";
import { Calendar, ArrowLeft, Share2, MessageSquare, ChevronRight, Twitter, Linkedin, Link as LinkIcon, Send } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

const AnnouncementDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<Announcement | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Sayfa açıldığında en üste odaklan
    window.scrollTo(0, 0);
    
    fetch(`http://${window.location.hostname}:5001/api/announcements/${slug}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setItem(null);
        } else {
          setItem(data);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Haber detayı yüklenirken hata oluştu:", err);
        setIsLoading(false);
      });
  }, [slug]);

  // Sosyal medya paylaşım linkleri - Doğrudan bu sayfanın URL'sini kullanır
  const shareOnTwitter = () => {
    const url = window.location.href;
    const text = `${item?.title} - TechTopluluğu Haberleri`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    const url = window.location.href;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnWhatsApp = () => {
    const url = window.location.href;
    const text = `*${item?.title}*\n\nHaberi oku: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Haber bağlantısı kopyalandı! Artık paylaşabilirsiniz.");
  };

  if (isLoading) {
    return (
      <Layout>
        <section className="py-32 flex flex-col items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-muted-foreground mt-4 font-medium">Haber yükleniyor...</p>
        </section>
      </Layout>
    );
  }

  if (!item) {
    return (
      <Layout>
        <section className="py-32 flex flex-col items-center justify-center text-center min-h-[60vh]">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center text-muted-foreground mb-6">
            <MessageSquare className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold font-display text-foreground mb-4">Haber Bulunamadı</h1>
          <p className="text-muted-foreground mb-8 max-w-sm">Aradığınız haber mevcut değil veya taşınmış olabilir.</p>
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-bold transition-all hover:shadow-xl hover:shadow-primary/20">
            <ArrowLeft className="w-4 h-4" /> Ana Sayfaya Dön
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Header Section */}
        <section className="pt-32 pb-16 bg-background relative overflow-hidden border-b border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <ScrollReveal>
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Link to="/" className="text-xs font-black text-primary uppercase tracking-widest hover:underline">Haberler</Link>
                  <ChevronRight className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">{item.category}</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-[1.1] mb-6 tracking-tight">
                  {item.title}
                </h1>
              </ScrollReveal>
            </div>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
        </section>

        {/* Content Section */}
        <section className="py-20" id="haber-icerik">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
              
              <div className="space-y-12">
                {item.image && (
                  <ScrollReveal>
                    <div className="rounded-[3rem] overflow-hidden shadow-2xl border border-border/50 bg-muted aspect-video relative group">
                      <img 
                        src={item.image?.startsWith('http') ? item.image : `http://${window.location.hostname}:5001${item.image}`} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                    </div>
                  </ScrollReveal>
                )}

                <ScrollReveal>
                  <div className="bg-background rounded-[2.5rem] p-10 md:p-16 border border-border/50 shadow-sm relative">
                    <div className="prose prose-lg max-w-none prose-p:leading-relaxed prose-p:text-foreground/80">
                      <p className="text-2xl font-medium text-foreground leading-relaxed mb-10 border-l-4 border-primary pl-8 italic">
                        {item.summary}
                      </p>
                      <div className="whitespace-pre-line text-lg leading-[1.8]">
                        {item.content}
                      </div>
                    </div>

                    <div className="mt-16 pt-10 border-t border-border flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">TT</div>
                        <div>
                          <p className="text-sm font-bold">TechTopluluğu Ekibi</p>
                          <p className="text-xs text-muted-foreground">Yayın Kurulu</p>
                        </div>
                      </div>
                      <button onClick={copyLink} className="p-3 rounded-full bg-muted hover:bg-primary hover:text-white transition-all" title="Bağlantıyı Kopyala">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Sidebar */}
              <aside className="space-y-10">
                <ScrollReveal delay={0.2}>
                  <div className="bg-background rounded-[2rem] p-8 border border-border/50 sticky top-32 shadow-xl shadow-black/5">
                    <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 border-b border-border pb-4 text-primary">Paylaş</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={shareOnTwitter} className="flex items-center justify-center gap-2 px-4 py-4 bg-muted/50 hover:bg-[#1DA1F2] hover:text-white rounded-2xl text-[10px] font-black uppercase transition-all shadow-sm">
                        <Twitter className="w-4 h-4" /> Twitter
                      </button>
                      <button onClick={shareOnLinkedIn} className="flex items-center justify-center gap-2 px-4 py-4 bg-muted/50 hover:bg-[#0A66C2] hover:text-white rounded-2xl text-[10px] font-black uppercase transition-all shadow-sm">
                        <Linkedin className="w-4 h-4" /> LinkedIn
                      </button>
                      <button onClick={shareOnWhatsApp} className="flex items-center justify-center gap-2 px-4 py-4 bg-muted/50 hover:bg-[#25D366] hover:text-white rounded-2xl text-[10px] font-black uppercase transition-all shadow-sm">
                        <Send className="w-4 h-4" /> WhatsApp
                      </button>
                      <button onClick={copyLink} className="flex items-center justify-center gap-2 px-4 py-4 bg-muted/50 hover:bg-primary hover:text-white rounded-2xl text-[10px] font-black uppercase transition-all shadow-sm">
                        <LinkIcon className="w-4 h-4" /> Bağlantı
                      </button>
                    </div>

                    <div className="mt-10">
                      <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 border-b border-border pb-4">Yönlendirme</h4>
                      <Link to="/" className="group flex items-center gap-4 text-sm font-bold text-muted-foreground hover:text-primary transition-all p-2 hover:bg-primary/5 rounded-2xl">
                        <div className="p-3 rounded-xl bg-muted group-hover:bg-primary group-hover:text-white transition-all">
                          <ArrowLeft className="w-4 h-4" />
                        </div>
                        <span>Tüm Haberler</span>
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              </aside>

            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default AnnouncementDetail;
