import type { APIRoute } from "astro";
import { PRODUCT } from "../data/product";
import { CATEGORIES } from "../data/industries";
import { FEATURE_SEO, INDUSTRY_SEO, TOOL_SEO } from "../data/seo";
import { RESOURCE_GROUPS } from "../data/resources";
import { SITE } from "../config";
import { PRICES, quote } from "../lib/pricing";
import { LEGAL_LINKS } from "../data/legal";

// /llms.txt: resumen del sitio en Markdown para asistentes de IA. Se genera con los mismos datos
// que las páginas, así que no se desactualiza. Es una convención reciente: no hay garantía de uso.
export const GET: APIRoute = ({ site }) => {
  const u = (path: string) => new URL(path, site).toString();
  const money = (n: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);

  const plans = PRICES.plans.map((p) => {
    const prices = PRICES.periods.map((x) => `${x.label}: USD ${money(quote(p, x).perMonth)} al mes`).join("; ");
    return `- ${p.name}: incluye ${p.maxUsers} usuarios y ${new Intl.NumberFormat("es-CO").format(p.creditsPerMonth)} créditos al mes; usuario adicional USD ${money(p.extraUserPriceUsd)} al mes. Precio por cuenta (${prices}).`;
  });

  const lines: string[] = [
    "# Metri.chat",
    "",
    "> Plataforma de comunicación y ventas por chat con IA. Reúne WhatsApp Business API, Instagram, Messenger, SMS y email en una sola bandeja, con CRM, bots con IA, campañas masivas y atribución de conversiones. Sitio en español, orientado a empresas de Latinoamérica.",
    "",
    "## Producto",
    ...PRODUCT.flatMap((g) => [`### ${g.name}`, ...g.items.map((i) => `- [${i.name}](${u(i.href)}): ${FEATURE_SEO[i.slug].d}`)]),
    "",
    "## Industrias",
    ...CATEGORIES.flatMap((c) => [`### ${c.name}`, ...c.items.map((i) => `- [${i.name}](${u(`/industrias/${i.slug}/`)}): ${INDUSTRY_SEO[i.slug].d}`)]),
    "",
    "## Herramientas gratuitas",
    ...RESOURCE_GROUPS.flatMap((g) => g.items)
      .filter((i) => i.href?.startsWith("/recursos/"))
      .map((i) => `- [${i.name}](${u(i.href!)}): ${TOOL_SEO[i.href!.split("/")[2]].d}`),
    "",
    "## Precios",
    "Los planes se cobran por cuenta y por adelantado según el período (mensual, trimestral, semestral o anual), con usuarios incluidos y usuarios adicionales opcionales. Hay una prueba gratis de 7 días y un plan Empresarial a la medida.",
    ...plans,
    `- Detalle y calculadora: ${u("/#precios")} y ${u("/recursos/calculadora-precios/")}`,
    "",
    "## Contacto y legal",
    `- Demostración y ventas por WhatsApp: ${SITE.whatsappUrl}`,
    `- Soporte: ${SITE.email}`,
    `- Aplicación: ${SITE.loginUrl}`,
    ...LEGAL_LINKS.map((l) => `- [${l.label}](${u(l.href)})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
