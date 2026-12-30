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

// Precios de respaldo: el sitio toma los reales de la configuración de planes del admin
// (Admin → Configuración → Planes) vía la API pública. Estos valores solo se usan si la API no
// responde al construir el sitio. Precio por cuenta en USD al mes; los períodos largos aplican
// el descuento indicado.
export const PRICING = {
  // Referencia para mostrar COP si la API no trae la tasa del día.
  copPerUsd: 3500,
  periods: [
    { id: "monthly", label: "Mensual", months: 1, discountPercent: 0 },
    { id: "quarterly", label: "Trimestral", months: 3, discountPercent: 10 },
    { id: "semiannual", label: "Semestral", months: 6, discountPercent: 20 },
    { id: "annual", label: "Anual", months: 12, discountPercent: 33 },
  ] as { id: "monthly" | "quarterly" | "semiannual" | "annual"; label: string; months: number; discountPercent: number }[],
  plans: [
    { key: "basico", name: "Básico", description: "Para equipos pequeños que buscan funciones de IA básicas", priceUsd: 25, creditsPerMonth: 3000, maxUsers: 2, extraUserPriceUsd: 10, isPopular: false, perks: [] as string[] },
    { key: "avanzado", name: "Avanzado", description: "Para equipos en desarrollo que buscan automatizar con IA", priceUsd: 57, creditsPerMonth: 10000, maxUsers: 5, extraUserPriceUsd: 10, isPopular: false, perks: ["Soporte prioritario"] },
    { key: "pro", name: "Pro", description: "Para equipos consolidados que implementan IA avanzada", priceUsd: 99, creditsPerMonth: 25000, maxUsers: 10, extraUserPriceUsd: 10, isPopular: true, perks: ["Implementación y acompañamiento incluidos", "Soporte prioritario"] },
  ],
  // Paquetes de créditos adicionales (respaldo; los reales salen de Configuración → Créditos).
  packages: [
    { name: "1.000 créditos", credits: 1000, priceUsd: 12 },
    { name: "5.000 créditos", credits: 5000, priceUsd: 50 },
    { name: "15.000 créditos", credits: 15000, priceUsd: 135 },
  ],
};
