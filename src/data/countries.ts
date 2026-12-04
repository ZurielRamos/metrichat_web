// Indicativos para las herramientas de WhatsApp. Colombia primero (mercado principal).
export const COUNTRIES: { code: string; name: string }[] = [
  { code: "57", name: "Colombia" },
  { code: "52", name: "México" },
  { code: "54", name: "Argentina" },
  { code: "56", name: "Chile" },
  { code: "51", name: "Perú" },
  { code: "593", name: "Ecuador" },
  { code: "58", name: "Venezuela" },
  { code: "598", name: "Uruguay" },
  { code: "595", name: "Paraguay" },
  { code: "591", name: "Bolivia" },
  { code: "506", name: "Costa Rica" },
  { code: "507", name: "Panamá" },
  { code: "502", name: "Guatemala" },
  { code: "503", name: "El Salvador" },
  { code: "504", name: "Honduras" },
  { code: "505", name: "Nicaragua" },
  { code: "1", name: "EE. UU. / R. Dominicana" },
  { code: "34", name: "España" },
];

// Construye https://wa.me/<número>?text=<mensaje>. Devuelve null si el número no es válido.
export function buildWhatsAppLink(country: string, rawNumber: string, message: string): string | null {
  let digits = rawNumber.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.startsWith(country) && digits.length > country.length + 6) digits = digits.slice(country.length);
  if (digits.length < 6 || digits.length > 12) return null;
  const text = message.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
  return `https://wa.me/${country}${digits}${text}`;
}
