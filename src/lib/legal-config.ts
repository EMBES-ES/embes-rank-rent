export const legalIdentity = {
  name: "Asociación Juvenil EMBES — Empowering Modern Business & Everyday Services",
  nif: process.env.NEXT_PUBLIC_LEGAL_NIF?.trim() || null,
  registrationNumber:
    process.env.NEXT_PUBLIC_LEGAL_REGISTRATION_NUMBER?.trim() || null,
  registry: "Registro de Asociaciones de la Comunitat Valenciana",
  address:
    "Calle Río Adra 24, 5.º C, puerta 9, 12006 Castellón de la Plana (Castellón), España",
  email: "hola@embes.es",
  website: "https://embes.es",
} as const;

export const LEGAL_UPDATED_AT = "20 de agosto de 2026";
