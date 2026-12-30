// Constructores de datos estructurados (schema.org / JSON-LD). Todo sale de datos reales del sitio.
import { SITE } from "../config";
import { PRICES } from "./pricing";

type Node = Record<string, unknown>;

const WHATSAPP_PHONE = "+573203191584";

export const orgId = (site: URL) => `${site.origin}/#organization`;

export function organization(site: URL): Node {
  return {
    "@type": "Organization",
    "@id": orgId(site),
    name: "Metri.chat",
    // La política legal usa "Metrichat": se declara como nombre alterno para unificar la entidad.
    alternateName: "Metrichat",
    url: `${site.origin}/`,
    logo: { "@type": "ImageObject", url: `${site.origin}/logo.svg` },
    image: `${site.origin}/og-image.png`,
    description: "Plataforma de comunicación y ventas por chat con IA: bandeja omnicanal, CRM, bots, campañas y atribución.",
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", telephone: WHATSAPP_PHONE, availableLanguage: ["es"] },
      { "@type": "ContactPoint", contactType: "customer support", email: SITE.email, availableLanguage: ["es"] },
    ],
  };
}

export function website(site: URL): Node {
  return {
    "@type": "WebSite",
    "@id": `${site.origin}/#website`,
    url: `${site.origin}/`,
    name: "Metri.chat",
    inLanguage: "es",
    publisher: { "@id": orgId(site) },
  };
}

// Precio mensual de cada plan (pago mes a mes), por cuenta.
export function softwareApplication(site: URL): Node {
  return {
    "@type": "SoftwareApplication",
    "@id": `${site.origin}/#software`,
    name: "Metri.chat",
    url: `${site.origin}/`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es",
    description: "CRM con WhatsApp, Instagram y Messenger, bots con IA, campañas masivas y atribución de conversiones.",
    publisher: { "@id": orgId(site) },
    offers: PRICES.plans.map((p) => ({
      "@type": "Offer",
      name: `Plan ${p.name}`,
      url: `${site.origin}/#precios`,
      price: String(p.priceUsd),
      priceCurrency: "USD",
      description: `Precio por cuenta al mes. Incluye ${p.maxUsers} usuarios y ${new Intl.NumberFormat("es-CO").format(p.creditsPerMonth)} créditos al mes.`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.priceUsd,
        priceCurrency: "USD",
        unitText: "cuenta/mes",
        billingDuration: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    })),
  };
}
export function webApplication(site: URL, path: string, name: string, description: string): Node {
  return {
    "@type": "WebApplication",
    name,
    url: new URL(path, site).toString(),
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": orgId(site) },
  };
}

export function breadcrumb(site: URL, trail: [name: string, path: string][]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Inicio", "/"], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: new URL(path, site).toString(),
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]): Node {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// Serializa el grafo. Escapa "<" para que el contenido nunca pueda cerrar la etiqueta <script>.
export function jsonLdString(nodes: Node[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}
