// Megamenú de Recursos. "href" vacío = todavía no existe (se muestra como "Próximamente").

export type ResourceItem = { name: string; desc: string; href?: string; external?: boolean };
export type ResourceGroup = { title: string; items: ResourceItem[] };

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    title: "Conoce Metri.chat",
    items: [
      { name: "Blog", desc: "Ideas sobre ventas, marketing y atención por chat." },
      { name: "Base de conocimientos", desc: "Respuestas sobre configuración, canales y funciones." },
      { name: "Central de desarrollo", desc: "Crea integraciones con la API REST y los webhooks de Metri.chat.", href: "https://crm.metri.chat/api-reference", external: true },
    ],
  },
  {
    title: "Herramientas gratuitas",
    items: [
      { name: "Generador de enlaces de WhatsApp", desc: "Crea un enlace para que tus clientes te escriban con un mensaje listo.", href: "/recursos/generador-enlace-whatsapp/" },
      { name: "Generador de códigos QR de WhatsApp", desc: "Crea un QR para que tus clientes se comuniquen contigo por WhatsApp.", href: "/recursos/generador-qr-whatsapp/" },
      { name: "Calculadora de precios", desc: "Calcula cuánto costaría Metri.chat según tu plan, usuarios y período.", href: "/recursos/calculadora-precios/" },
    ],
  },
];
