
exports.notify = (message, type = 'info') => {
  const timestamp = new Date().toLocaleString('tr-TR');
  console.log(`[BİLDİRİM - ${timestamp}] [${type.toUpperCase()}]: ${message}`);
};

exports.formatMessage = (user, text) => {
  return {
    from: user,
    body: text,
    time: new Date()
  };
};
