import { PRICES, quote } from "../lib/pricing";

// Preguntas del home. Cada respuesta se apoya en algo documentado del producto o de los precios.
// Pendiente de definir antes de añadir: qué consume un crédito, tarifas de Meta, plazo de implementación.
const fmt = (n: number) => new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 }).format(n);
const annual = PRICES.periods.find((x) => x.id === "annual") ?? PRICES.periods[PRICES.periods.length - 1];
const lowest = PRICES.plans.map((p) => `el ${p.name} (${p.maxUsers} usuarios) desde USD ${fmt(quote(p, annual).perMonth)}`);
const lowestText = lowest.length > 1 ? `${lowest.slice(0, -1).join(", ")} y ${lowest[lowest.length - 1]}` : lowest[0] ?? "";

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "¿Qué es Metri.chat?",
    a: "Metri.chat es una plataforma de comunicación y ventas por chat. Reúne WhatsApp, Instagram, Messenger, SMS y email en una sola bandeja, y suma CRM, bots con IA, campañas masivas y atribución de conversiones.",
  },
  {
    q: "¿Qué canales puedo conectar?",
    a: "WhatsApp Business API, Instagram, Messenger, SMS y email, además de un chat widget para tu sitio web. También puedes hacer campañas de llamadas con texto a voz.",
  },
  {
    q: "¿Necesito la API oficial de WhatsApp Business?",
    a: "Metri.chat trabaja con la API oficial de WhatsApp Business. Escríbenos por WhatsApp y te orientamos para conectar tu número.",
  },
  {
    q: "¿Cuánto cuesta Metri.chat?",
    a: `El precio es por cuenta al mes e incluye un número de usuarios; puedes sumar usuarios adicionales. Con pago anual, ${lowestText} al mes. Puedes pagar mensual, trimestral, semestral o anual, y los períodos largos tienen descuento. También hay un plan Empresarial a la medida.`,
  },
  {
    q: "¿Puedo enviar campañas masivas por WhatsApp?",
    a: "Sí. Puedes enviar campañas a audiencias segmentadas con plantillas de WhatsApp aprobadas por Meta, personalizadas con los datos de tu CRM, y medir los mensajes entregados, leídos, respondidos y fallidos.",
  },
  {
    q: "¿Los bots con IA pueden pasar la conversación a una persona?",
    a: "Sí. El bot responde con tu base de conocimiento, captura datos y cualifica leads, y transfiere a un asesor cuando el cliente lo pide o el caso lo requiere, con toda la conversación.",
  },
  {
    q: "¿Metri.chat sirve para mi industria?",
    a: "Metri.chat se adapta a cualquier negocio que atienda y venda por chat. Tenemos guías por industria para belleza y salud, retail y e-commerce, educación, bienes raíces, servicios digitales, servicios financieros, turismo y automotriz.",
  },
  {
    q: "¿Cómo empiezo?",
    a: "Escríbenos por WhatsApp para agendar una demostración de 15 minutos. Te mostramos la plataforma con tu caso y te recomendamos un plan.",
  },
];
