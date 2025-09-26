
/**
 * Chatbot helper simple: puedes personalizar respuestas y cómo leer el catálogo.
 * Funciones:
 * - generateReply(message, products): devuelve texto de respuesta basado en productos
 *
 * Puedes mejorar este módulo para llamar a un LLM o integrar reglas más complejas.
 */

export function generateReply(message, products=[]) {
  const msg = message.toLowerCase();
  if (msg.includes('barato') || msg.includes('económico')) {
    const cheap = products.filter(p => p.price <= 30).slice(0,3);
    if (cheap.length === 0) return 'No encontré productos baratos ahora mismo.';
    return 'Te recomiendo: ' + cheap.map(p => `${p.title} ($${p.price.toFixed(2)})`).join(' — ');
  }
  if (msg.includes('oferta') || msg.includes('promoción')) {
    return 'Revisa nuestra sección de promociones en el catálogo. También te podemos enviar ofertas por email.';
  }
  // Default
  return "Hola — ¿en qué puedo ayudarte? Puedo recomendar productos si me pides 'recomiéndame' o 'barato'.";
}
