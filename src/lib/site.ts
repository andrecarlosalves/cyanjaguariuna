// Todas as informações da unidade ficam aqui. Para mudar telefone, cidades ou links,
// edite apenas este arquivo.

export const SITE = {
  name: "Cyan Certificadora Digital — Unidade Jaguariúna",
  shortName: "Cyan Jaguariúna",
  url: "https://www.cyanjaguariuna.com.br",
  slogan: "Tecnologia a favor do seu dia a dia!",
  founded: "2019",
  phoneDisplay: "(19) 97401-2771",
  phoneE164: "+5519974012771",
  whatsapp: "5519974012771",
  address: {
    street: "Rua Silvia Bueno, 259 — Centro",
    city: "Jaguariúna",
    state: "SP",
    zip: "13910-005",
  },
  // Perfil da Empresa no Google (horário, avaliações e rota)
  googleProfile: "https://share.google/8LpzDmRsz7j8MHcjG",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Rua+Silvia+Bueno+259+Centro+Jaguari%C3%BAna+SP+13910-005",
  mapEmbed:
    "https://www.google.com/maps?q=Rua+Silvia+Bueno,+259+-+Centro,+Jaguari%C3%BAna+-+SP,+13910-005&output=embed",
  instagram: "https://www.instagram.com/cyanjaguariuna",
  instagramHandle: "@cyanjaguariuna",
  facebook: "https://www.facebook.com/share/1Faf2nuT1f/",
  privacyOfficer: "Camila Granghelli Oliveira",
  rating: { score: "5,0" },
} as const;

// Cidades atendidas. x/y são posições aproximadas no mapa ilustrativo (viewBox 460×420).
export const CITIES = [
  { name: "Holambra", x: 158, y: 142, anchor: "middle" },
  { name: "Santo Antônio de Posse", x: 258, y: 118, anchor: "middle" },
  { name: "Pedreira", x: 300, y: 246, anchor: "start" },
  { name: "Amparo", x: 380, y: 198, anchor: "end" },
  { name: "Artur Nogueira", x: 92, y: 100, anchor: "middle" },
  { name: "Paulínia", x: 100, y: 262, anchor: "middle" },
  { name: "Campinas", x: 168, y: 350, anchor: "start" },
] as const;

export const CITY_NAMES = ["Jaguariúna", ...CITIES.map((c) => c.name)];

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
