import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Plus, Megaphone, Calendar, Shield, Pencil, Trash2, Image as ImageIcon, Users, Trophy, Globe, UserCheck, Eye, Lock, FileCode, ExternalLink, Search } from "lucide-react";
import { socket } from "@/socket";

const AdminPanel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [role, setRole] = useState<string | null>(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [rolesList] = useState(["user", "admin"]); // Roller listesi (Combo box için)

  // Announcement form
  const [annTitle, setAnnTitle] = useState("");
  const [annSummary, setAnnSummary] = useState("");
  const [annCategory, setAnnCategory] = useState("");
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [announcementsList, setAnnouncementsList] = useState<any[]>([]);

  // Event form
  const [evtTitle, setEvtTitle] = useState("");
  const [evtDesc, setEvtDesc] = useState("");
  const [evtDate, setEvtDate] = useState("");
  const [evtTime, setEvtTime] = useState("");
  const [evtLocation, setEvtLocation] = useState("");
  const [evtFile, setEvtFile] = useState<File | null>(null);
  const [evtRegLink, setEvtRegLink] = useState("");
  const [evtIsPast, setEvtIsPast] = useState(false);
  const [editingEvtId, setEditingEvtId] = useState<string | null>(null);
  const [eventsList, setEventsList] = useState<any[]>([]);

  // Gallery form
  const [galImageUrl, setGalImageUrl] = useState("");
  const [galAltText, setGalAltText] = useState("");
  const [galCategory, setGalCategory] = useState("");
  const [galFiles, setGalFiles] = useState<FileList | null>(null);
  const [galleryList, setGalleryList] = useState<any[]>([]);

  // Members list
  const [membersList, setMembersList] = useState<any[]>([]);
  
  // Event registrations
  const [eventRegistrations, setEventRegistrations] = useState<any[]>([]);

  // Achievement form
  const [achYear, setAchYear] = useState("");
  const [achTitle, setAchTitle] = useState("");
  const [achDesc, setAchDesc] = useState("");
  const [editingAchId, setEditingAchId] = useState<string | null>(null);
  const [achievementsList, setAchievementsList] = useState<any[]>([]);

  // Board Member form
  const [boardName, setBoardName] = useState("");
  const [boardRole, setBoardRole] = useState("");
  const [boardLinkedin, setBoardLinkedin] = useState("");
  const [boardTwitter, setBoardTwitter] = useState("");
  const [boardFile, setBoardFile] = useState<File | null>(null);
  const [editingBoardId, setEditingBoardId] = useState<string | null>(null);
  const [boardList, setBoardList] = useState<any[]>([]);

  // Stats
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [totalMembersCount, setTotalMembersCount] = useState(0);
  const [onlineUsers, setOnlineUsers] = useState(1);

  const fetchLists = async () => {
    try {
      const annRes = await fetch(`http://${window.location.hostname}:5001/api/announcements`);
      const evtsRes = await fetch(`http://${window.location.hostname}:5001/api/events`);
      const galRes = await fetch(`http://${window.location.hostname}:5001/api/gallery`);
      const memRes = await fetch(`http://${window.location.hostname}:5001/api/members`);
      const regRes = await fetch(`http://${window.location.hostname}:5001/api/events/registrations`);
      const achRes = await fetch(`http://${window.location.hostname}:5001/api/achievements`);
      const brdRes = await fetch(`http://${window.location.hostname}:5001/api/board`);
      const statsRes = await fetch(`http://${window.location.hostname}:5001/api/stats`);
      
      setAnnouncementsList(await annRes.json());
      setEventsList(await evtsRes.json());
      setGalleryList(await galRes.json());
      const members = await memRes.json();
      setMembersList(members);
      setEventRegistrations(await regRes.json());
      setAchievementsList(await achRes.json());
      setBoardList(await brdRes.json());

      const stats = await statsRes.json();
      setTotalVisitors(stats.total_visitors || 0);
      setTotalMembersCount(300 + members.length);
    } catch(err) {
      console.error("Listeler alınamadı", err);
    }
  };

  useEffect(() => {
    const isAdminLoggedIn = localStorage.getItem("portal_admin");
    const userRole = localStorage.getItem("portal_role");

    if (!isAdminLoggedIn || userRole !== 'admin') {
      toast({ title: "Yetkisiz Erişim", description: "Bu sayfaya sadece yöneticiler girebilir.", variant: "destructive" });
      navigate("/admin/giris");
      return;
    }
    setRole(userRole);
    
    // CSRF Token Al
    fetch(`http://${window.location.hostname}:5001/api/csrf-token`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => setCsrfToken(data.csrfToken));

    fetchLists();
    const interval = setInterval(fetchLists, 15000);

    socket.on("onlineCount", (count) => setOnlineUsers(count));
    
    return () => { 
      socket.off("onlineCount"); 
      clearInterval(interval);
    };
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("portal_admin");
    localStorage.removeItem("portal_role");
    navigate("/admin/giris");
  };

  const handleAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title: annTitle, summary: annSummary, category: annCategory };
    
    try {
      const isPut = !!editingAnnId;
      const url = isPut ? `http://${window.location.hostname}:5001/api/announcements/${editingAnnId}` : `http://${window.location.hostname}:5001/api/announcements`;
      const res = await fetch(url, {
        method: isPut ? 'PUT' : 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ ...payload, _csrf: csrfToken })
      });
      const result = await res.json();
      
      if(result.success) {
        toast({ title: isPut ? "Duyuru güncellendi!" : "Duyuru eklendi!" });
        setAnnTitle(""); setAnnSummary(""); setAnnCategory(""); setEditingAnnId(null);
        fetchLists();
      } else {
        toast({ title: "Hata oluştu", variant: "destructive" });
      }
    } catch(err) {
      toast({ title: "Bağlantı Hatası", variant: "destructive" });
    }
  };

  const handleDeleteAnn = async (id: string) => {
    if(!window.confirm("Bu duyuruyu silmek istediğinize emin misiniz?")) return;
    try {
      await fetch(`http://${window.location.hostname}:5001/api/announcements/${id}`, { 
        method: 'DELETE',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include'
      });
      toast({ title: "Duyuru silindi!" });
      fetchLists();
    } catch(err) {
      toast({ title: "Hata", variant: "destructive" });
    }
  };

  const loadAnnIntoForm = (ann: any) => {
    setAnnTitle(ann.title);
    setAnnSummary(ann.summary);
    setAnnCategory(ann.category);
    setEditingAnnId(ann.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Değişkenlerin mevcut olduğundan emin olalım (ReferenceError önlemi)
    const currentTitle = evtTitle || "";
    const currentDesc = evtDesc || "";
    const currentDate = evtDate || "";
    const currentTime = evtTime || "00:00";
    const currentLocation = evtLocation || "";
    const currentRegLink = evtRegLink || "";
    const currentIsPast = evtIsPast ? "1" : "0";

    const formData = new FormData();
    formData.append("title", currentTitle);
    formData.append("description", currentDesc);
    formData.append("date", currentDate);
    formData.append("time", currentTime);
    formData.append("location", currentLocation);
    formData.append("registration_link", currentRegLink);
    formData.append("is_past", editingEvtId ? currentIsPast : "0");
    
    if (evtFile) {
      formData.append("image", evtFile);
    }
    
    try {
      const isPut = !!editingEvtId;
      const url = isPut ? `http://${window.location.hostname}:5001/api/events/${editingEvtId}` : `http://${window.location.hostname}:5001/api/events`;
      
      const res = await fetch(url, {
        method: isPut ? 'PUT' : 'POST',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include',
        body: formData
      });
      
      const result = await res.json();
      
      if(result.success) {
        toast({ title: isPut ? "Etkinlik güncellendi!" : "Etkinlik eklendi!" });
        setEvtTitle(""); setEvtDesc(""); setEvtDate(""); setEvtTime(""); setEvtLocation(""); 
        setEvtRegLink(""); setEvtIsPast(false); setEvtFile(null); setEditingEvtId(null);
        fetchLists();
      } else {
        toast({ title: result.error || "Hata oluştu", variant: "destructive" });
      }
    } catch(err: any) {
      console.error("Hata Detayı:", err);
      toast({ 
        title: "İşlem Başarısız", 
        description: "Sunucuya bağlanılamadı veya bir hata oluştu. Lütfen bağlantınızı kontrol edin.", 
        variant: "destructive" 
      });
    }
  };

  const handleDeleteEvt = async (id: string) => {
    if(!window.confirm("Bu etkinliği silmek istediğinize emin misiniz? Tüm kayıtlar da silinecektir!")) return;
    try {
      await fetch(`http://${window.location.hostname}:5001/api/events/${id}`, { 
        method: 'DELETE',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include'
      });
      toast({ title: "Etkinlik silindi!" });
      fetchLists();
    } catch(err) {
      toast({ title: "Hata", variant: "destructive" });
    }
  };

  const loadEvtIntoForm = (evt: any) => {
    setEvtTitle(evt.title);
    setEvtDesc(evt.description);
    setEvtDate(evt.date ? evt.date.split('T')[0] : '');
    setEvtTime(evt.time || '');
    setEvtLocation(evt.location);
    setEvtRegLink(evt.registration_link || "");
    setEvtIsPast(evt.is_past === 1);
    setEditingEvtId(evt.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append("alt_text", galAltText);
    formData.append("category", galCategory);
    formData.append("event_title", galCategory); // Gruplama için başlığı da ekliyoruz
    
    if (galFiles && galFiles.length > 0) {
      for (let i = 0; i < galFiles.length; i++) {
        formData.append("images", galFiles[i]);
      }
    } else {
      toast({ title: "Lütfen en az bir dosya seçin", variant: "destructive" });
      return;
    }

    try {
      const res = await fetch(`http://${window.location.hostname}:5001/api/gallery`, {
        method: 'POST',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include',
        body: formData
      });
      const result = await res.json();
      if(result.success) {
        toast({ title: "Görseller başarıyla eklendi!" });
        setGalImageUrl(""); setGalAltText(""); setGalCategory(""); setGalFiles(null);
        fetchLists();
      } else {
        toast({ 
          title: "İşlem Başarısız", 
          description: result.error || "Sunucu tarafında bir sorun oluştu.",
          variant: "destructive" 
        });
      }
    } catch(err) {
      toast({ title: "Bağlantı Hatası", variant: "destructive" });
    }
  };

  // Gruplanmış Galeri Listesi
  const groupedGallery = galleryList.reduce((acc: any, img: any) => {
    const key = img.category || "Genel";
    if (!acc[key]) acc[key] = [];
    acc[key].push(img);
    return acc;
  }, {});

  const handleDeleteGal = async (id: string) => {
    if(!window.confirm("Bu görseli silmek istediğinize emin misiniz?")) return;
    try {
      const res = await fetch(`http://${window.location.hostname}:5001/api/admin/gallery/${id}`, { 
        method: 'DELETE',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include'
      });
      
      const data = await res.json();
      if(data.success) {
        toast({ title: "Görsel silindi!" });
        fetchLists();
      } else {
        toast({ title: "Hata", description: data.error || "Görsel silinemedi", variant: "destructive" });
      }
    } catch(err) {
      toast({ title: "Hata", variant: "destructive" });
    }
  };

  const handleDeleteMember = async (id: string) => {
    if(!window.confirm("Bu üye başvurusunu silmek istediğininze emin misiniz?")) return;
    try {
      await fetch(`http://${window.location.hostname}:5001/api/members/${id}`, { 
        method: 'DELETE',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include'
      });
      toast({ title: "Başvuru silindi!" });
      fetchLists();
    } catch(err) {
      toast({ title: "Hata", variant: "destructive" });
    }
  };

  const handleUpdateRole = async (memberId: string, newRole: string) => {
    try {
      const res = await fetch(`http://${window.location.hostname}:5001/api/members/${memberId}/role`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ role: newRole, _csrf: csrfToken })
      });
      if(res.ok) {
        toast({ title: "Rol başarıyla güncellendi!" });
        fetchLists();
      } else {
        toast({ title: "Rol güncellenemedi", variant: "destructive" });
      }
    } catch(err) {
      toast({ title: "Bağlantı hatası", variant: "destructive" });
    }
  };

  const handleUpdatePassword = async (memberId: string) => {
    const newPassword = window.prompt("Bu kullanıcı için yeni bir şifre girin (en az 4 karakter):");
    if (!newPassword) return;
    if (newPassword.length < 4) {
      toast({ title: "Hata", description: "Şifre en az 4 karakter olmalıdır.", variant: "destructive" });
      return;
    }

    try {
      const res = await fetch(`http://${window.location.hostname}:5001/api/members/${memberId}/password`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ password: newPassword, _csrf: csrfToken })
      });
      if(res.ok) {
        toast({ title: "Şifre başarıyla güncellendi!" });
      } else {
        toast({ title: "Şifre güncellenemedi", variant: "destructive" });
      }
    } catch(err) {
      toast({ title: "Bağlantı hatası", variant: "destructive" });
    }
  };

  const handleAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isPut = !!editingAchId;
      const url = isPut ? `http://${window.location.hostname}:5001/api/achievements/${editingAchId}` : `http://${window.location.hostname}:5001/api/achievements`;
      
      const res = await fetch(url, {
        method: isPut ? 'PUT' : 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ year: achYear, title: achTitle, description: achDesc, _csrf: csrfToken })
      });
      if(res.ok) {
        toast({ title: isPut ? "Başarı güncellendi!" : "Başarı eklendi!" });
        setAchYear(""); setAchTitle(""); setAchDesc(""); setEditingAchId(null);
        fetchLists();
      }
    } catch(err) { toast({ title: "Hata", variant: "destructive" }); }
  };

  const loadAchIntoForm = (ach: any) => {
    setAchYear(ach.year);
    setAchTitle(ach.title);
    setAchDesc(ach.description);
    setEditingAchId(ach.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteAch = async (id: string) => {
    if(!window.confirm("Silmek istediğinize emin misiniz?")) return;
    try {
      await fetch(`http://localhost:5001/api/achievements/${id}`, { method: 'DELETE' });
      fetchLists();
    } catch(err) { toast({ title: "Hata", variant: "destructive" }); }
  };

  const handleBoard = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", boardName);
    formData.append("role", boardRole);
    formData.append("linkedin", boardLinkedin);
    formData.append("twitter", boardTwitter);
    formData.append("_csrf", csrfToken);
    if(boardFile) formData.append("image", boardFile);

    try {
      const isPut = !!editingBoardId;
      const url = isPut ? `http://${window.location.hostname}:5001/api/board/${editingBoardId}` : `http://${window.location.hostname}:5001/api/board`;
      
      const res = await fetch(url, {
        method: isPut ? 'PUT' : 'POST',
        headers: { 'x-csrf-token': csrfToken },
        credentials: 'include',
        body: formData
      });
      if(res.ok) {
        toast({ title: isPut ? "Yönetim kurulu üyesi güncellendi!" : "Yönetim kurulu üyesi eklendi!" });
        setBoardName(""); setBoardRole(""); setBoardLinkedin(""); setBoardTwitter(""); setBoardFile(null); setEditingBoardId(null);
        fetchLists();
      }
    } catch(err) { toast({ title: "Hata", variant: "destructive" }); }
  };

  const loadBoardIntoForm = (member: any) => {
    setBoardName(member.name);
    setBoardRole(member.role);
    setBoardLinkedin(member.linkedin);
    setBoardTwitter(member.twitter);
    setEditingBoardId(member.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBoard = async (id: string) => {
    if(!window.confirm("Silmek istediğinize emin misiniz?")) return;
    try {
      await fetch(`http://localhost:5001/api/board/${id}`, { method: 'DELETE' });
      fetchLists();
    } catch(err) { toast({ title: "Hata", variant: "destructive" }); }
  };

  const isAdmin = role === "admin";

  return (
    <Layout>
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-5">
              <div className="p-4 rounded-[1.5rem] bg-primary/10 text-primary">
                <Shield className="w-10 h-10" />
              </div>
              <div>
                <h1 className="font-display font-bold text-4xl tracking-tight">Yönetim Paneli</h1>
                <p className="text-muted-foreground font-medium">Topluluğunuzu yönetin ve istatistikleri izleyin.</p>
              </div>
            </div>
            <Button variant="outline" size="lg" onClick={handleLogout} className="rounded-2xl gap-2 border-primary/20 hover:bg-primary/5 transition-all font-bold">
              <LogOut className="w-5 h-5" /> Çıkış Yap
            </Button>
          </div>

          {/* SADECE ADMİNİN GÖRECEĞİ İSTATİSTİK PANELİ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-background rounded-[2.5rem] p-8 flex items-center gap-6 border border-border/50 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 group">
              <div className="p-4 rounded-2xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground mb-1">Toplam Ziyaretçi</p>
                <p className="text-3xl font-display font-bold">{totalVisitors.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="bg-background rounded-[2.5rem] p-8 flex items-center gap-6 border border-border/50 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 group">
              <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground mb-1">Toplam Katılımcı</p>
                <p className="text-3xl font-display font-bold">{totalMembersCount.toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-background rounded-[2.5rem] p-8 flex items-center gap-6 border border-border/50 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 group">
              <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black tracking-[0.2em] text-emerald-400 mb-1 flex items-center gap-2">
                  Online Ziyaretçi <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </p>
                <p className="text-3xl font-display font-bold">{onlineUsers}</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="announcements" className="w-full">
            <div className="overflow-x-auto pb-4 mb-6 -mx-4 px-4 scrollbar-hide">
              <TabsList className="flex w-max md:w-full bg-muted/20 backdrop-blur-md p-1 rounded-2xl border border-border/50 shadow-inner">
                <TabsTrigger value="announcements" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Megaphone className="w-4 h-4" /> <span className="hidden md:inline">Duyurular</span>
                </TabsTrigger>
                <TabsTrigger value="events" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Calendar className="w-4 h-4" /> <span className="hidden md:inline">Etkinlikler</span>
                </TabsTrigger>
                <TabsTrigger value="gallery" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <ImageIcon className="w-4 h-4" /> <span className="hidden md:inline">Galeri</span>
                </TabsTrigger>
                <TabsTrigger value="members" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Users className="w-4 h-4" /> <span className="hidden md:inline">Başvurular</span>
                </TabsTrigger>
                <TabsTrigger value="registrations" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Calendar className="w-4 h-4" /> <span className="hidden md:inline">Kayıtlar</span>
                </TabsTrigger>
                <TabsTrigger value="achievements" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Trophy className="w-4 h-4" /> <span className="hidden md:inline">Başarılar</span>
                </TabsTrigger>
                <TabsTrigger value="board" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Shield className="w-4 h-4" /> <span className="hidden md:inline">Yönetim</span>
                </TabsTrigger>
                <TabsTrigger value="sitemap" className="flex-1 gap-2 py-2.5 px-4 rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-lg data-[state=active]:text-primary transition-all duration-300">
                  <Search className="w-4 h-4" /> <span className="hidden md:inline">Sitemap</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Announcements */}
            <TabsContent value="announcements">
              <div className="card-elevated p-6 mb-6">
                <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-secondary" /> {editingAnnId ? "Duyuruyu Düzenle" : "Yeni Duyuru Ekle"}
                </h2>
                <form onSubmit={handleAnnouncement} className="space-y-4">
                  <input type="hidden" name="_csrf" value={csrfToken} />
                  <div>
                    <Label>Başlık</Label>
                    <Input value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="Duyuru başlığı..." required className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Özet</Label>
                    <Textarea value={annSummary} onChange={(e) => setAnnSummary(e.target.value)} placeholder="Kısa açıklama..." required className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Kategori</Label>
                    <Input value={annCategory} onChange={(e) => setAnnCategory(e.target.value)} placeholder="Etkinlik, Eğitim, Sonuç..." required className="mt-1.5" />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="gap-2">
                      {editingAnnId ? "Değişiklikleri Kaydet" : <><Plus className="w-4 h-4" /> Duyuru Ekle</>}
                    </Button>
                    {editingAnnId && (
                      <Button type="button" variant="outline" onClick={() => { setEditingAnnId(null); setAnnTitle(""); setAnnSummary(""); setAnnCategory(""); }}>
                        İptal
                      </Button>
                    )}
                  </div>
                </form>
              </div>

              {/* Announcements List */}
              <div className="card-elevated p-6">
                 <h3 className="font-display font-bold text-md mb-4">Mevcut Duyurular</h3>
                 <div className="space-y-3">
                   {announcementsList.length === 0 && <p className="text-sm text-muted-foreground">Henüz duyuru yok.</p>}
                   {announcementsList.map(ann => (
                     <div key={ann.id} className="flex justify-between items-center p-3 border border-border rounded-lg">
                       <div>
                          <p className="font-bold text-sm text-foreground">{ann.title}</p>
                          <p className="text-[10px] text-muted-foreground font-mono bg-muted px-1.5 py-0.5 rounded inline-block mt-1">/{ann.slug}</p>
                       </div>
                       <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => loadAnnIntoForm(ann)} className="h-8 w-8 p-0">
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDeleteAnn(ann.id)} className="h-8 w-8 p-0">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </TabsContent>

            {/* Events */}
            <TabsContent value="events">
              <div className="card-elevated p-6 mb-6">
                <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-secondary" /> {editingEvtId ? "Etkinliği Düzenle" : "Yeni Etkinlik Ekle"}
                </h2>
                <form onSubmit={handleEvent} className="space-y-4">
                  <input type="hidden" name="_csrf" value={csrfToken} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Etkinlik Adı</Label>
                      <Input value={evtTitle} onChange={(e) => setEvtTitle(e.target.value)} placeholder="Etkinlik adı..." required className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Tarih</Label>
                      <Input type="date" value={evtDate} onChange={(e) => setEvtDate(e.target.value)} required className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Saat</Label>
                      <Input type="time" value={evtTime} onChange={(e) => setEvtTime(e.target.value)} required className="mt-1.5" />
                    </div>
                  </div>
                  <div>
                    <Label>Açıklama</Label>
                    <Textarea value={evtDesc} onChange={(e) => setEvtDesc(e.target.value)} placeholder="Etkinlik detayları..." required className="mt-1.5" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Konum</Label>
                      <Input value={evtLocation} onChange={(e) => setEvtLocation(e.target.value)} placeholder="Etkinlik yeri..." required className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Kayıt Linki (Opsiyonel)</Label>
                      <Input value={evtRegLink} onChange={(e) => setEvtRegLink(e.target.value)} placeholder="https://..." className="mt-1.5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Etkinlik Görseli (Dosya Seç)</Label>
                      <Input 
                        type="file" 
                        onChange={(e) => setEvtFile(e.target.files ? e.target.files[0] : null)} 
                        className="mt-1.5 cursor-pointer file:cursor-pointer" 
                        accept="image/*"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-8">
                       <input 
                         type="checkbox" 
                         id="isPast" 
                         checked={evtIsPast} 
                         onChange={(e) => setEvtIsPast(e.target.checked)}
                         className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                       />
                       <Label htmlFor="isPast" className="cursor-pointer">Geçmiş Etkinlik Olarak İşaretle</Label>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="gap-2">
                     {editingEvtId ? "Değişiklikleri Kaydet" : <><Plus className="w-4 h-4" /> Etkinlik Ekle</>}
                    </Button>
                    {editingEvtId && (
                      <Button type="button" variant="outline" onClick={() => { setEditingEvtId(null); setEvtTitle(""); setEvtDesc(""); setEvtDate(""); setEvtLocation(""); }}>
                        İptal
                      </Button>
                    )}
                  </div>
                </form>
              </div>

             {/* Events List */}
               <div className="card-elevated p-6">
                 <h3 className="font-display font-bold text-md mb-4">Mevcut Etkinlikler</h3>
                 <div className="space-y-3">
                   {eventsList.length === 0 && <p className="text-sm text-muted-foreground">Henüz etkinlik yok.</p>}
                   {eventsList.map(evt => (
                     <div key={evt.id} className="flex flex-col md:flex-row md:justify-between md:items-center p-3 border border-border rounded-lg gap-3 md:gap-0">
                       <div>
                          <p className="font-bold text-sm text-foreground">{evt.title}</p>
                          <p className="text-[10px] text-muted-foreground font-mono bg-muted px-1.5 py-0.5 rounded inline-block mt-1">/{evt.slug}</p>
                          <p className="text-xs text-muted-foreground">{new Date(evt.date).toLocaleDateString("tr-TR")} - {evt.location}</p>
                       </div>
                       <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => loadEvtIntoForm(evt)} className="h-8 px-2 gap-1">
                            <Pencil className="w-3 h-3" /> Düzenle
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDeleteEvt(evt.id)} className="h-8 px-2 gap-1">
                            <Trash2 className="w-3 h-3" /> Sil
                          </Button>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </TabsContent>

            {/* Gallery Content */}
            <TabsContent value="gallery">
              <div className="card-elevated p-6 mb-6">
                <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-secondary" /> Yeni Görsel Ekle
                </h2>
                <form onSubmit={handleGallery} className="space-y-4">
                  <input type="hidden" name="_csrf" value={csrfToken} />
                  <div>
                    <Label>Görsel Dosyaları Seç (Birden Fazla Seçebilirsiniz)</Label>
                    <Input 
                      type="file" 
                      onChange={(e) => setGalFiles(e.target.files)} 
                      multiple
                      required={!galImageUrl}
                      className="mt-1.5 cursor-pointer file:cursor-pointer" 
                      accept="image/*"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Alternatif Metin (Başlık Özeti)</Label>
                      <Input value={galAltText} onChange={(e) => setGalAltText(e.target.value)} placeholder="Örn: Ekibimiz sahnede..." required className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Kategori/Etkinlik Adı</Label>
                      <Input value={galCategory} onChange={(e) => setGalCategory(e.target.value)} placeholder="Örn: Teknoloji Zirvesi" className="mt-1.5" />
                    </div>
                  </div>
                  <Button type="submit" className="gap-2">
                    <Plus className="w-4 h-4" /> Resim Ekle
                  </Button>
                </form>
              </div>

              {/* Gallery List */}
              <div className="card-elevated p-6">
                 <h3 className="font-display font-bold text-md mb-4">Mevcut Görseller</h3>
                 <div className="space-y-3">
                   {galleryList.length === 0 && <p className="text-sm text-muted-foreground">Galeri şu an boş.</p>}
                   {galleryList.map(gal => (
                     <div key={gal.id} className="flex justify-between items-center p-3 border border-border rounded-lg">
                       <div className="flex items-center gap-3">
                          <img src={gal.image_url.startsWith('http') ? gal.image_url : `http://${window.location.hostname}:5001${gal.image_url}`} alt="thumbnail" className="w-12 h-12 rounded object-cover" />
                          <div>
                            <p className="font-bold text-sm text-foreground">{gal.alt_text || 'İsimsiz'}</p>
                            <p className="text-xs text-muted-foreground">{gal.category}</p>
                          </div>
                       </div>
                       <Button size="sm" variant="destructive" onClick={() => handleDeleteGal(gal.id)} className="h-8 px-2 gap-1">
                          <Trash2 className="w-3 h-3" /> Sil
                       </Button>
                     </div>
                   ))}
                 </div>
              </div>
            </TabsContent>

            {/* Members / Applications */}
            <TabsContent value="members">
              <div className="card-elevated p-6">
                 <h3 className="font-display font-bold text-md mb-6 flex items-center gap-2">
                    <Users className="w-5 h-5 text-secondary" /> Kullanıcı ve Üye Yönetimi
                 </h3>
                 <div className="space-y-4">
                   {membersList.length === 0 && <p className="text-sm text-muted-foreground">Henüz kayıtlı üye yok.</p>}
                   {membersList.map(member => (
                     <div key={member.id} className="p-5 border border-border rounded-[1.5rem] bg-muted/5">
                       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                              {member.name[0]}{member.surname[0]}
                            </div>
                            <div>
                               <p className="font-bold text-base">{member.name} {member.surname}</p>
                               <p className="text-xs text-muted-foreground">{member.department || 'Bölüm Yok'}</p>
                            </div>
                         </div>
                         
                         <div className="flex items-center gap-3">
                           {/* ROLE SELECTION */}
                           <div className="flex items-center gap-2 bg-background p-1.5 rounded-xl border border-border">
                             <span className="text-[10px] font-black uppercase text-muted-foreground ml-2">ROL:</span>
                             <select 
                              value={member.role || 'user'} 
                              onChange={(e) => handleUpdateRole(member.id, e.target.value)}
                              className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer pr-2"
                             >
                             {rolesList.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
                             </select>
                           </div>
                           
                           {/* PASSWORD UPDATE BUTTON */}
                           <Button 
                             size="sm" 
                             variant="outline" 
                             onClick={() => handleUpdatePassword(member.id)} 
                             className="h-9 w-9 p-0 rounded-xl border-primary/20 text-primary hover:bg-primary/10"
                             title="Şifre Belirle"
                           >
                             <Lock className="w-4 h-4" />
                           </Button>

                           <Button size="sm" variant="destructive" onClick={() => handleDeleteMember(member.id)} className="h-9 px-3 rounded-xl">
                              <Trash2 className="w-4 h-4" />
                           </Button>
                         </div>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </TabsContent>

            {/* Event Registrations */}
            <TabsContent value="registrations">
              <div className="card-elevated p-6">
                <h3 className="font-display font-bold text-md mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-secondary" /> Detaylı Kayıt Listesi
                </h3>
                <div className="space-y-4">
                  {eventRegistrations.length === 0 && <p className="text-sm text-muted-foreground">Henüz hiçbir etkinliğe kayıt yapılmamış.</p>}
                  {eventRegistrations.map((reg: any) => (
                    <div key={reg.id} className="p-4 border border-border rounded-lg bg-muted/10">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-sm text-foreground">{reg.name} {reg.surname}</p>
                          <p className="text-xs font-semibold text-primary">{reg.event_title}</p>
                        </div>
                        <span className="text-[10px] text-muted-foreground">
                          {new Date(reg.created_at).toLocaleString("tr-TR")}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-muted-foreground bg-background p-2 rounded">
                        <div>📧 {reg.email}</div>
                        <div>📱 {reg.phone}</div>
                        <div>🏫 {reg.school}</div>
                        <div>🎓 {reg.department}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Achievements Management */}
            <TabsContent value="achievements">
              <div className="card-elevated p-6 mb-6">
                <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-secondary" /> {editingAchId ? "Başarıyı Düzenle" : "Yeni Başarı/Timeline Ekle"}
                </h2>
                <form onSubmit={handleAchievement} className="space-y-4">
                  <input type="hidden" name="_csrf" value={csrfToken} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Yıl</Label>
                      <Input value={achYear} onChange={(e) => setAchYear(e.target.value)} placeholder="Örn: 2025" required className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Başlık</Label>
                      <Input value={achTitle} onChange={(e) => setAchTitle(e.target.value)} placeholder="Örn: Ulusal Ödül" required className="mt-1.5" />
                    </div>
                  </div>
                  <div>
                    <Label>Açıklama</Label>
                    <Textarea value={achDesc} onChange={(e) => setAchDesc(e.target.value)} placeholder="Kısa açıklama..." className="mt-1.5" />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="gap-2">
                      {editingAchId ? "Değişiklikleri Kaydet" : <><Plus className="w-4 h-4" /> Başarı Ekle</>}
                    </Button>
                    {editingAchId && (
                      <Button type="button" variant="outline" onClick={() => { setEditingAchId(null); setAchYear(""); setAchTitle(""); setAchDesc(""); }}>
                        İptal
                      </Button>
                    )}
                  </div>
                </form>
              </div>
              <div className="card-elevated p-6">
                <h3 className="font-display font-bold text-md mb-4">Başarılar Listesi</h3>
                <div className="space-y-3">
                  {achievementsList.map(ach => (
                    <div key={ach.id} className="flex justify-between items-center p-3 border border-border rounded-lg">
                      <div>
                        <span className="font-bold text-primary mr-2">{ach.year}</span>
                        <span className="font-medium">{ach.title}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => loadAchIntoForm(ach)} className="h-8 w-8 p-0">
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDeleteAch(ach.id)} className="h-8 w-8 p-0">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Sitemap Tab Content */}
            <TabsContent value="sitemap">
              <div className="card-elevated p-8">
                <div className="flex items-center gap-5 mb-8">
                  <div className="p-4 rounded-2xl bg-orange-500/10 text-orange-500">
                    <FileCode className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl">Sitemap (Site Haritası)</h3>
                    <p className="text-muted-foreground text-sm">Arama motorları için dinamik olarak üretilen XML dosyası.</p>
                  </div>
                </div>

                <div className="bg-muted/30 rounded-3xl p-6 border border-border/50 mb-8">
                  <Label className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3 block">Sitemap URL Adresi</Label>
                  <div className="flex items-center gap-3">
                    <code className="bg-background px-4 py-3 rounded-xl border border-border flex-1 font-mono text-sm">
                      http://{window.location.hostname}:5001/sitemap.xml
                    </code>
                    <Button 
                      variant="default" 
                      className="rounded-xl h-12"
                      onClick={() => window.open(`http://${window.location.hostname}:5001/sitemap.xml`, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" /> Görüntüle
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="font-display font-bold text-md flex items-center gap-2">
                    <Search className="w-4 h-4 text-primary" /> Mevcut Yapı Analizi
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl border border-border bg-background shadow-sm">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Sabit Sayfalar</p>
                      <p className="text-2xl font-display font-bold">4 Adet</p>
                      <p className="text-[10px] text-muted-foreground mt-2">Ana Sayfa, Galeri, Hakkımızda, Giriş</p>
                    </div>
                    <div className="p-5 rounded-2xl border border-border bg-background shadow-sm">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Dinamik İçerikler</p>
                      <p className="text-2xl font-display font-bold">{eventsList.length + announcementsList.length} Adet</p>
                      <p className="text-[10px] text-muted-foreground mt-2">{eventsList.length} Etkinlik + {announcementsList.length} Haber</p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                    <p className="text-sm leading-relaxed text-muted-foreground italic">
                      "Sitemap'iniz her yeni etkinlik veya duyuru eklediğinizde otomatik olarak güncellenir. Arama motorları bu dosyayı tarayarak sitenizi daha hızlı indeksler."
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Board Members Management */}
            <TabsContent value="board">
              <div className="card-elevated p-6 mb-6">
                <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-secondary" /> {editingBoardId ? "Üyeyi Düzenle" : "Yeni Kurul Üyesi Ekle"}
                </h2>
                <form onSubmit={handleBoard} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Ad Soyad</Label>
                      <Input value={boardName} onChange={(e) => setBoardName(e.target.value)} placeholder="Ad Soyad..." required className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Rol/Görev</Label>
                      <Input value={boardRole} onChange={(e) => setBoardRole(e.target.value)} placeholder="Örn: Topluluk Başkanı" required className="mt-1.5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>LinkedIn URL</Label>
                      <Input value={boardLinkedin} onChange={(e) => setBoardLinkedin(e.target.value)} placeholder="https://linkedin.com/in/..." className="mt-1.5" />
                    </div>
                    <div>
                      <Label>Twitter URL</Label>
                      <Input value={boardTwitter} onChange={(e) => setBoardTwitter(e.target.value)} placeholder="https://twitter.com/..." className="mt-1.5" />
                    </div>
                  </div>
                  <div>
                    <Label>Profil Fotoğrafı {editingBoardId && "(Değiştirmek istemiyorsanız boş bırakın)"}</Label>
                    <Input type="file" onChange={(e) => setBoardFile(e.target.files ? e.target.files[0] : null)} className="mt-1.5" accept="image/*" />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="gap-2">
                      {editingBoardId ? "Değişiklikleri Kaydet" : <><Plus className="w-4 h-4" /> Üye Ekle</>}
                    </Button>
                    {editingBoardId && (
                      <Button type="button" variant="outline" onClick={() => { setEditingBoardId(null); setBoardName(""); setBoardRole(""); setBoardLinkedin(""); setBoardTwitter(""); setBoardFile(null); }}>
                        İptal
                      </Button>
                    )}
                  </div>
                </form>
              </div>
              <div className="card-elevated p-6">
                <h3 className="font-display font-bold text-md mb-4">Mevcut Yönetim Kurulu</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {boardList.map(member => (
                    <div key={member.id} className="flex justify-between items-center p-3 border border-border rounded-lg bg-muted/5">
                      <div className="flex items-center gap-3">
                        <img 
                          src={member.image?.startsWith('http') || member.image?.startsWith('data:') ? member.image : `http://${window.location.hostname}:5001${member.image || '/Baskan.jpeg'}`} 
                          className="w-10 h-10 rounded-full object-cover" 
                          alt="" 
                        />
                        <div>
                          <p className="font-bold text-sm">{member.name}</p>
                          <p className="text-xs text-primary">{member.role}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => loadBoardIntoForm(member)} className="h-8 w-8 p-0">
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDeleteBoard(member.id)} className="h-8 w-8 p-0">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default AdminPanel;
