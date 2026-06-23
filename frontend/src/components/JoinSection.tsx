import { useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";
import { UserPlus, Send, CheckCircle2, User, Mail, Phone, GraduationCap, MessageSquare } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const JoinSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    phone: "",
    department: "",
    message: ""
  });
  const [csrfToken, setCsrfToken] = useState("");

  useEffect(() => {
    fetch(`http://${window.location.hostname}:5001/api/csrf-token`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => setCsrfToken(data.csrfToken))
      .catch(err => console.error("CSRF Token alınamadı:", err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`http://${window.location.hostname}:5001/api/members/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ ...formData, _csrf: csrfToken })
      });

      const data = await res.json();

      if (res.ok) {
        setIsSuccess(true);
        toast({
          title: "Başvurunuz Alındı!",
          description: "Topluluğumuza gösterdiğiniz ilgi için teşekkürler. Sizinle en kısa sürede iletişime geçeceğiz.",
        });
        setFormData({ name: "", surname: "", email: "", phone: "", department: "", message: "" });
      } else {
        toast({
          title: "Hata",
          description: data.error || "Başvuru sırasında bir sorun oluştu.",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Bağlantı Hatası",
        description: "Sunucuya ulaşılamadı. Lütfen internet bağlantınızı kontrol edin.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-24 relative overflow-hidden" id="join">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border/50 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">

            {/* Left Side - Info */}
            <div className="lg:w-2/5 bg-primary p-10 md:p-16 text-primary-foreground relative overflow-hidden">
              <div className="relative z-10">
                <ScrollReveal>
                  <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-white text-[10px] font-black tracking-widest uppercase mb-6">Aramıza Katıl</span>
                  <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight mb-6">Geleceği Birlikte İnşa Edelim</h2>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed mb-10">
                    Teknoloji dünyasında fark yaratmak, yeni projeler geliştirmek ve global bir ağın parçası olmak için ilk adımı atın.
                  </p>

                  <ul className="space-y-6">
                    {[
                      { icon: CheckCircle2, text: "Projelerde aktif rol alma fırsatı" },
                      { icon: CheckCircle2, text: "Sektör liderleri ile network" },
                      { icon: CheckCircle2, text: "Workshop ve eğitimlere ücretsiz katılım" }
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-medium">
                        <item.icon className="w-5 h-5 text-white" />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </div>

              {/* Decorative circle */}
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full" />
            </div>

            {/* Right Side - Form */}
            <div className="lg:w-3/5 p-10 md:p-16 relative">
              {isSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3">Başvurunuz Alındı!</h3>
                  <p className="text-muted-foreground mb-8 max-w-xs">
                    Heyecanınıza ortak olduğumuz için mutluyuz. Ekibimiz en kısa sürede sizinle iletişime geçecek.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-sm font-bold text-primary hover:underline"
                  >
                    Yeni Başvuru Yap
                  </button>
                </div>
              ) : (
                <ScrollReveal>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <input type="hidden" name="_csrf" value={csrfToken} />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 flex items-center gap-2">
                          <User className="w-3 h-3" /> Adınız
                        </label>
                        <input
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 py-3.5 text-sm transition-all outline-none"
                          placeholder="Ahmet"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 flex items-center gap-2">
                          <User className="w-3 h-3" /> Soyadınız
                        </label>
                        <input
                          required
                          name="surname"
                          value={formData.surname}
                          onChange={handleChange}
                          className="w-full bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 py-3.5 text-sm transition-all outline-none"
                          placeholder="Yılmaz"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 flex items-center gap-2">
                          <Mail className="w-3 h-3" /> E-posta
                        </label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 py-3.5 text-sm transition-all outline-none"
                          placeholder="ahmet@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 flex items-center gap-2">
                          <Phone className="w-3 h-3" /> Telefon
                        </label>
                        <input
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 py-3.5 text-sm transition-all outline-none"
                          placeholder="05xx xxx xx xx"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 flex items-center gap-2">
                        <GraduationCap className="w-3 h-3" /> Bölüm / Sınıf
                      </label>
                      <input
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 py-3.5 text-sm transition-all outline-none"
                        placeholder="Yazılım Mühendisliği - 2. Sınıf"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1 flex items-center gap-2">
                        <MessageSquare className="w-3 h-3" /> Neden Bize Katılmak İstiyorsun?
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl px-5 py-3.5 text-sm transition-all outline-none resize-none"
                        placeholder="Hayallerinden ve hedeflerinden bahset..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:translate-y-0"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Başvuruyu Gönder <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </ScrollReveal>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;
