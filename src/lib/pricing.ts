// Precios del sitio. Salen de la configuración de planes del admin (API pública de la app):
// se leen al construir el sitio y el navegador los actualiza al cargar la página. Si la API no
// responde, se usan los valores de respaldo de config.ts.
import { APP, PRICING } from "../config";
import { fromApi, type PeriodId, type Pricing } from "./pricing-client";

export * from "./pricing-client";

const fallback: Pricing = { ...PRICING, source: "config" };

async function load(): Promise<Pricing> {
  try {
    const res = await fetch(`${APP.apiUrl}/public/plans`, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = fromApi(await res.json(), PRICING.copPerUsd);
    if (parsed) return { ...parsed, source: "api" };
  } catch {
    /* sin API al construir: se usan los valores de respaldo */
  }
  return fallback;
}

/** Precios para construir las páginas (se piden una sola vez por build). */
export const PRICES: Pricing = await load();

/** Período que aparece seleccionado al cargar la página. */
export const DEFAULT_PERIOD: PeriodId = "annual";
