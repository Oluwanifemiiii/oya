/** Launch is Lagos only. Areas are what buyers see on listings and storefronts ("Ikeja, Lagos"). */
export const STATES = ["Lagos"] as const;

export const LAGOS_AREAS = [
  "Agege", "Ajah", "Alimosho", "Apapa", "Badagry", "Ebute Metta", "Egbeda", "Epe", "Festac", "Gbagada",
  "Ikeja", "Ikorodu", "Ikotun", "Ikoyi", "Ilupeju", "Isolo", "Ketu", "Lagos Island", "Lekki", "Magodo",
  "Maryland", "Mushin", "Ogba", "Ojo", "Ojodu", "Oshodi", "Sangotedo", "Surulere", "Victoria Island", "Yaba",
] as const;

export type LagosArea = (typeof LAGOS_AREAS)[number];
