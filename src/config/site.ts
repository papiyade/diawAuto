export const SITE = {
  name: "Diaw Bichri Auto",
  tagline: "Votre partenaire automobile au Sénégal",
  whatsapp: "221785004145", // format international sans +
  phoneDisplay: "+221 78 500 41 45",
  email: "diawsouley912@gmail.com",
  address: "VDN, Dakar, Sénégal",
  mapsQuery: "VDN+Dakar+Senegal",
};

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
