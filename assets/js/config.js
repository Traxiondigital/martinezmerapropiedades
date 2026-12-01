/*
 * Configuración de medición de Pretty Woman Estudio.
 *
 * Pega aquí los códigos cuando estén creados. Si un campo queda vacío,
 * esa herramienta no se carga (la web funciona igual).
 *
 *  - ga4Id:       ID de medición de Google Analytics 4, formato "G-XXXXXXXXXX".
 *  - metaPixelId: ID del Pixel (conjunto de datos) de Meta, solo números.
 *
 * Cada clic en un botón de WhatsApp se registra como:
 *  - Google Analytics: evento "clic_whatsapp" con el parámetro "ubicacion".
 *  - Meta Pixel:       evento estándar "Contact" con "content_name" = ubicación.
 */
window.PW_CONFIG = {
  ga4Id: "",
  metaPixelId: "",
};
