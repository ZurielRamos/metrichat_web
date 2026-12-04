import type { APIRoute } from "astro";

// Política: todo el sitio es rastreable, incluidos los buscadores y asistentes de IA.
// Para dejar de permitir a un rastreador de IA, cambiar su "Allow: /" por "Disallow: /".
const AI_CRAWLERS = [
  "GPTBot", // OpenAI (entrenamiento)
  "OAI-SearchBot", // OpenAI (búsqueda de ChatGPT)
  "ChatGPT-User", // OpenAI (navegación a pedido del usuario)
  "ClaudeBot", // Anthropic
  "Claude-SearchBot", // Anthropic (búsqueda)
  "Claude-User", // Anthropic (navegación a pedido del usuario)
  "PerplexityBot", // Perplexity (búsqueda)
  "Perplexity-User", // Perplexity (navegación a pedido del usuario)
  "Google-Extended", // Google (Gemini)
  "Applebot-Extended", // Apple
  "CCBot", // Common Crawl
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL("sitemap-index.xml", site).toString();
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    "# Rastreadores de IA: permitidos",
    ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${sitemap}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
