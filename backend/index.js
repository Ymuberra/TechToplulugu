const express = require('express');
const cors = require('cors');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
const cookieParser = require('cookie-parser');
const crypto = require('crypto');
require('dotenv').config();
const pool = require('./model/db');
const fs = require('fs');

// Routes
const eventRoutes = require('./router/events');
const announcementRoutes = require('./router/announcements');
const authRoutes = require('./router/auth');
const galleryRoutes = require('./router/gallery');
const memberRoutes = require('./router/members');
const achievementRoutes = require('./router/achievements');
const boardRoutes = require('./router/board');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Uploads klasörü kontrolü
const uploadDir = path.join(__dirname, 'uploads');
const galleryDir = path.join(uploadDir, 'gallery');

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
if (!fs.existsSync(galleryDir)) fs.mkdirSync(galleryDir);

// Middleware
app.use(cors({ origin: true, credentials: true }));
const csrfProtection = require('./middleware/csrf');
const isAuth = require('./middleware/isAuth');
const sessionConfig = require('./middleware/config_Session');

app.use(sessionConfig); // Oturum yönetimini aktif et
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- İSTEK TAKİPÇİSİ ---
app.use((req, res, next) => {
  console.log(`[İSTEK] ${req.method} ${req.path}`);
  next();
});

// --- CSRF Koruma Sistemi ---
app.get('/api/csrf-token', (req, res) => {
  let token = req.cookies.csrfToken;
  if (!token) {
    token = crypto.randomBytes(32).toString('hex');
  }
  res.cookie('csrfToken', token, {
    httpOnly: false,
    secure: false,
    sameSite: 'lax',
    path: '/'
  });
  res.json({ csrfToken: token });
});

// Güvenlik ve Yetki Middleware'lerini Uygula
app.use('/api', csrfProtection);
app.use('/api/admin', isAuth);

app.use('/uploads', express.static(path.resolve(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

// Ana Sayfa Karşılama Ekranı
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'welcome.html'));
});

// Ziyaretçi Kaydı API (GET olarak güncellendi)
app.get('/api/log-visit', async (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const connection = await pool.getConnection();

    // Bu IP son 24 saat içinde kaydedilmiş mi?
    const [lastVisit] = await connection.query(
      'SELECT visited_at FROM visitor_logs WHERE ip_address = ? ORDER BY visited_at DESC LIMIT 1',
      [ip]
    );

    let shouldInsert = true;
    if (lastVisit.length > 0) {
      const lastVisitTime = new Date(lastVisit[0].visited_at).getTime();
      const now = new Date().getTime();
      const diffHours = (now - lastVisitTime) / (1000 * 60 * 60);

      if (diffHours < 24) {
        shouldInsert = false; // 24 saat geçmediyse sayma
      }
    }

    if (shouldInsert) {
      await connection.query('INSERT INTO visitor_logs (ip_address) VALUES (?)', [ip]);
      console.log(`Yeni ziyaretçi kaydedildi: ${ip}`);
    }

    connection.release();
    res.json({ success: true, counted: shouldInsert, ip: ip });
  } catch (err) {
    console.error('Ziyaretçi kaydı hatası:', err);
    res.status(500).json({ error: 'Sistem hatası' });
  }
});

// İstatistik API
app.get('/api/stats', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [visitorResult] = await connection.query('SELECT COUNT(*) as total_visitors FROM visitor_logs');
    const [memberResult] = await connection.query('SELECT COUNT(*) as total_members FROM members');
    connection.release();

    res.json({
      total_visitors: visitorResult[0].total_visitors,
      total_members: 300 + memberResult[0].total_members
    });
  } catch (err) {
    res.status(500).json({ error: 'Stats error' });
  }
});

// --- ROUTES ---
const sitemapRoutes = require('./router/sitemap');
app.use('/sitemap.xml', sitemapRoutes);
const adminRoutes = require('./router/admin');
app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);

app.use('/api/events', eventRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api/board', boardRoutes);

// Socket.io - Online Ziyaretçi Takibi
let onlineUsers = 0;
io.on('connection', (socket) => {
  onlineUsers++;
  io.emit('onlineCount', onlineUsers);
  socket.on('disconnect', () => {
    onlineUsers--;
    io.emit('onlineCount', onlineUsers);
  });
});

// --- HATA YAKALAYICI ---
app.use((err, req, res, next) => {
  console.error('[SUNUCU HATASI]:', err);
  res.status(500).json({ error: 'Sunucu hatası oluştu' });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`Server + Socket.io çalışıyor: http://localhost:${PORT}`);
});
