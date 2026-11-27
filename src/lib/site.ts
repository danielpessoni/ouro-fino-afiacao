// ============================================================
// PERSONALIZE AQUI: dados da oficina (nome, links, endereço, horários)
// ============================================================
export const SITE = {
  name: "Afiação Ouro Fino",
  tagline: "Afiação profissional de alicates e instrumentos de manicure, pedicure e podologia.",
  since: 2005,
  // Link da ficha do Google (GBP) / rota no GPS
  googleUrl: "https://www.google.com/maps/dir/?api=1&destination=Rua+Augusta+1500+Sao+Paulo+SP",
  // WhatsApp: troque pelo número com DDI+DDD (somente dígitos)
  whatsappUrl:
    "https://wa.me/5511999999999?text=" +
    encodeURIComponent("Olá! Quero afiar meus instrumentos. Qual o horário de atendimento?"),
  // Embed do mapa: Google Maps > Compartilhar > Incorporar mapa (copie o src do iframe)
  mapEmbedUrl: "https://www.google.com/maps?q=Rua+Augusta+1500+Sao+Paulo+SP&output=embed",
  address: {
    street: "Rua Augusta, 1500 — Sala 12",
    district: "Consolação",
    city: "São Paulo — SP",
    zip: "CEP 01304-001",
  },
  hours: ["Seg a Sex: 9h às 18h", "Sábado: 9h às 13h", "Domingo e feriados: fechado"],
  social: {
    youtube: "https://youtube.com/@suaoficina",
    instagram: "https://instagram.com/suaoficina",
    tiktok: "https://tiktok.com/@suaoficina",
  },
};
