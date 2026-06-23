import { io } from "socket.io-client";

// Tek bir paylaşılan (singleton) socket bağlantısı oluşturuyoruz
export const socket = io(`http://${window.location.hostname}:5001`);
