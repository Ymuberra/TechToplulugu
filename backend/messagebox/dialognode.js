/**
 * dialognode.js - Mesajlaşma ve Diyalog Mantığı
 */
module.exports = {
  createDialog: (title, message) => {
    return { title, message, createdAt: new Date() };
  }
};
