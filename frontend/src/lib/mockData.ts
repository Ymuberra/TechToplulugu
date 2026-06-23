export interface Announcement {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  date: string;
  category: string;
  image?: string;
  created_at?: string; // Veritabanından gelen tarih alanı (İsteğe bağlı yaptık)
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image?: string;
  isPast: boolean;
  attendees: number;
  registrationLink?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  eventTitle: string;
  date: string;
}

export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[üÜ]/g, 'u')
    .replace(/[öÖ]/g, 'o')
    .replace(/[çÇ]/g, 'c')
    .replace(/[şŞ]/g, 's')
    .replace(/[ıİ]/g, 'i')
    .replace(/[ğĞ]/g, 'g')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

export const announcements: Announcement[] = [
  {
    id: "1",
    title: "Teknoloji Zirvesi 2026 Kayıtları Açıldı",
    slug: "teknoloji-zirvesi-2026-kayitlari-acildi",
    summary: "Yılın en büyük teknoloji etkinliğine katılmak için hemen kayıt olun!",
    content: "Üniversitemizin düzenlediği Teknoloji Zirvesi 2026, sektörün önde gelen isimlerini bir araya getiriyor. Yapay zeka, bulut bilişim, siber güvenlik ve web geliştirme gibi en güncel teknoloji alanlarında uzmanların sunumlarını dinleyeceksiniz. Bu etkinlik, teknoloji dünyasıyla adım adım ilerlemek isteyen tüm öğrenciler için kaçırılmayacak bir fırsat. Ünlü teknoloji şirketlerinden temsilcilerin katıldığı networking oturumlarında da sektör profesyonelleriyle doğrudan iletişim kurabileceksiniz.",
    date: "2026-03-01",
    category: "Etkinlik",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
  {
    id: "2",
    title: "Yapay Zeka Atölyesi Başlıyor",
    slug: "yapay-zeka-atolyesi-basliyor",
    summary: "6 haftalık yoğun YZ eğitim programımıza başvurular başladı.",
    content: "Bu 6 haftalık intensive program, makine öğrenmesi ve derin öğrenme konularında kapsamlı bir eğitim sunuyor. Temel Python programlamadan başlayarak, TensorFlow ve PyTorch kütüphanelerini kullanarak gerçek dünya problemlerine çözüm geliştirmeyi öğreneceksiniz. Sektör uzmanları tarafından tasarlanan müfredat, akademik bilgi ile pratik uygulamaları bir araya getiriyor. Program sonunda, sertifika alan katılımcılara teknoloji şirketlerinde staj ve çalışma fırsatları sunulacak.",
    date: "2026-02-25",
    category: "Eğitim",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  },
  {
    id: "3",
    title: "Hackathon Kazananları Açıklandı",
    slug: "hackathon-kazananlari-aciklandi",
    summary: "48 saatlik maratonun ardından kazanan projeler belli oldu.",
    content: "Geçtiğimiz ay düzenlenen 48 saatlik hackathon'da Türkiye'nin dört bir yanından 45 takım katılma fırsatı buldu. En İyi Proje ödülünü, sağlık sektörüne yönelik geliştirilen AI-tabanlı tanı asistanı projesi kazandı. İkincilik ödülü, sürdürülebilir enerji yönetim sistemine, üçüncülük ise smart city çözümüne gitti. Kazanan ekiplere toplamda 100,000 TL ödül dağıtılırken, Microsoft ve Google gibi teknoloji devleri kazananlara iş teklifi sundu. Hackathon'un başarısı, gelecek yıl dört farklı kategoride düzenlenecek yeni etkinlikler için zemin hazırladı.",
    date: "2026-02-20",
    category: "Sonuç",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
  },
  {
    id: "4",
    title: "Web Geliştirme Workshop Kaydı Başladı",
    slug: "web-gelistirme-workshop-kaydi-basladi",
    summary: "React, Vue ve modern web teknolojileri üzerine yoğun bir workshop düzenlenecek.",
    content: "Dört haftalık bu workshop'ta, React ve Vue.js gibi modern JavaScript framework'lerinin sırlarını öğreneceksiniz. HTML5, CSS3 ve JavaScript'ten başlayarak, component-based architecture ve state management konularına kadar detaylı bir eğitim alacaksınız. Responsive design, performans optimizasyonu ve web erişilebilirliği (Web Accessibility) gibi önemli konular da müfredatta yer alıyor. Çalışan eğitmenler, gerçek dünya projelerinden örnekler sunup, katılımcılarla canlı kod yazarak öğrenme süreci daha etkili hale getirecek. Workshop sonunda, portfolio'ya eklenebilecek bir tam fonksiyon web uygulaması geliştirmiş olacaksınız.",
    date: "2026-02-18",
    category: "Eğitim",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  },
  {
    id: "5",
    title: "Kariyer Günleri 2026 Başlıyor",
    slug: "kariyer-gunleri-2026-basliyor",
    summary: "Teknoloji şirketlerinden temsilcilerle doğrudan tanışma ve iş fırsatları.",
    content: "Bu yılın Kariyer Günleri'nde Microsoft, Google, Amazon, Türk Telekom, SAP, Etiya ve daha birçok önde gelen teknoloji şirketi katılacak. Etkinlikle, yazılım geliştirici, veri mühendisi, siber güvenlik uzmanı, ürün yöneticisi ve tasarımcı pozisyonlarında yüzlerce iş fırsatı sunulacak. Şirketlerin insan kaynakları müdürleri ve teknik takım liderleriyle bire-bir görüşme imkanı bulacaksınız. CV tartışmalarından teknolojik beceri değerlendirmelerine kadar, kariyer gelişiminizin her aşamasında rehberlik alabileceksiniz. Ayrıca başarılı mülakatı geçenlere doğrudan iş teklifi yapılabilecek.",
    date: "2026-02-15",
    category: "Etkinlik",
    image: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=800&q=80",
  },
  {
    id: "6",
    title: "Siber Güvenlik Sertifikasyon Kursu",
    slug: "siber-guvenlik-sertifikasyon-kursu",
    summary: "Uluslararası kabul gören siber güvenlik sertifikası için başvuru dönemi açıldı.",
    content: "Bu 12 haftalık sertifikasyon kursu, ağ güvenliği, işletim sistemi güvenliği, veritabanı güvenliği, web uygulamaları güvenliği ve siber tehdit analizi gibi kritik konuları kapsamaktadır. Etik hacker metodolojileri ve penetrasyon testin pratik uygulamalarını deneyimleyeceksiniz. Kurs, CISSP ve CompTIA Security+ sertifikalarına hazırlık sağlarken, aynı zamanda topluluk tarafından verilen sertifikayla uluslararası platformlarda tanınacaksınız. Uygulamalı laboratuvar ortamında gerçek siber saldırıları simüle ederek, fark edilmeyen zayıflıkları bulma ve çözme becerisi kazanacaksınız. Kurs tamamlandıktan sonra, kurslular siber güvenlik alanında istihdam olanakları sağlanacak.",
    date: "2026-02-10",
    category: "Eğitim",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
  },
];

export const events: Event[] = [
  {
    id: "1",
    title: "Teknoloji Zirvesi 2026",
    slug: "teknoloji-zirvesi-2026",
    description: "Bu yılın en büyük teknoloji etkinliği, yapay zeka, bulut bilişim, siber güvenlik, IoT ve blockchain gibi en güncel teknoloji alanlarından dünya çapındaki uzmanlarını bir araya getiriyor. Öğrenciler, sektör profesyonelleriyle doğrudan iletişim kurarak kariyer rehberliği alabilecekleri ve networking fırsatları yakalayabilecekleri. Etkinlikte kapsamlı workshop'lardan teknik söyleşilere, roundtable tartışmalarından hackathon turnuvalarına kadar elli birden fazla aktivite gerçekleştirilecek.",
    date: "2026-04-15",
    time: "09:00",
    location: "Ana Konferans Salonu",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    isPast: false,
    attendees: 250,
    registrationLink: "https://forms.gle/teknoloji-zirvesi-2026",
  },
  {
    id: "2",
    title: "Web Geliştirme Workshop",
    slug: "web-gelistirme-workshop",
    description: "React ve Vue.js gibi modern JavaScript framework'leri üzerine dört haftalık uygulamalı workshop. HTML5, CSS3, JavaScript, component architecture, state management, API entegrasyonu ve responsive design konularını kapsamlı şekilde işlenecek. Her hafta canlı kodlama oturumları, pratik projeler ve kod incelemesi (code review) yapılacak. Katılımcılar, bitirme projesi olarak tam fonksiyon bir web uygulaması geliştirerek portfolio'larına ekleyebilecekleri.",
    date: "2026-03-20",
    time: "14:00",
    location: "Bilgisayar Lab-3",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    isPast: false,
    attendees: 40,
    registrationLink: "https://forms.gle/web-workshop-2026",
  },
  {
    id: "3",
    title: "Kariyer Günleri",
    slug: "kariyer-gunleri",
    description: "Türkiye'nin ve dünyanın önde gelen teknoloji şirketlerinin katıldığı gün boyunca etkinlik. Microsoft, Google, Amazon, SAP, Türk Telekom ve daha pekçok şirketten insan kaynakları müdürleri, teknik liderler ve ürün uzmanları, öğrencilerle bire-bir görüşme yapacak. Yazılım mühendislik, veri bilimi, siber güvenlik, ürün yönetimi, tasarım ve diğer alanlarda yüzlerce iş fırsatı sunulacak. Bazı başarılı adaylar doğrudan iş teklifi alabilecek.",
    date: "2026-03-10",
    time: "10:00",
    location: "Merkez Kampüs",
    image: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=800&q=80",
    isPast: false,
    attendees: 180,
    registrationLink: "https://forms.gle/kariyer-gunleri-2026",
  },
  {
    id: "4",
    title: "Siber Güvenlik Semineri",
    slug: "siber-guvenlik-semineri",
    description: "Sektörün en deneyimli siber güvenlik uzmanlarının katıldığı seminer. Ransomware, phishing, zero-day vulnerabilities gibi güncel tehditleler ve bunlara karşı canlı gösterimler yapılacak. Orta ve büyük ölçekli kuruluşlarla siber güvenlik stratejisi, olay müdahale planları ve güvenlik operasyon merkezi (SOC) yönetimi konularında tartışmalar gerçekleştirilecek. Katılımcılar, kendi kurumlarını siber tehditlere karşı nasıl koruyabileceklerini öğrenecek.",
    date: "2026-02-28",
    time: "13:00",
    location: "Amfi-2",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    isPast: false,
    attendees: 120,
    registrationLink: "https://forms.gle/siber-guvenlik-semineri",
  },
  {
    id: "5",
    title: "Mobil Uygulama Hackathon",
    slug: "mobil-uygulama-hackathon",
    description: "iOS (Swift) ve Android (Kotlin) uygulamaları geliştirmek için 48 saatlik hackathon. Flutter ve React Native gibi cross-platform çerçeveleri kullanarak da proje geliştirilebilecek. Katılımcılar, mobil UX/UI tasarımı, performans optimizasyonu, API entegrasyonu ve app store yayınlama süreçlerini öğrenecek. Kazanan projeler Google Play Store ve Apple App Store'da yayınlanacak ve kazanan ekiplere toplamda 50,000 TL ödül dağıtılacak.",
    date: "2026-01-20",
    time: "18:00",
    location: "İnovasyon Merkezi",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    isPast: true,
    attendees: 110,
    registrationLink: "https://forms.gle/mobil-hackathon-2026",
  },
  {
    id: "6",
    title: "Cloud Computing Hackathon",
    slug: "cloud-computing-hackathon",
    description: "AWS, Microsoft Azure ve Google Cloud Platform kullanarak ölçeklenebilir bulut uygulamaları geliştirme hackathon'u. Containerization (Docker, Kubernetes), serverless computing, database-as-a-service ve machine learning services gibi bulut teknolojilerini pratik olarak öğreneceksiniz. Her cloud sağlayıcısından birer uzman, katılımcılara rehberlik edecek ve geliştirme aşamasında destek sağlayacak. Kazanan projeler gerçek ortamda deployment edilecek ve kazanan ekipler bulut sağlayıcılarından staj/iş teklifi alabilecek.",
    date: "2026-02-05",
    time: "18:00",
    location: "İnovasyon Merkezi",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
    isPast: true,
    attendees: 95,
    registrationLink: "https://forms.gle/cloud-hackathon-2026",
  },
  {
    id: "7",
    title: "IoT Hackathon",
    slug: "iot-hackathon",
    description: "Arduino, Raspberry Pi ve diğer mikrodenetleyiciler kullanarak Nesnelerin İnterneti (IoT) çözümleri geliştirme hackathon'u. Sensör programlama, kablosuz iletişim (WiFi, Bluetooth, LoRaWAN), veri analiz ve mobil uygulama entegrasyonu konuları pratik olarak işlenecek. Akıllı ev, akıllı tarım, akıllı sağlık gibi alanlarda IoT projeleri geliştirilebilecek. Katılımcılar, endüstriyel IoT sistemlerinin nasıl tasarlandığına dair usta dersleri alabilecek ve kazanan projeler prototyp olarak imalat desteği alabilecek.",
    date: "2026-03-10",
    time: "18:00",
    location: "İnovasyon Merkezi",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    isPast: false,
    attendees: 85,
    registrationLink: "https://forms.gle/iot-hackathon-2026",
  },
  {
    id: "8",
    title: "Açık Kaynak Hackathon",
    slug: "acik-kaynak-hackathon",
    description: "Linux, Python, Node.js ve diğer büyük açık kaynak projelerine katkı sağlama hackathon'u. Katılımcılar, mevcut açık kaynak projelerinde bug fix, feature implementation ve documentation geliştirme yaparak gerçek dünya yazılım geliştirme deneyimi kazanabilecek. Proje maintainerleri, katılımcılara rehberlik edecek ve pull request'ler hakkında detaylı geri bildirim sağlayacak. En fazla katkı sağlayan katılımcılar, beğenilen açık kaynak projelerine long-term contributor olma fırsatı elde edebilecek.",
    date: "2025-12-10",
    time: "18:00",
    location: "İnovasyon Merkezi",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    isPast: true,
    attendees: 105,
    registrationLink: "https://forms.gle/acik-kaynak-hackathon-2025",
  },
];

export const galleryItems: GalleryItem[] = [
  // Teknoloji Zirvesi 2025
  { id: "1", src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", alt: "Teknoloji Zirvesi Sahne", category: "Teknoloji Zirvesi 2025", eventTitle: "Teknoloji Zirvesi 2025", date: "2025-11-15" },
  { id: "2", src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80", alt: "Teknoloji Zirvesi Konuşmacı", category: "Teknoloji Zirvesi 2025", eventTitle: "Teknoloji Zirvesi 2025", date: "2025-11-15" },
  { id: "3", src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80", alt: "Teknoloji Zirvesi Katılımcılar", category: "Teknoloji Zirvesi 2025", eventTitle: "Teknoloji Zirvesi 2025", date: "2025-11-15" },
  { id: "4", src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80", alt: "Teknoloji Zirvesi Panel", category: "Teknoloji Zirvesi 2025", eventTitle: "Teknoloji Zirvesi 2025", date: "2025-11-15" },

  // Açık Kaynak Hackathon
  { id: "5", src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80", alt: "Hackathon Kodlama", category: "Açık Kaynak Hackathon", eventTitle: "Açık Kaynak Hackathon", date: "2025-12-10" },
  { id: "6", src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80", alt: "Hackathon Takım Çalışması", category: "Açık Kaynak Hackathon", eventTitle: "Açık Kaynak Hackathon", date: "2025-12-10" },
  { id: "7", src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80", alt: "Hackathon Sunum", category: "Açık Kaynak Hackathon", eventTitle: "Açık Kaynak Hackathon", date: "2025-12-10" },
  { id: "8", src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80", alt: "Hackathon Ödül Töreni", category: "Açık Kaynak Hackathon", eventTitle: "Açık Kaynak Hackathon", date: "2025-12-10" },

  // Mobil Uygulama Hackathon
  { id: "9", src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80", alt: "Mobil Hackathon Kodlama", category: "Mobil Uygulama Hackathon", eventTitle: "Mobil Uygulama Hackathon", date: "2026-01-20" },
  { id: "10", src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80", alt: "Mobil Hackathon Grup Çalışması", category: "Mobil Uygulama Hackathon", eventTitle: "Mobil Uygulama Hackathon", date: "2026-01-20" },
  { id: "11", src: "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=600&q=80", alt: "Mobil Hackathon Sunum", category: "Mobil Uygulama Hackathon", eventTitle: "Mobil Uygulama Hackathon", date: "2026-01-20" },
  { id: "12", src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80", alt: "Mobil Hackathon Demo", category: "Mobil Uygulama Hackathon", eventTitle: "Mobil Uygulama Hackathon", date: "2026-01-20" },

  // Cloud Computing Hackathon
  { id: "13", src: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=600&q=80", alt: "Cloud Hackathon Setup", category: "Cloud Computing Hackathon", eventTitle: "Cloud Computing Hackathon", date: "2026-02-05" },
  { id: "14", src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&q=80", alt: "Cloud Hackathon Teamwork", category: "Cloud Computing Hackathon", eventTitle: "Cloud Computing Hackathon", date: "2026-02-05" },
  { id: "15", src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&q=80", alt: "Cloud Hackathon Presentation", category: "Cloud Computing Hackathon", eventTitle: "Cloud Computing Hackathon", date: "2026-02-05" },
  { id: "16", src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80", alt: "Cloud Hackathon Final", category: "Cloud Computing Hackathon", eventTitle: "Cloud Computing Hackathon", date: "2026-02-05" },

  // IoT Hackathon
  { id: "17", src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80", alt: "IoT Hackathon Devices", category: "IoT Hackathon", eventTitle: "IoT Hackathon", date: "2026-03-10" },
  { id: "18", src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80", alt: "IoT Hackathon Workshop", category: "IoT Hackathon", eventTitle: "IoT Hackathon", date: "2026-03-10" },
  { id: "19", src: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&q=80", alt: "IoT Hackathon Testing", category: "IoT Hackathon", eventTitle: "IoT Hackathon", date: "2026-03-10" },
  { id: "20", src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80", alt: "IoT Hackathon Demo", category: "IoT Hackathon", eventTitle: "IoT Hackathon", date: "2026-03-10" },

  // Kariyer Günleri
  { id: "21", src: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=600&q=80", alt: "Kariyer Günü Stand", category: "Kariyer Günleri", eventTitle: "Kariyer Günleri", date: "2026-03-10" },
  { id: "22", src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&q=80", alt: "Kariyer Günü Networking", category: "Kariyer Günleri", eventTitle: "Kariyer Günleri", date: "2026-03-10" },
  { id: "23", src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&q=80", alt: "Kariyer Günü Konuşma", category: "Kariyer Günleri", eventTitle: "Kariyer Günleri", date: "2026-03-10" },
  { id: "24", src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&q=80", alt: "Kariyer Günü İşler", category: "Kariyer Günleri", eventTitle: "Kariyer Günleri", date: "2026-03-10" },

  // Web Geliştirme Workshop
  { id: "25", src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80", alt: "Web Workshop Kodlama", category: "Web Geliştirme Workshop", eventTitle: "Web Geliştirme Workshop", date: "2026-03-20" },
  { id: "26", src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80", alt: "Web Workshop Grup", category: "Web Geliştirme Workshop", eventTitle: "Web Geliştirme Workshop", date: "2026-03-20" },
  { id: "27", src: "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=600&q=80", alt: "Web Workshop Eğitim", category: "Web Geliştirme Workshop", eventTitle: "Web Geliştirme Workshop", date: "2026-03-20" },
  { id: "28", src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80", alt: "Web Workshop Proje", category: "Web Geliştirme Workshop", eventTitle: "Web Geliştirme Workshop", date: "2026-03-20" },

  // Siber Güvenlik Semineri
  { id: "29", src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80", alt: "Siber Güvenlik Sahne", category: "Siber Güvenlik Semineri", eventTitle: "Siber Güvenlik Semineri", date: "2026-02-28" },
  { id: "30", src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80", alt: "Siber Güvenlik Demo", category: "Siber Güvenlik Semineri", eventTitle: "Siber Güvenlik Semineri", date: "2026-02-28" },
  { id: "31", src: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&q=80", alt: "Siber Güvenlik Katılımcılar", category: "Siber Güvenlik Semineri", eventTitle: "Siber Güvenlik Semineri", date: "2026-02-28" },
  { id: "32", src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80", alt: "Siber Güvenlik Q&A", category: "Siber Güvenlik Semineri", eventTitle: "Siber Güvenlik Semineri", date: "2026-02-28" },

  // Teknoloji Zirvesi 2026
  { id: "33", src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", alt: "Zirvesi 2026 Açılış", category: "Teknoloji Zirvesi 2026", eventTitle: "Teknoloji Zirvesi 2026", date: "2026-04-15" },
  { id: "34", src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80", alt: "Zirvesi 2026 Konuşmacı", category: "Teknoloji Zirvesi 2026", eventTitle: "Teknoloji Zirvesi 2026", date: "2026-04-15" },
  { id: "35", src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80", alt: "Zirvesi 2026 Panel", category: "Teknoloji Zirvesi 2026", eventTitle: "Teknoloji Zirvesi 2026", date: "2026-04-15" },
  { id: "36", src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80", alt: "Zirvesi 2026 Katılımcılar", category: "Teknoloji Zirvesi 2026", eventTitle: "Teknoloji Zirvesi 2026", date: "2026-04-15" },
];
