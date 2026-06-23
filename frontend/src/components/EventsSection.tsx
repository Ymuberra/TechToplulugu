import { useState, useEffect } from "react";
import { type Event } from "@/lib/mockData";
import { Calendar, Clock, MapPin, Users, ArrowRight, CalendarDays, Bookmark, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ScrollReveal from "./ScrollReveal";

const EventCard = ({ event, index, onRegistrationClick }: { event: Event; index: number; onRegistrationClick: (event: Event) => void }) => {
  const eventDate = new Date(event.date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleDateString('tr-TR', { month: 'short' }).toUpperCase();

  return (
    <ScrollReveal delay={index * 0.1}>
      <div className="group relative bg-background/80 backdrop-blur-md rounded-[3rem] border border-white/20 overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] hover:-translate-y-3 h-full flex flex-col">
        <div className="absolute top-8 left-8 z-20 flex flex-col items-center justify-center w-16 h-20 bg-primary text-white rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
          <span className="text-2xl font-black leading-none">{day}</span>
          <span className="text-[10px] font-black uppercase tracking-widest opacity-80 mt-1">{month}</span>
        </div>

        {event.image && (
          <div className="aspect-[16/9] overflow-hidden relative">
            <img
              src={event.image?.startsWith('http') ? event.image : `http://${window.location.hostname}:5001${event.image}`}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
            {event.isPast && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-md">
                <span className="bg-white/10 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest border border-white/20">Etkinlik Arşivi</span>
              </div>
            )}
          </div>
        )}

        <div className="p-10 pt-8 flex flex-col flex-grow">
          <h3 className="font-display font-bold text-2xl text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">{event.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8 line-clamp-3 font-medium opacity-90">{event.description}</p>

          <div className="grid grid-cols-2 gap-6 mb-8 pt-6 border-t border-border/50">
            <div className="flex items-center gap-3 text-xs font-bold text-foreground/70">
              <Clock className="w-4 h-4 text-primary" /> {event.time}
            </div>
            <div className="flex items-center gap-3 text-xs font-bold text-foreground/70">
              <Users className="w-4 h-4 text-primary" /> {event.attendees} Katılımcı
            </div>
          </div>

          <div className="mt-auto">
            {!event.isPast ? (
              <button onClick={() => onRegistrationClick(event)} className="w-full bg-primary text-primary-foreground font-black py-5 rounded-[1.5rem] shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-[0.2em]">
                HEMEN KAYDOL <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button className="w-full bg-muted text-muted-foreground font-black py-5 rounded-[1.5rem] cursor-not-allowed opacity-50 uppercase text-xs tracking-widest">
                ETKİNLİK KAPANDI
              </button>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

const EventsSection = () => {
  const [eventsList, setEventsList] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({ name: "", surname: "", email: "", phone: "", school: "", department: "" });
  const [csrfToken, setCsrfToken] = useState("");

  useEffect(() => {
    // Cache-buster (?t=...) ekleyerek her seferinde güncel token alıyoruz
    fetch(`http://${window.location.hostname}:5001/api/csrf-token?t=${Date.now()}`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => setCsrfToken(data.csrfToken))
      .catch(err => console.error("CSRF Token alınamadı:", err));
  }, []);

  useEffect(() => {
    fetch(`http://${window.location.hostname}:5001/api/events`)
      .then(res => res.json())
      .then(data => {
        const mappedData = data.map((item: any) => ({
          ...item,
          isPast: item.is_past === 1 || item.is_past === true,
          registrationLink: item.registration_link
        }));
        setEventsList(mappedData);
        setIsLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csrfToken) {
      alert("Güvenlik anahtarı alınamadı, lütfen sayfayı yenileyin.");
      return;
    }

    try {
      const response = await fetch(`http://${window.location.hostname}:5001/api/events/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({
          event_id: selectedEvent?.id,
          event_title: selectedEvent?.title,
          ...formData,
          _csrf: csrfToken
        })
      });

      const result = await response.json();

      if (response.ok) {
        alert("Etkinliğe başarıyla kaydoldunuz! ✅");
        setIsRegistrationOpen(false);
        setFormData({ name: "", surname: "", email: "", phone: "", school: "", department: "" });
      } else {
        alert(result.error || "Kayıt sırasında bir hata oluştu.");
      }
    } catch (err) {
      alert("Sunucuya bağlanılamadı.");
    }
  };

  const upcoming = eventsList.filter((e) => !e.isPast);
  const past = eventsList.filter((e) => e.isPast);

  return (
    <section className="py-32 relative overflow-hidden bg-[#0A0C10]">
      <div className="absolute inset-0 z-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-8">Gelecek <span className="text-primary">Programlarımız</span></h2>
          </div>
        </ScrollReveal>

        <Tabs defaultValue="upcoming" className="w-full">
          <div className="flex justify-center mb-20">
            <TabsList className="bg-white/5 p-2 rounded-[3rem] border border-white/10 h-auto gap-3 backdrop-blur-xl">
              <TabsTrigger value="upcoming" className="px-12 py-5 rounded-[2.5rem] data-[state=active]:bg-primary data-[state=active]:text-white font-black text-xs uppercase tracking-[0.2em]">GELECEK</TabsTrigger>
              <TabsTrigger value="past" className="px-12 py-5 rounded-[2.5rem] data-[state=active]:bg-white/10 data-[state=active]:text-white font-black text-xs uppercase tracking-[0.2em]">GEÇMİŞ</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="upcoming">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {upcoming.length > 0 ? (
                upcoming.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} onRegistrationClick={(ev) => { setSelectedEvent(ev); setIsRegistrationOpen(true); }} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-white/50 font-bold uppercase tracking-widest">Yakında etkinlik bulunmuyor.</div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="past">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {past.length > 0 ? (
                past.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} onRegistrationClick={() => { }} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-white/50 font-bold uppercase tracking-widest">Arşivlenmiş etkinlik yok.</div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <Dialog open={isRegistrationOpen} onOpenChange={setIsRegistrationOpen}>
          <DialogContent className="sm:max-w-[600px] rounded-[2rem] p-10 bg-background border border-white/10 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
            <DialogHeader>
              <DialogTitle className="text-3xl font-display font-bold text-foreground mb-2">{selectedEvent?.title}</DialogTitle>
              <p className="text-muted-foreground text-sm font-medium mb-8">Etkinlik kaydınızı tamamlamak için bilgileri doldurun.</p>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">

              <input type="hidden" name="_csrf" value={csrfToken} />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Ad</Label>
                  <Input className="bg-muted/50 border-none h-14 rounded-xl font-medium" placeholder="Örn: Ali" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Soyad</Label>
                  <Input className="bg-muted/50 border-none h-14 rounded-xl font-medium" placeholder="Örn: Veli" value={formData.surname} onChange={(e) => setFormData({ ...formData, surname: e.target.value })} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">E-posta Adresi</Label>
                <Input className="bg-muted/50 border-none h-14 rounded-xl font-medium" type="email" placeholder="ali.veli@gmail.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Telefon Numarası</Label>
                <Input className="bg-muted/50 border-none h-14 rounded-xl font-medium" type="tel" placeholder="05XX XXX XX XX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Üniversite</Label>
                  <Input className="bg-muted/50 border-none h-14 rounded-xl font-medium" placeholder="Örn: Samsun Üni." value={formData.school} onChange={(e) => setFormData({ ...formData, school: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Bölüm</Label>
                  <Input className="bg-muted/50 border-none h-14 rounded-xl font-medium" placeholder="Örn: Yazılım Müh." value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} required />
                </div>
              </div>

              <button type="submit" className="w-full bg-primary text-primary-foreground font-black py-6 rounded-2xl shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase text-xs tracking-[0.3em] mt-8">
                KAYDI TAMAMLA
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default EventsSection;
