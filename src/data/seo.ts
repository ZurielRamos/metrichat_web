// Títulos y descripciones SEO por página. Reglas: título <= 60 caracteres con " | Metri.chat",
// descripción entre 100 y 160. Cada título lleva la frase que la gente busca ("CRM", "WhatsApp"...).
// `npm run seo:check` falla si alguna regla se rompe.

export type Seo = { t: string; d: string };
const S = (t: string, d: string): Seo => ({ t, d });

export const HOME_SEO = S(
  "CRM con WhatsApp, bots de IA y campañas",
  "Atiende, vende y haz seguimiento por WhatsApp, Instagram y Messenger en una plataforma con CRM, bots de IA y campañas. Agenda una demostración.",
);

export const HUB_SEO = {
  producto: S(
    "Plataforma de WhatsApp, CRM y bots con IA",
    "Capta, automatiza, escala y analiza tus conversaciones de ventas: bandeja omnicanal, bots con IA, campañas masivas, CRM y atribución en una plataforma.",
  ),
  industrias: S(
    "Soluciones de WhatsApp y CRM por industria",
    "Mira cómo negocios de belleza, salud, retail, educación, bienes raíces, servicios digitales y más venden y atienden por chat con Metri.chat.",
  ),
  recursos: S(
    "Herramientas gratuitas para WhatsApp",
    "Genera enlaces y códigos QR de WhatsApp y calcula el costo de Metri.chat. Herramientas gratuitas, sin registro, para vender mejor por chat.",
  ),
};

export const TOOL_SEO: Record<string, Seo> = {
  "generador-enlace-whatsapp": S(
    "Generador de enlaces de WhatsApp gratis",
    "Crea un enlace wa.me de WhatsApp con tu mensaje predefinido en segundos. Gratis, sin registro y sin guardar tu número. Copia y comparte.",
  ),
  "generador-qr-whatsapp": S(
    "Generador de código QR de WhatsApp gratis",
    "Genera un código QR de WhatsApp con tu número y mensaje. Descárgalo en PNG o SVG para imprimir en tu local, empaques y tarjetas. Gratis.",
  ),
  "calculadora-precios": S(
    "Calculadora de precios de CRM con WhatsApp",
    "Calcula cuánto costaría Metri.chat según plan, usuarios y período de pago: total a pagar, equivalente mensual, usuarios adicionales y créditos incluidos.",
  ),
};

export const LEGAL_SEO = {
  privacidad: "Cómo recopilamos, usamos y protegemos tus datos personales en Metri.chat y cómo ejercer tus derechos de acceso, rectificación y supresión.",
  terminos: "Condiciones que rigen el uso de la plataforma Metri.chat: registro, uso aceptable, políticas de mensajería, responsabilidad y terminación.",
  eliminacion: "Cómo solicitar la eliminación de tus datos personales de Metri.chat por correo o con nuestro formulario. Plazo máximo de 30 días calendario.",
};

export const INDUSTRY_SEO: Record<string, Seo> = {
  belleza: S("CRM y WhatsApp para salones de belleza", "Agenda citas por WhatsApp e Instagram, envía recordatorios automáticos y reactiva clientes. CRM con bots de IA para salones, barberías y spas."),
  salud: S("WhatsApp y CRM para clínicas y consultorios", "Confirma citas por WhatsApp, atiende pacientes fuera de horario y haz seguimiento de controles. CRM con bots de IA para clínicas y consultorios."),
  "bienestar-entretenimiento": S("WhatsApp y CRM para spas y centros de yoga", "Vende cupos, clases y experiencias por chat. Reservas por WhatsApp, promociones para horas valle y renovaciones con CRM y bots de IA."),
  "centros-deportivos": S("CRM y WhatsApp para gimnasios y academias", "Convierte interesados en socios: clases de prueba por WhatsApp, recordatorios de renovación y medición de campañas. CRM con bots de IA para gimnasios."),
  ecommerce: S("WhatsApp para e-commerce: recupera carritos", "Recupera carritos abandonados, avisa cada paso del pedido y mide qué anuncio vende. WhatsApp, WooCommerce y CRM en una sola plataforma."),
  "tiendas-retail": S("CRM y WhatsApp para tiendas y retail", "Responde consultas de stock por chat, aparta productos y lanza promociones segmentadas. CRM y WhatsApp para boutiques, ferreterías y cadenas."),
  restaurantes: S("Pedidos por WhatsApp para restaurantes", "Recibe pedidos por WhatsApp sin perder ninguno en hora pico: toma de pedido, estado del domicilio y menú del día con bots de IA y CRM."),
  universidades: S("CRM y WhatsApp para universidades e institutos", "Responde dudas de programas y becas por WhatsApp y haz seguimiento a cada aspirante hasta la matrícula. CRM con bots de IA para educación superior."),
  "cursos-online": S("CRM y WhatsApp para cursos en línea", "Captura leads de anuncios, resuelve objeciones por chat y acompaña a tus alumnos. CRM y WhatsApp para vender cursos y programas en línea."),
  "academias-idiomas": S("WhatsApp y CRM para academias e idiomas", "Agenda clases de prueba, avisa horarios y recupera alumnos inactivos por WhatsApp. CRM con recordatorios de pago para academias e idiomas."),
  inmobiliarias: S("CRM y chatbot de WhatsApp para inmobiliarias", "Atiende cada interesado en segundos, cualifica por presupuesto y zona, y agenda visitas. Chatbot de WhatsApp y CRM para inmobiliarias."),
  constructoras: S("CRM y WhatsApp para constructoras", "Registra a cada interesado de sala de ventas y campañas, comparte planos y cotizaciones y mide qué canal trae más ventas. CRM para constructoras."),
  "agentes-independientes": S("WhatsApp y CRM para agentes inmobiliarios", "Un asistente por WhatsApp que filtra curiosos y agenda visitas mientras muestras inmuebles. CRM ordenado para agentes inmobiliarios independientes."),
  "agencias-marketing": S("WhatsApp y CRM para agencias de marketing", "Gestiona campañas por WhatsApp, SMS y email para varios clientes y entrega reportes claros. Plataforma de mensajería para agencias de marketing."),
  "software-saas": S("WhatsApp y CRM para empresas de software", "Acompaña el onboarding por chat, resuelve soporte con IA y convierte pruebas gratis en clientes. WhatsApp, API y CRM para empresas de software."),
  consultoria: S("CRM y WhatsApp para consultoría y servicios", "Califica consultas por chat, agenda reuniones y da seguimiento a cada propuesta. CRM y WhatsApp para abogados, contadores y consultores."),
  "servicios-financieros": S("WhatsApp y CRM para cobranza y finanzas", "Recordatorios de pago automáticos, consulta de saldo y seguimiento de créditos por WhatsApp. CRM y campañas para cobranza y entidades financieras."),
  "turismo-hoteles": S("WhatsApp y CRM para hoteles y turismo", "Responde consultas de viajeros 24/7, comparte disponibilidad y confirma reservas por WhatsApp. CRM con bots de IA para hoteles y agencias."),
  automotriz: S("CRM y WhatsApp para concesionarios y talleres", "Atiende leads de anuncios al instante, agenda pruebas de manejo y recuerda mantenimientos. CRM y WhatsApp para concesionarios y talleres."),
};

export const FEATURE_SEO: Record<string, Seo> = {
  "bandeja-omnicanal": S("Bandeja omnicanal para WhatsApp e Instagram", "Atiende WhatsApp, Instagram, Messenger, SMS y email en una sola bandeja, con chats asignados a tu equipo y la ficha del contacto al lado."),
  "formularios-qr": S("Formularios y códigos QR para captar leads", "Crea formularios públicos y códigos QR que registran al contacto en tu CRM y abren una conversación para dar seguimiento al instante."),
  "chat-widget": S("Chat widget para tu sitio web con CRM", "Añade un chat a tu sitio web: cada visitante que escribe se vuelve contacto en tu CRM y su conversación llega a tu bandeja omnicanal."),
  "bots-ia": S("Chatbot de WhatsApp con IA para ventas", "Chatbot con IA que responde con tu base de conocimiento, captura datos, cualifica leads y pasa a un asesor. Atiende por WhatsApp 24 horas, sin código."),
  "flujos-conversacion": S("Flujos de conversación para WhatsApp", "Diseña con un editor visual el recorrido de tus clientes: preguntas, condiciones, peticiones a tu API y respuestas según cada paso."),
  "campanas-masivas": S("Campañas masivas por WhatsApp, SMS y email", "Lanza campañas masivas por WhatsApp, SMS, email y llamadas a audiencias segmentadas, personalizadas con tu CRM y medidas mensaje por mensaje."),
  "plantillas-whatsapp": S("Plantillas de WhatsApp aprobadas por Meta", "Crea plantillas de WhatsApp aprobadas por Meta con variables del CRM, y úsalas en campañas y flujos para escribir primero a tus clientes."),
  "crm-pipeline": S("CRM con pipeline y lead scoring para WhatsApp", "CRM para WhatsApp con pipeline visual, lead scoring, campos personalizados y segmentación avanzada. Ve toda la actividad de cada contacto."),
  "importacion-masiva": S("Importación masiva de contactos sin duplicados", "Importa tus contactos desde Excel o CSV, mapea columnas, detecta duplicados y actualiza solo lo que cambió, incluso con cientos de miles de filas."),
  "equipos-asignacion": S("Equipos y asignación de chats para ventas", "Organiza agentes en equipos, reparte las conversaciones de WhatsApp y deja que cada persona vea solo lo que le corresponde en su bandeja."),
  "api-integraciones": S("API REST y webhooks para WhatsApp y CRM", "API REST documentada, webhooks en tiempo real e integración con WooCommerce para conectar Metri.chat con tu ERP, tu tienda y tu software."),
  "atribucion-conversiones": S("Atribución de conversiones para Meta y Google", "Envía eventos de conversión a Meta, Google y TikTok y descubre qué anuncio genera cada venta, incluso las que cierran por WhatsApp."),
  "reportes-campanas": S("Reportes de campañas de WhatsApp y email", "Mide cada campaña: mensajes entregados, leídos, respondidos y fallidos, con detalle por contacto, para mejorar audiencias y mensajes."),
  "historial-contacto": S("Historial del cliente en una línea de tiempo", "Mira de dónde llegó cada cliente, qué formularios llenó, qué campañas recibió y cuándo compró, todo en una sola línea de tiempo."),
};

export const BRAND_SUFFIX = " | Metri.chat";
export const withBrand = (t: string) => `${t}${BRAND_SUFFIX}`;
