# SECOND VOW — auditoría integral, SEO y preparación comercial
Fecha: 11 de diciembre de 2026

## Decisión ejecutiva

No conviene pagar campañas todavía. Antes deben completarse cuatro condiciones:

1. Stripe Live y Stripe Connect validados con webhooks y una compra integral de prueba.
2. Analítica activa con eventos de conversión.
3. Correcciones de confianza y velocidad del catálogo.
4. Al menos 14 a 30 días de medición orgánica para conocer el embudo real.

El sitio ya tiene una base superior a un MVP: 120 vestidos públicos, catálogo filtrable, fichas individuales, mensajería, ofertas, checkout, protección y contenido legal. El problema principal no es la falta de producto; es que hoy no se puede medir el embudo y todavía no existe prueba operativa de pagos reales.

## Stripe

### Lo que ya existe

- Checkout hospedado por Stripe.
- Modelo separate charges and transfers.
- Comisión del 18%.
- Conciliación por webhook.
- Reembolsos, contracargos, transferencias y retiros.
- Onboarding de vendedoras con Stripe Connect.
- Idempotencia y protección contra doble venta.

### Lo que falta verificar

- Si STRIPE_SECRET_KEY de Production es Live o Test.
- Que STRIPE_WEBHOOK_SECRET pertenezca al endpoint Live exacto.
- Crear y guardar STRIPE_CONNECT_WEBHOOK_SECRET para eventos de cuentas conectadas.
- Confirmar que la cuenta de plataforma tenga Connect habilitado para México.
- Confirmar responsabilidades, capacidades y KYC de cuentas Recipient.
- Ejecutar la batería de pruebas de docs/PRUEBAS_STRIPE_ANTES_DE_PRODUCCION.md.
- Conciliar un pedido completo: cobro, entrega, 48 horas, transferencia y retiro.
- Verificar reservas para reembolsos y contracargos. En México no se puede agregar saldo a la plataforma con el propósito de pagar a cuentas Connect; la liquidez debe planearse.

No deben activarse cobros reales únicamente porque las variables existan en Vercel.

## Hallazgos técnicos

### Fortalezas

- Títulos y descripciones específicos en páginas principales.
- Canonicales configurados.
- Sitemap con fichas públicas.
- Product y BreadcrumbList en vestidos.
- FAQPage en preguntas frecuentes.
- SSR del catálogo.
- Google ya indexa inicio, catálogo, FAQ, cómo funciona, contacto y páginas legales.

### Prioridad crítica

- Vercel Web Analytics está desactivado.
- No existen eventos de conversión medibles.
- Las fotos del catálogo descargan archivos grandes porque Next Image estaba globalmente desoptimizado.
- robots.txt bloqueaba /api, incluyendo las fotos públicas servidas desde /api/dress-images.
- La página de contacto mostraba un teléfono de ejemplo.
- Una ficha mostraba “1.65 cm” en vez de “1.65 m”.
- El botón de soporte de Cómo funciona usaba un correo distinto al configurado.
- Falta STRIPE_CONNECT_WEBHOOK_SECRET en Vercel.

### Mejoras estructurales posteriores

- Reemplazar URLs de fichas con UUID por slugs descriptivos conservando redirecciones 301.
- Crear páginas indexables por diseñador, talla y silueta solo cuando exista inventario suficiente.
- Añadir un feed para Google Merchant Center y solicitar free listings.
- Añadir sitemap de imágenes o incluir las imágenes de producto de forma explícita.
- Revisar información de Product schema con Rich Results Test.
- Agregar señales de confianza reales: número de vestidos, respuesta de soporte, proceso de verificación y primeras reseñas verificadas.
- No afirmar “identidad verificada” en una ficha donde el perfil aparece como “identidad pendiente”.

## Medición mínima

Eventos recomendados:

- view_item
- view_item_list
- filter_used
- favorite_added
- sign_up
- seller_listing_started
- seller_listing_published
- chat_started
- offer_created
- offer_accepted
- checkout_started
- purchase
- claim_opened
- payout_requested

purchase debe confirmarse del lado servidor al procesar el webhook de Stripe, usando order_id como transaction_id para evitar duplicados.

## Estrategia SEO

El sitio no necesita publicar contenido genérico de bodas. Debe cubrir búsquedas con intención comercial.

### Compradoras

- Vestidos de novia usados por talla.
- Vestidos de novia usados por diseñador.
- Vestidos de novia de segunda mano por silueta.
- Cómo comprar un vestido de novia usado sin probártelo.
- Qué medidas pedir antes de comprar un vestido de novia en línea.
- Cuánto cuesta ajustar un vestido de novia usado.
- Vestido de novia usado vs. muestra de boutique.

### Vendedoras

- Cuánto pedir por un vestido de novia usado.
- Cómo fotografiar un vestido de novia para venderlo.
- Cómo limpiar y guardar un vestido antes de venderlo.
- Dónde vender un vestido de novia usado en México.
- Qué defectos deben declararse al vender un vestido.
- Cuánto tarda en venderse un vestido de novia usado.

Ritmo recomendado: dos piezas útiles al mes y una actualización mensual de páginas existentes. Cada pieza debe enlazar al catálogo o a Publicar y resolver una duda previa a la transacción.

## Publicidad

### Ahora

No lanzar campañas de compra. Sin analítica y sin pagos Live validados no se puede distinguir una campaña rentable de una que solo genera clics.

Sí puede hacerse contenido orgánico en Instagram, TikTok y Pinterest mostrando vestidos reales, precios, tallas, antes/después y consejos de publicación.

### Después de completar la preparación

1. Google Search para intención alta:
   - comprar vestido de novia usado
   - vestidos de novia segunda mano México
   - vender vestido de novia usado
   - dónde vender mi vestido de novia
2. Meta solo para retargeting de visitantes y usuarias que vieron vestidos o comenzaron publicación.
3. Evitar campañas amplias de reconocimiento al inicio.
4. Primera prueba: 30 días con presupuesto controlado y una sola conversión primaria por campaña.
5. Decidir con costo por publicación completa, conversación calificada, checkout y compra; no con likes o clics.

## Posicionamiento competitivo

- Re Dress cobra publicación y 30% de comisión, con ventaja de showroom físico.
- La Calle de las Novias compite con publicación fija y 0% de comisión, además publica métricas sociales.
- SECOND VOW puede diferenciarse por publicación gratuita, 18% solo al vender, pago protegido, operación nacional, chat privado y proceso documentado.

La propuesta debe explicar mejor por qué el 18% compra seguridad y gestión de la operación. Si solo se muestra la comisión, una competidora de 0% parece más barata; si se demuestra protección, conciliación de pago, trazabilidad, reclamación y soporte, SECOND VOW compite por confianza.

## Fuentes principales

- Google Search Central, ecommerce y datos estructurados.
- Google Search Central, buenas prácticas de imágenes.
- Google Ads, medición de conversiones.
- Vercel, Web Analytics.
- Stripe, separate charges and transfers, Accounts v2 y eventos.
