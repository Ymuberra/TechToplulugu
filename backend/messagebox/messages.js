
const messages = {
  success: {
    FETCH_OK: 'Veriler başarıyla getirildi.',
    CREATE_OK: 'Kayıt başarıyla oluşturuldu.',
    UPDATE_OK: 'Kayıt başarıyla güncellendi.',
    DELETE_OK: 'Kayıt başarıyla silindi.',
    LOGIN_OK: 'Giriş başarılı, hoş geldiniz!'
  },
  error: {
    DB_ERROR: 'Veritabanı bağlantısında bir sorun oluştu.',
    NOT_FOUND: 'İstenen kaynak bulunamadı.',
    UNAUTHORIZED: 'Bu işlemi yapmak için yetkiniz yok.',
    VALIDATION_FAILED: 'Lütfen tüm alanları doğru doldurduğunuzdan emin olun.',
    SERVER_ERROR: 'Sunucu tarafında beklenmedik bir hata oluştu.'
  }
};

module.exports = messages;
