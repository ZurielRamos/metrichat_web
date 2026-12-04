// Datos legales. Espejo de frontend/src/pages/legal/legalInfo.ts: si cambian allí, actualizar aquí.
export const LEGAL_INFO = {
  /** Responsable del tratamiento de datos. */
  company: "Metrichat",
  /** Correo para consultas legales y solicitudes de datos. */
  email: "legal@metri.chat",
  /** Plazo máximo de respuesta a solicitudes de datos. */
  responseTime: "30 días calendario",
} as const;

// El formulario de eliminación de datos vive en la aplicación.
export const DATA_DELETION_FORM_URL = "https://crm.metri.chat/data-deletion";

export const LEGAL_LINKS = [
  { href: "/privacidad/", label: "Política de Privacidad" },
  { href: "/terminos/", label: "Condiciones del Servicio" },
  { href: "/eliminacion-de-datos/", label: "Eliminación de Datos" },
];
