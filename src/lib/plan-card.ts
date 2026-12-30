// Tarjeta de un plan en HTML. La usan el build (HTML inicial, para buscadores) y el navegador
// (cuando llegan los planes al día desde la API), así las dos se ven exactamente igual.
import { quote, type Period, type Plan } from "./pricing-client";

const ICONS = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};
const icon = (name: keyof typeof ICONS, cls: string) =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type Currency = "USD" | "COP";

export function money(usd: number, cur: Currency, copPerUsd: number): string {
  return new Intl.NumberFormat("es-CO", { maximumFractionDigits: cur === "USD" ? 2 : 0 }).format(cur === "USD" ? usd : Math.round(usd * copPerUsd));
}

export function planCardHtml(plan: Plan, period: Period, cur: Currency, copPerUsd: number, signupUrl: string, index = 0): string {
  const q = quote(plan, period);
  const pop = plan.isPopular;
  const muted = pop ? "text-brand-200" : "text-slate-500";
  const check = `h-4 w-4 shrink-0 ${pop ? "text-accent-400" : "text-accent-600"}`;
  const badgeBox = `mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${pop ? "bg-accent-400 text-brand-900" : "bg-accent-50 text-accent-600"}`;
  const m = (usd: number) => money(usd, cur, copPerUsd);
  const total = period.months > 1 ? `Pagas $${m(q.total)} ${cur} cada ${period.months} meses` : "Pago mes a mes";
  const perks = ["Un solo saldo de créditos para todas las funciones", ...plan.perks]
    .map((p) => `<p class="mt-2 flex gap-2 text-xs ${muted}">${icon("check", check)}${esc(p)}</p>`)
    .join("");
  return `
<article data-plan="${esc(plan.key)}" class="relative flex flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 ${pop ? "bg-gradient-to-b from-brand-800 to-brand-900 text-white shadow-2xl shadow-brand-800/40 ring-2 ring-accent-400" : "bg-white ring-1 ring-slate-200 hover:shadow-xl"}" data-reveal style="--d:${index * 100}ms">
  ${pop ? '<span class="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent-400 px-4 py-1 text-xs font-extrabold text-brand-900 shadow-lg shadow-accent-500/40">★ Más popular</span>' : ""}
  <h3 class="text-2xl font-extrabold">${esc(plan.name)}</h3>
  <p class="mt-2 min-h-[4.5rem] text-sm ${muted}">${esc(plan.description)}</p>
  <p class="mt-6 flex items-baseline gap-1.5">
    <span class="text-4xl font-extrabold tracking-tight xl:text-5xl">${m(q.perMonth)}</span>
    <span class="text-sm font-bold ${pop ? "text-accent-300" : "text-accent-600"}">${cur}</span>
  </p>
  <p class="text-sm ${muted}">Por cuenta/mes</p>
  <p class="mt-3 min-h-[2.5rem] text-xs ${pop ? "text-brand-300" : "text-slate-500"}">${total}</p>
  <hr class="my-6 ${pop ? "border-white/15" : "border-slate-100"}" />
  <div class="space-y-4">
    <div class="flex items-start gap-3">
      <span class="${badgeBox}">${icon("users", "h-4 w-4")}</span>
      <div>
        <p class="text-xl font-extrabold leading-tight">${plan.maxUsers} ${plan.maxUsers === 1 ? "usuario" : "usuarios"}</p>
        <p class="text-xs ${muted}">Usuario adicional: $${m(plan.extraUserPriceUsd)} ${cur}/mes</p>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <span class="${badgeBox}">${icon("sparkle", "h-4 w-4")}</span>
      <div>
        <p class="text-xl font-extrabold leading-tight">${new Intl.NumberFormat("es-CO").format(plan.creditsPerMonth)}</p>
        <p class="text-xs ${muted}">créditos/mes para toda la cuenta</p>
      </div>
    </div>
  </div>
  <div class="mt-3">${perks}</div>
  <div class="mt-auto pt-8">
    <a href="${esc(signupUrl)}" class="btn w-full ${pop ? "btn-accent" : "btn-outline !border-brand-800 !text-brand-900 hover:!bg-brand-50"}">Inicia gratis</a>
    <p class="mt-2 text-center text-[11px] ${muted}">7 días gratis, sin tarjeta</p>
  </div>
</article>`;
}

/** Filas de la tabla de paquetes de créditos. */
export function packageRowsHtml(packages: { name: string; credits: number; priceUsd: number }[], cur: Currency, copPerUsd: number): string {
  return packages
    .map((p) => {
      const per1000 = (p.priceUsd / p.credits) * 1000;
      return `<tr class="border-b border-slate-100 last:border-0">
  <td class="py-2.5 pr-3 font-semibold text-slate-800">${new Intl.NumberFormat("es-CO").format(p.credits)} créditos</td>
  <td class="py-2.5 pr-3 text-right font-bold text-slate-900">$${money(p.priceUsd, cur, copPerUsd)} <span class="text-xs font-semibold text-slate-500">${cur}</span></td>
  <td class="py-2.5 text-right text-xs text-slate-500">$${money(per1000, cur, copPerUsd)} por cada 1.000</td>
</tr>`;
    })
    .join("");
}
