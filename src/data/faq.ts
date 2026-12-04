import { PRICING } from "../config";

// Preguntas del home. Cada respuesta se apoya en algo documentado del producto o de los precios.
// Pendiente de definir antes de añadir: qué consume un crédito, tarifas de Meta, plazo de implementación.
const fmt = (n: number) => new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 }).format(n);
const lowest = PRICING.plans.map((p) => {
  const best = Math.min(...PRICING.periods.map((x) => p.monthly * x.factor));
  return { name: p.name, price: fmt(Math.round(best * 100) / 100) };
});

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
    a: `El precio es por usuario al mes y baja con los períodos más largos. Con pago anual, el plan ${lowest[0].name} cuesta desde USD ${lowest[0].price}, el ${lowest[1].name} desde USD ${lowest[1].price} y el ${lowest[2].name} desde USD ${lowest[2].price} por usuario al mes. El pago es por adelantado según el período elegido. También hay un plan Empresarial a la medida.`,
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
