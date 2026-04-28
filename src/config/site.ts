export const SITE = {
  name: "senLocAuto",
  tagline: "Votre partenaire automobile au Sénégal",
  whatsapp: "221771934674", // format international sans +
  phoneDisplay: "+221 77 193 46 74",
  email: "contact@senlocauto.sn",
  address: "VDN, Dakar, Sénégal",
  mapsQuery: "VDN+Dakar+Senegal",
};

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
