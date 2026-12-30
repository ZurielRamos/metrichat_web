// Opciones del registro. Deben coincidir con las reglas del backend (backend/src/signup/signup.rules.ts).

/** Países para el WhatsApp de contacto. */
export const PHONE_COUNTRIES: { code: string; name: string }[] = [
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

export const TEAM_SIZES = [
  { value: "1-2", label: "1 a 2 personas" },
  { value: "3-4", label: "3 a 4 personas" },
  { value: "5-10", label: "5 a 10 personas" },
  { value: "11+", label: "Más de 10" },
];

export const ROLES = [
  { value: "owner", label: "Dueño o gerente" },
  { value: "sales", label: "Ventas" },
  { value: "marketing", label: "Marketing" },
  { value: "support", label: "Atención al cliente" },
  { value: "operations", label: "Operaciones" },
  { value: "it", label: "Tecnología" },
  { value: "other", label: "Otro" },
];

/** Misma regla del servidor: en Colombia, un celular de 10 dígitos que empieza por 3. */
export function isPhoneValid(country: string, raw: string): boolean {
  let digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.startsWith(country) && digits.length > country.length + 6) digits = digits.slice(country.length);
  return country === "57" ? /^3\d{9}$/.test(digits) : digits.length >= 7 && digits.length <= 12;
}
