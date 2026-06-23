const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

// Dosya yükleme konumu ve dosya adı ayarları
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/gallery/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const cleanFileName = file.originalname.replace(/[^a-z0-9.]/gi, '-').toLowerCase();
    cb(null, uniqueSuffix + '-' + cleanFileName);
  }
});

// Dosya tipi kontrolü
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Sadece resim dosyaları (.jpg, .png, .webp vb.) yüklenebilir!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // Max 50MB
  fileFilter: fileFilter
});

module.exports = upload;
