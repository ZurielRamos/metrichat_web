// Tipos y cálculos de precios sin dependencias: los usa el navegador y el build del sitio.
export type PeriodId = "monthly" | "quarterly" | "semiannual" | "annual";

export interface Period {
  id: PeriodId;
  label: string;
  months: number;
  discountPercent: number;
}

export interface Plan {
  key: string;
  name: string;
  description: string;
  perks: string[];
  priceUsd: number;
  creditsPerMonth: number;
  maxUsers: number;
  extraUserPriceUsd: number;
  isPopular: boolean;
}

export interface CreditPackage {
  name: string;
  credits: number;
  priceUsd: number;
}

export interface Pricing {
  periods: Period[];
  plans: Plan[];
  /** Paquetes de créditos adicionales que se compran desde la app. */
  packages: CreditPackage[];
  copPerUsd: number;
  /** De dónde salieron los datos al construir. */
  source: "api" | "config";
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Igual que en el backend: precio mensual × meses, menos el descuento del período. */
export function quote(plan: Pick<Plan, "priceUsd" | "extraUserPriceUsd">, period: Period, extraUsers = 0) {
  const monthlyList = round2(plan.priceUsd + Math.max(0, extraUsers) * plan.extraUserPriceUsd);
  const total = round2(monthlyList * period.months * (1 - period.discountPercent / 100));
  return { total, perMonth: round2(total / period.months), savings: round2(monthlyList * period.months - total) };
}

/** Convierte la respuesta de GET /public/plans al formato del sitio. */
export function fromApi(data: any, fallbackRate = 3500): Omit<Pricing, "source"> | null {
  if (!data || !Array.isArray(data.plans) || !Array.isArray(data.periods) || data.plans.length === 0) return null;
  return {
    periods: data.periods.map((p: any) => ({ id: p.id, label: p.label, months: Number(p.months), discountPercent: Number(p.discountPercent) || 0 })),
    plans: data.plans.map((p: any) => ({
      key: String(p.key),
      name: String(p.name),
      description: String(p.description ?? ""),
      perks: Array.isArray(p.perks) ? p.perks.map(String) : [],
      priceUsd: Number(p.priceUsd),
      creditsPerMonth: Number(p.creditsPerMonth),
      maxUsers: Number(p.maxUsers),
      extraUserPriceUsd: Number(p.extraUserPriceUsd),
      isPopular: !!p.isPopular,
    })),
    packages: Array.isArray(data.packages)
      ? data.packages.map((p: any) => ({ name: String(p.name), credits: Number(p.credits), priceUsd: Number(p.priceUsd) })).filter((p: CreditPackage) => p.credits > 0)
      : [],
    copPerUsd: Number(data.rate?.copPerUsd) > 0 ? Number(data.rate.copPerUsd) : fallbackRate,
  };
}

