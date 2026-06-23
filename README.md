# TechToplulugu Web Platformu

## 📌 Proje Hakkında

TechToplulugu, üniversite teknoloji topluluğunun etkinliklerini, duyurularını, galeri içeriklerini ve topluluk üyelerine yönelik bilgilendirmeleri yönetebilmek amacıyla geliştirilmiş tam kapsamlı bir web platformudur.

Proje, kullanıcıların topluluk faaliyetlerini takip edebilmesini sağlarken, yönetici paneli üzerinden içeriklerin dinamik olarak yönetilmesine olanak tanımaktadır.

---

## 🚀 Özellikler

### Kullanıcı Tarafı

* Ana sayfa
* Hakkımızda sayfası
* Duyurular
* Etkinlikler
* Galeri
* Topluluk tanıtımı
* Responsive tasarım
* Gerçek zamanlı bildirim desteği

### Yönetici Paneli

* Güvenli giriş sistemi
* Duyuru yönetimi
* Etkinlik yönetimi
* Galeri yönetimi
* Yönetim kurulu içerikleri yönetimi
* Üye içerikleri yönetimi
* İçerik ekleme, düzenleme ve silme işlemleri

---

## 🏗 Sistem Mimarisi

Proje iki ana bileşenden oluşmaktadır:

### Frontend

Kullanıcı arayüzü React tabanlı olarak geliştirilmiştir.

Kullanılan teknolojiler:

* React
* TypeScript
* Vite
* Tailwind CSS
* Shadcn UI
* Socket.IO Client

### Backend

Sunucu tarafı Node.js tabanlı olarak geliştirilmiştir.

Kullanılan teknolojiler:

* Node.js
* Express.js
* MySQL
* Socket.IO
* JWT Authentication
* Multer
* Express Session
* CSRF Koruması

---

## 🗄 Veritabanı

Sistem MySQL veritabanı kullanmaktadır.

Veritabanında;

* Kullanıcı bilgileri
* Yönetici hesapları
* Duyurular
* Etkinlikler
* Galeri içerikleri
* Yönetim kurulu üyeleri
* Ziyaretçi istatistikleri

saklanmaktadır.

Veritabanı bağlantı bilgileri güvenlik amacıyla `.env` dosyası üzerinden yönetilmektedir.

---

## 🔐 Güvenlik

Projede çeşitli güvenlik mekanizmaları uygulanmıştır:

* JWT tabanlı kimlik doğrulama
* Session yönetimi
* CSRF koruması
* Yetkilendirme kontrolleri
* Güvenli dosya yükleme işlemleri
* Ortam değişkenleri (.env) kullanımı

---

## 📂 Proje Yapısı

```text
TechToplulugu
│
├── backend
│   ├── controller
│   ├── middleware
│   ├── model
│   ├── router
│   ├── scripts
│   ├── uploads
│   └── views
│
└── frontend
    ├── src
    ├── public
    ├── components
    ├── pages
    └── assets
```

---

## ⚙️ Kurulum

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🎯 Projenin Amacı

Bu proje, teknoloji topluluğunun dijital ortamda daha etkin yönetilebilmesini sağlamak, etkinlik ve duyuru süreçlerini merkezi bir sistem üzerinden yürütmek ve üyeler ile topluluk arasındaki etkileşimi artırmak amacıyla geliştirilmiştir.

---

## 👩‍💻 Geliştirici

**Müberra Yurdakul**

Samsun Üniversitesi
Yazılım Mühendisliği

2025 – 2026
