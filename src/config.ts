// Ajustar antes de publicar.
// WhatsApp: 3203191584 con indicativo de Colombia (+57).
const WHATSAPP = "573203191584";
export const SITE = {
  name: "Metri.chat",
  demoUrl: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola, quiero agendar una demostración de Metri.chat")}`,
  loginUrl: "https://crm.metri.chat",
  // Registro con prueba gratis: el formulario vive en este sitio (/registro) y usa la API de la app.
  signupUrl: "/registro",
  whatsappUrl: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola, quiero información sobre Metri.chat")}`,
  email: "soporte@metri.chat",
};

// Aplicación y API que usa el registro. PUBLIC_API_URL / PUBLIC_APP_URL permiten probar contra otro entorno.
export const APP = {
  url: (import.meta.env.PUBLIC_APP_URL || "https://crm.metri.chat").replace(/\/$/, ""),
  apiUrl: (import.meta.env.PUBLIC_API_URL || "https://crm.metri.chat/api").replace(/\/$/, ""),
  // Cliente OAuth de Google de la app. www.metri.chat debe estar en sus "Orígenes de JavaScript autorizados".
  googleClientId: import.meta.env.PUBLIC_GOOGLE_CLIENT_ID || "184434314249-50qqpe7sqj1a2qtn319git947v0ohi8u.apps.googleusercontent.com",
  salesWhatsapp: WHATSAPP,
};

// Precios por usuario. La base es el precio de 1 mes; los demás períodos aplican un factor.
// Factor = 1 - descuento. El de 6 meses (0.8) deja el Básico en $20, igual que Kommo, y los
// factores de 9, 12 y 24 meses conservan la misma escala relativa de Kommo.
export const PRICING = {
  // Referencia para mostrar COP. Ajustar al tipo de cambio real o a la moneda de facturación.
  copPerUsd: 3513.4,
  // Período seleccionado al cargar la página.
  defaultMonths: 6,
  periods: [
    { months: 3, label: "3 meses", factor: 0.9 }, // trimestral (supuesto: 10%)
    { months: 6, label: "6 meses", factor: 0.8 },
    { months: 9, label: "9 meses", factor: 0.712 },
    { months: 12, label: "1 año", factor: 0.668 },
  ],
  plans: [
    { id: "basico", name: "Básico", desc: "Para equipos pequeños que buscan funciones de IA básicas", credits: 3000, monthly: 25 },
    { id: "avanzado", name: "Avanzado", desc: "Para equipos en desarrollo que buscan automatizar con IA", credits: 10000, monthly: 57, perks: ["Soporte prioritario"] },
    { id: "pro", name: "Pro", desc: "Para equipos consolidados que implementan IA avanzada", credits: 25000, monthly: 99, popular: true, perks: ["Implementación y acompañamiento incluidos", "Soporte prioritario"] },
  ],
};
