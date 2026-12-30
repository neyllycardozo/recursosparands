import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Category, Product } from "@/data/catalog";

export type Locale = "es" | "en" | "pt-BR" | "pt-PT" | "fr";
type MessageSet = Record<string, string>;

const messages: Record<"es" | "en" | "pt" | "fr", MessageSet> = {
  es: {
    "language.label": "Idioma",
    "language.es": "Español",
    "language.en": "Inglés",
    "language.ptBR": "Portugués (Brasil)",
    "language.ptPT": "Portugués (Portugal)",
    "language.fr": "Francés",
    "nav.resources": "Recursos",
    "nav.about": "Sobre el proyecto",
    "nav.faq": "Preguntas frecuentes",
    "nav.home": "Inicio",
    "nav.allResources": "Todos los recursos",
    "nav.explore": "Explorar recursos",
    "suggest.button": "Sugerir una idea",
    "hero.eyebrow": "¡Hola, cerebro diferente!",
    "hero.titleStart": "Herramientas para una vida que funcione",
    "hero.titleHighlight": "contigo",
    "hero.titleEnd": ", no contra ti.",
    "hero.description": "Recursos prácticos para organizarte, cuidar tu energía y hacer las cosas a tu manera. Diseñados pensando en las distintas formas de experimentar el mundo.",
    "hero.finder": "Descubrir qué necesito",
    "hero.tag": "A tu manera",
    "value.eyebrow": "Menos exigencias, más apoyo",
    "value.title": "No necesitas otra lista de cosas que deberías hacer.",
    "value.description": "Estos recursos buscan facilitar tareas específicas con herramientas visuales, instrucciones claras y opciones flexibles. Tú decides qué usar.",
    "value.daily": "Para la vida cotidiana",
    "value.dailyDesc": "Recursos centrados en situaciones reales.",
    "value.flexible": "Flexibles",
    "value.flexibleDesc": "Usa únicamente las herramientas que te sirvan.",
    "value.pace": "A tu ritmo",
    "value.paceDesc": "Sin obligación de completar todo ni seguir una rutina perfecta.",
    "catalog.eyebrow": "Herramientas digitales",
    "catalog.title": "Recursos para la vida real",
    "catalog.description": "Herramientas digitales para situaciones concretas, sin fórmulas mágicas ni exigencias imposibles.",
    "catalog.launch": "Próximos lanzamientos · Acceso anticipado sin costo ni compromiso",
    "about.eyebrow": "Detrás de Recursos para NDs",
    "about.title": "Un proyecto que nace de Turismo para NDs",
    "about.p1": "Recursos para NDs surge de Turismo para NDs, un proyecto de divulgación sobre neurodivergencia y accesibilidad que busca explorar formas de hacer que las experiencias cotidianas sean más accesibles.",
    "about.p2": "Esta nueva etapa amplía esa idea con recursos prácticos relacionados con la organización, la energía, las necesidades sensoriales y otras situaciones de la vida diaria.",
    "about.p3": "El objetivo es desarrollar herramientas que partan de necesidades reales y seguir explorando qué recursos pueden resultar útiles para la comunidad.",
    "about.follow": "Seguir a @turismoparands",
    "about.logoAlt": "Logotipo de Turismo para NDs, el proyecto de origen.",
    "faq.eyebrow": "Antes de empezar",
    "faq.title": "Preguntas frecuentes",
    "faq.description": "Formatos, acceso y a quién van dirigidas estas herramientas.",
    "faq.q1": "¿Qué es Recursos para NDs?",
    "faq.a1": "Una tienda de recursos digitales derivada de Turismo para NDs, con herramientas prácticas para situaciones cotidianas: organización, energía, necesidades sensoriales, rutinas y viajes.",
    "faq.q2": "¿Necesito un diagnóstico para utilizar los recursos?",
    "faq.a2": "No. Son para cualquier persona a la que le sirvan, tenga diagnóstico, sospecha o simplemente sienta que las herramientas tradicionales no le funcionan.",
    "faq.q3": "¿Los productos son físicos o digitales?",
    "faq.a3": "Todos son digitales. Cada ficha indica si el recurso es descargable, imprimible o editable.",
    "faq.q4": "¿Puedo utilizar los recursos desde mi celular?",
    "faq.a4": "Sí. Todos los archivos se pueden abrir y leer desde el celular, y en los recursos donde la ficha lo indique incluiremos además una versión diseñada específicamente para pantalla móvil (con formato vertical y letra cómoda) junto al PDF imprimible.",
    "faq.q5": "¿Cómo recibiré mi compra?",
    "faq.a5": "Las compras se harán a través de Hotmart. Por ahora no hay ventas abiertas: cuando un recurso esté disponible, recibirás el acceso por Hotmart y su ficha explicará en qué formato se entrega.",
    "faq.q6": "¿Los recursos sustituyen la atención profesional?",
    "faq.a6": "No. Son herramientas de apoyo para el día a día y no reemplazan diagnóstico, terapia ni atención médica o psicológica.",
    "faq.q7": "¿Cómo puedo sugerir una nueva herramienta?",
    "faq.a7": "Usa el botón “Sugerir una idea” en esta página. Leemos todas las propuestas.",
    "cookies.preferences": "Preferencias de cookies",
    "privacy.link": "Política de privacidad",
    "terms.link": "Términos",
    "suggest.eyebrow": "Tus ideas cuentan",
    "suggest.title": "¿Qué te gustaría que fuera más fácil?",
    "suggest.description": "Cuéntanos qué situaciones cotidianas te cuestan: tus ideas deciden qué creamos.",
    "footer.tagline": "Herramientas para hacer las cosas a tu manera.",
    "footer.links": "Enlaces del pie de página",
    "footer.copyright": "© 2026 Recursos para NDs · Un proyecto de Turismo para NDs",
    "finder.title": "¿Qué te gustaría hacer más fácil hoy?",
    "finder.description": "Elige una opción para ver ideas relacionadas. Esto no es un test ni una evaluación.",
    "finder.needs": "Necesidades",
    "finder.ideas": "Ideas para esto:",
    "product.resource": "Recurso digital",
    "product.forWhen": "Para cuando:",
    "product.helps": "Te ayuda a:",
    "product.view": "Ver recurso",
    "product.earlyAccess": "Quiero acceso anticipado",
    "product.problem": "El problema",
    "product.benefit": "Lo que te ayudará a facilitar",
    "product.contents": "Qué incluirá",
    "product.contentsNote": "Puede cambiar según lo que nos cuente la comunidad.",
    "product.format": "Formato",
    "product.price": "Precio",
    "product.earlyTitle": "Acceso anticipado",
    "product.availableNote": "La compra en línea se habilitará pronto. Por ahora, anótate para recibir el enlace.",
    "product.waitlistNote": "Estamos afinando los últimos detalles de esta herramienta junto a la comunidad. Déjanos tu correo para avisarte apenas salga y enviarte acceso anticipado (sin costo ni compromiso).",
    "product.notFound": "No encontramos ese recurso",
    "product.viewAll": "Ver todos los recursos",
    "status.available": "Disponible",
    "status.coming_soon": "Próximo lanzamiento",
    "status.waitlist": "Lista de espera",
    "price.toDefine": "Precio por definir",
    "price.launch": "Lanzamiento",
    "price.regular": "Precio regular:",
    "price.launchPrice": "Precio de lanzamiento:",
    "form.email": "Tu correo",
    "form.trap": "Deja este campo vacío",
    "form.consent": "Acepto recibir novedades por correo sobre este recurso. Mi correo y el recurso elegido se guardarán mediante Google Sheets. Consulta la",
    "form.submit": "Quiero acceso anticipado",
    "form.saving": "Guardando…",
    "form.success": "¡Listo! Quedaste registrado en la lista de acceso anticipado.",
    "form.successDetail": "Te escribiremos solo para contarte novedades de {product}. Puedes pedir que borremos tu correo cuando quieras.",
    "form.duplicateTitle": "¡Ya solicitaste este recurso!",
    "form.duplicateDetail": "Ya tenemos registrada tu solicitud de acceso anticipado para este producto. No necesitas volver a enviarla. Puedes seguir explorando los demás recursos.",
    "form.understood": "Entendido",
    "form.error": "No pudimos enviar tu registro a la hoja de cálculo. Intenta de nuevo en un momento.",
    "form.validation": "Revisa los datos",
    "form.privacy": "política de privacidad",
    "suggest.dialogTitle": "Sugiere una idea",
    "suggest.dialogDescription": "¿Qué situación cotidiana te gustaría que fuera más fácil?",
    "suggest.idea": "Tu idea",
    "suggest.placeholder": "Ej.: algo para organizar trámites que me dan ansiedad…",
    "suggest.sensitive": "Por favor no incluyas datos de salud ni información personal sensible.",
    "suggest.email": "Correo (opcional)",
    "suggest.contactConsent": "Acepto que me escriban sobre esta sugerencia.",
    "suggest.send": "Enviar idea",
    "suggest.sending": "Enviando…",
    "suggest.success": "¡Gracias! Recibimos tu idea.",
    "suggest.successDetail": "La leemos con calma y nos ayuda a decidir qué crear.",
    "suggest.error": "No pudimos enviar tu idea a la hoja de cálculo. Intenta de nuevo.",
    "cookie.title": "Tus cookies",
    "cookie.notice": "Usamos la cookie de Facebook (Meta Pixel) para medir las visitas y las anotaciones a la lista de espera, y para que nuestros anuncios lleguen a las personas adecuadas. No guardamos datos de salud ni te vendemos tu correo. Puedes aceptar o rechazar, y cambiar tu decisión cuando quieras.",
    "cookie.adLabel": "Medición y anuncios de Facebook.",
    "cookie.adDescription": "Enciende la cookie de Meta Pixel para contar visitas y anotaciones a la lista de espera.",
    "cookie.accept": "Aceptar todas",
    "cookie.reject": "Rechazar",
    "cookie.save": "Guardar selección",
    "cookie.configure": "Configurar cookies",
    "cookie.aria": "Aviso de cookies",
    "cookie.skip": "Saltar al contenido",
    "error.notFound": "Página no encontrada",
    "error.notFoundDetail": "La página que buscas no existe o se ha movido.",
    "error.load": "No se ha podido cargar esta página",
    "error.loadDetail": "Ha ocurrido un error. Puedes intentarlo de nuevo o volver al inicio.",
    "error.retry": "Intentar de nuevo",
    "error.home": "Ir al inicio",
    "privacy.languageNote": "Esta es la versión original en español. Las traducciones a otros idiomas se ofrecen para facilitar la lectura; si existiera alguna diferencia de interpretación, prevalecerá este texto. Esta política no sustituye una revisión legal para otros países.",
    "terms.languageNote": "Esta es la versión original en español. Las traducciones a otros idiomas se ofrecen para facilitar la lectura; si existiera alguna diferencia de interpretación, prevalecerá este texto. Los términos definitivos se publicarán antes de abrir las ventas.",
    "privacy.versionLabel": "Versión",
    "privacy.metaDescription": "Cómo Recursos para NDs recopila y utiliza los datos de la lista de espera y las sugerencias.",
    "terms.metaDescription": "Condiciones de uso de Recursos para NDs durante la etapa de prelanzamiento.",
    "privacy.title": "Política de privacidad",
    "privacy.updated": "Última actualización: 22 de diciembre de 2026",
    "privacy.s1": "1. Quién gestiona los datos",
    "privacy.s1p": "Recursos para NDs es un proyecto gestionado desde Colombia. La persona titular del proyecto decide para qué se utilizan los datos y gestiona las solicitudes relacionadas con ellos. Para consultas, solicitudes de acceso o eliminación, puedes escribir a @turismoparands en Instagram.",
    "privacy.s2": "2. Qué datos recopilamos y para qué",
    "privacy.s2p1": "Lista de acceso anticipado: cuando solicitas novedades sobre un recurso, recopilamos tu correo electrónico, el nombre del recurso que elegiste, la fecha y hora en que recibimos el formulario, la confirmación de que marcaste la casilla de autorización y la versión de esta política que se mostró en ese momento. Utilizamos estos datos para gestionar tu solicitud y comunicar novedades relacionadas con ese recurso.",
    "privacy.s2p2": "Sugerencias: si envías una idea, guardamos el texto, la fecha y hora de recepción y, si decides proporcionarlo, tu correo. Si marcas la casilla de contacto, también registramos esa autorización y la versión de esta política correspondiente.",
    "privacy.s2p3": "No solicitamos datos de salud ni datos de tarjetas. Evita incluir información personal sensible en el texto de una sugerencia.",
    "privacy.s3": "3. Dónde se guardan los datos",
    "privacy.s3p1": "Los formularios se reciben mediante Google Apps Script y las inscripciones y sugerencias se almacenan en una hoja de cálculo de Google Sheets administrada por la persona titular del proyecto. Google presta los servicios técnicos necesarios para recibir y almacenar esa información. El acceso al documento debe mantenerse limitado a la persona titular y a colaboradores autorizados.",
    "privacy.s3p2": "El sitio puede utilizar Meta Pixel para medir visitas y eventos publicitarios. En las ubicaciones donde se solicita consentimiento, Meta Pixel se activa únicamente después de aceptar; puedes cambiar tu elección desde las preferencias de cookies.",
    "privacy.s3p3": "Google, Cloudflare y Meta pueden tratar información técnica en los países donde operan sus servicios, de acuerdo con sus respectivas condiciones y políticas de privacidad.",
    "privacy.s4": "4. Correos y comunicaciones",
    "privacy.s4p1": "Al inscribirte autorizas el uso de tu correo para recibir novedades sobre el recurso que seleccionaste. El formulario actualmente muestra una confirmación en pantalla, pero no envía un correo automático de confirmación. Si se envían comunicaciones posteriores, estarán relacionadas con la finalidad indicada y podrás solicitar que dejemos de contactarte.",
    "privacy.s4p2": "En las sugerencias, el correo es opcional. Solo lo utilizaremos para responder o dar seguimiento a esa sugerencia cuando hayas marcado expresamente la casilla de contacto.",
    "privacy.s5": "5. Conservación y eliminación",
    "privacy.s5p1": "Conservamos los datos mientras sean necesarios para gestionar el recurso o la sugerencia correspondiente. La persona titular del proyecto revisará periódicamente la información y la eliminará cuando ya no sea necesaria para esa finalidad o cuando la persona interesada solicite su eliminación, salvo que exista una razón legal para conservarla.",
    "privacy.s5p2": "Puedes solicitar acceso, corrección, actualización, eliminación o retirar tu autorización escribiendo a @turismoparands en Instagram. La retirada de la autorización no afecta el tratamiento realizado antes de recibir la solicitud.",
    "privacy.s6": "6. Seguridad",
    "privacy.s6p1": "La persona titular del proyecto administra el acceso a la hoja de cálculo y a las herramientas utilizadas para gestionar los formularios. Ningún sistema de transmisión o almacenamiento en internet puede garantizar seguridad absoluta, pero el acceso debe limitarse a las personas que necesitan gestionar el proyecto.",
    "privacy.cookiesButton": "Preferencias de cookies",
    "terms.title": "Términos y condiciones",
    "terms.draft": "Borrador provisional: los términos definitivos y la política de compra y reembolsos se publicarán antes de abrir ventas.",
    "terms.p1": "Por ahora este sitio está en etapa de prelanzamiento: no se venden productos ni se realizan cobros.",
    "terms.p2": "Los recursos se están preparando para el lanzamiento. Anotarte para recibir acceso anticipado es gratuito y no implica una compra. Los precios de lanzamiento se muestran en cada ficha.",
    "terms.p3": "Los recursos son herramientas de apoyo y no sustituyen diagnóstico, terapia ni atención profesional.",
  },
  en: {
    "language.label": "Language",
    "language.es": "Spanish",
    "language.en": "English",
    "language.ptBR": "Portuguese (Brazil)",
    "language.ptPT": "Portuguese (Portugal)",
    "language.fr": "French",
    "nav.resources": "Resources",
    "nav.about": "About the project",
    "nav.faq": "FAQ",
    "nav.home": "Home",
    "nav.allResources": "All resources",
    "nav.explore": "Explore resources",
    "suggest.button": "Suggest an idea",
    "hero.eyebrow": "Hello, different brain!",
    "hero.titleStart": "Tools for a life that works",
    "hero.titleHighlight": "with you",
    "hero.titleEnd": ", not against you.",
    "hero.description": "Practical resources to help you get organised, look after your energy and do things your own way. Designed with different ways of experiencing the world in mind.",
    "hero.finder": "Discover what I need",
    "hero.tag": "Your way",
    "value.eyebrow": "Fewer demands, more support",
    "value.title": "You don't need another list of things you should be doing.",
    "value.description": "These resources aim to make specific tasks easier with visual tools, clear instructions and flexible options. You decide what works for you.",
    "value.daily": "For everyday life",
    "value.dailyDesc": "Resources focused on real-life situations.",
    "value.flexible": "Flexible",
    "value.flexibleDesc": "Use only the tools that help you.",
    "value.pace": "At your own pace",
    "value.paceDesc": "No pressure to finish everything or follow a perfect routine.",
    "catalog.eyebrow": "Digital tools",
    "catalog.title": "Resources for real life",
    "catalog.description": "Digital tools for specific situations, without magic formulas or impossible expectations.",
    "catalog.launch": "Coming soon · Free early access, with no obligation",
    "about.eyebrow": "Behind Resources for NDs",
    "about.title": "A project born from Turismo para NDs",
    "about.p1": "Resources for NDs grew out of Turismo para NDs, an educational project about neurodivergence and accessibility that explores ways to make everyday experiences more accessible.",
    "about.p2": "This next chapter expands that idea with practical resources for organisation, energy, sensory needs and other everyday situations.",
    "about.p3": "Our goal is to create tools rooted in real needs and keep exploring what may be useful to the community.",
    "about.follow": "Follow @turismoparands",
    "about.logoAlt": "Turismo para NDs logo, the project this initiative grew from.",
    "faq.eyebrow": "Before you start",
    "faq.title": "Frequently asked questions",
    "faq.description": "Formats, access and who these tools are for.",
    "faq.q1": "What is Resources for NDs?",
    "faq.a1": "A digital resource shop that grew out of Turismo para NDs, with practical tools for everyday situations: organisation, energy, sensory needs, routines and travel.",
    "faq.q2": "Do I need a diagnosis to use the resources?",
    "faq.a2": "No. They're for anyone who finds them useful, whether they have a diagnosis, suspect they may be neurodivergent, or simply feel that traditional tools don't work for them.",
    "faq.q3": "Are the products physical or digital?",
    "faq.a3": "They're all digital. Each product page explains whether a resource is downloadable, printable or editable.",
    "faq.q4": "Can I use the resources on my phone?",
    "faq.a4": "Yes. All files can be opened and read on a phone. For resources where the product page says so, we'll also include a mobile-friendly version with a vertical layout and comfortable text size, alongside the printable PDF.",
    "faq.q5": "How will I receive my purchase?",
    "faq.a5": "Purchases will be made through Hotmart. Sales aren't open yet. Once a resource is available, you'll receive access through Hotmart and its product page will explain the delivery format.",
    "faq.q6": "Do the resources replace professional care?",
    "faq.a6": "No. They're everyday support tools and do not replace diagnosis, therapy or medical or psychological care.",
    "faq.q7": "How can I suggest a new tool?",
    "faq.a7": "Use the “Suggest an idea” button on this page. We read every suggestion.",
    "cookies.preferences": "Cookie preferences",
    "privacy.link": "Privacy policy",
    "terms.link": "Terms",
    "suggest.eyebrow": "Your ideas matter",
    "suggest.title": "What would you like to make easier?",
    "suggest.description": "Tell us which everyday situations are difficult for you. Your ideas help us decide what to create.",
    "footer.tagline": "Tools to do things your way.",
    "footer.links": "Footer links",
    "footer.copyright": "© 2026 Resources for NDs · A project by Turismo para NDs",
    "finder.title": "What would you like to make easier today?",
    "finder.description": "Choose an option to see related ideas. This is not a test or an assessment.",
    "finder.needs": "Needs",
    "finder.ideas": "Ideas for this:",
    "product.resource": "Digital resource",
    "product.forWhen": "For when:",
    "product.helps": "It can help you:",
    "product.view": "View resource",
    "product.earlyAccess": "Get early access",
    "product.problem": "The challenge",
    "product.benefit": "How it can help",
    "product.contents": "What's included",
    "product.contentsNote": "This may change based on community feedback.",
    "product.format": "Format",
    "product.price": "Price",
    "product.earlyTitle": "Early access",
    "product.availableNote": "Online purchases will open soon. For now, sign up to receive the link.",
    "product.waitlistNote": "We're refining this tool with the community. Leave your email and we'll let you know when it's ready and how to get early access (free, with no obligation).",
    "product.notFound": "We couldn't find that resource",
    "product.viewAll": "Browse all resources",
    "status.available": "Available",
    "status.coming_soon": "Coming soon",
    "status.waitlist": "Waitlist",
    "price.toDefine": "Price to be confirmed",
    "price.launch": "Launch",
    "price.regular": "Regular price:",
    "price.launchPrice": "Launch price:",
    "form.email": "Your email",
    "form.trap": "Leave this field empty",
    "form.consent": "I agree to receive email updates about this resource. My email and the resource I choose will be stored using Google Sheets. See the",
    "form.submit": "Get early access",
    "form.saving": "Saving…",
    "form.success": "You're in! You've joined the early-access list.",
    "form.successDetail": "We'll only email you with updates about {product}. You can ask us to delete your email at any time.",
    "form.duplicateTitle": "You've already requested this resource!",
    "form.duplicateDetail": "We've already recorded your early-access request for this product. There's no need to submit it again. You can keep exploring the other resources.",
    "form.understood": "Got it",
    "form.error": "We couldn't send your registration to the spreadsheet. Please try again in a moment.",
    "form.validation": "Please check your details",
    "form.privacy": "privacy policy",
    "suggest.dialogTitle": "Suggest an idea",
    "suggest.dialogDescription": "What everyday situation would you like to make easier?",
    "suggest.idea": "Your idea",
    "suggest.placeholder": "E.g. something to help organise errands that make me anxious…",
    "suggest.sensitive": "Please don't include health details or sensitive personal information.",
    "suggest.email": "Email (optional)",
    "suggest.contactConsent": "I agree to be contacted about this suggestion.",
    "suggest.send": "Send idea",
    "suggest.sending": "Sending…",
    "suggest.success": "Thank you! We received your idea.",
    "suggest.successDetail": "We'll read it carefully. Your idea helps us decide what to create.",
    "suggest.error": "We couldn't send your idea to the spreadsheet. Please try again.",
    "cookie.title": "Your cookies",
    "cookie.notice": "We use the Facebook cookie (Meta Pixel) to measure visits and waitlist sign-ups and help our ads reach the right people. We don't collect health details or sell your email. You can accept or reject cookies and change your choice at any time.",
    "cookie.adLabel": "Facebook measurement and advertising.",
    "cookie.adDescription": "Enable the Meta Pixel cookie to count visits and waitlist sign-ups.",
    "cookie.accept": "Accept all",
    "cookie.reject": "Reject",
    "cookie.save": "Save selection",
    "cookie.configure": "Cookie settings",
    "cookie.aria": "Cookie notice",
    "cookie.skip": "Skip to content",
    "error.notFound": "Page not found",
    "error.notFoundDetail": "The page you're looking for doesn't exist or has been moved.",
    "error.load": "This page couldn't load",
    "error.loadDetail": "Something went wrong. You can try again or go back to the home page.",
    "error.retry": "Try again",
    "error.home": "Go home",
    "privacy.languageNote": "This translation is provided for convenience. The original policy is written in Spanish; if there is any difference in interpretation, the Spanish version will prevail. This information does not replace a legal review for your country.",
    "terms.languageNote": "This translation is provided for convenience. The original Spanish version prevails if there is any difference in interpretation. Final terms will be published before sales open.",
    "privacy.versionLabel": "Version",
    "privacy.metaDescription": "How Recursos para NDs collects and uses waitlist and suggestion data.",
    "terms.metaDescription": "Terms of use for Recursos para NDs during the pre-launch stage.",
    "privacy.title": "Privacy policy",
    "privacy.updated": "Last updated: 22 December 2026",
    "privacy.s1": "1. Who manages the data",
    "privacy.s1p": "Resources for NDs is a project managed from Colombia. The project owner decides how the data is used and handles related requests. For questions or requests to access or delete your information, contact @turismoparands on Instagram.",
    "privacy.s2": "2. What data we collect and why",
    "privacy.s2p1": "Early-access list: when you request updates about a resource, we collect your email address, the name of the resource you selected, the date and time we receive the form, confirmation that you checked the consent box, and the version of this policy shown at that time. We use this information to manage your request and send updates related to that resource.",
    "privacy.s2p2": "Suggestions: if you submit an idea, we store the text and the date and time it was received and, if you choose to provide it, your email address. If you check the contact box, we also record that consent and the relevant policy version.",
    "privacy.s2p3": "We do not ask for health information or payment-card details. Please do not include sensitive personal information in a suggestion.",
    "privacy.s3": "3. Where data is stored",
    "privacy.s3p1": "Forms are received through Google Apps Script. Sign-ups and suggestions are stored in a Google Sheets spreadsheet managed by the project owner. Google provides the technical services needed to receive and store this information. Access to the document should be limited to the owner and authorised collaborators.",
    "privacy.s3p2": "The site may use Meta Pixel to measure visits and advertising events. Where consent is required, Meta Pixel is activated only after you accept. You can change your choice in cookie preferences.",
    "privacy.s3p3": "Google, Cloudflare and Meta may process technical information in the countries where their services operate, in accordance with their respective terms and privacy policies.",
    "privacy.s4": "4. Emails and communications",
    "privacy.s4p1": "When you sign up, you authorise us to use your email to send updates about the resource you selected. The form currently shows an on-screen confirmation but does not send an automatic confirmation email. Any later messages will relate to the stated purpose, and you can ask us to stop contacting you.",
    "privacy.s4p2": "For suggestions, providing an email is optional. We will use it only to reply or follow up on that suggestion if you have expressly checked the contact box.",
    "privacy.s5": "5. Retention and deletion",
    "privacy.s5p1": "We keep data for as long as it is needed to manage the relevant resource or suggestion. The project owner will review the information periodically and delete it when it is no longer needed for that purpose or when the person concerned requests deletion, unless there is a legal reason to keep it.",
    "privacy.s5p2": "You can request access, correction, updates, deletion or withdrawal of your consent by contacting @turismoparands on Instagram. Withdrawing consent does not affect processing carried out before we received your request.",
    "privacy.s6": "6. Security",
    "privacy.s6p1": "The project owner manages access to the spreadsheet and the tools used to handle forms. No internet transmission or storage system can guarantee absolute security, but access should be limited to people who need it to manage the project.",
    "privacy.cookiesButton": "Cookie preferences",
    "terms.title": "Terms and conditions",
    "terms.draft": "Temporary draft: final terms and the purchase and refund policy will be published before sales open.",
    "terms.p1": "This site is currently in pre-launch. No products are being sold and no payments are being collected.",
    "terms.p2": "The resources are being prepared for launch. Joining the early-access list is free and does not commit you to a purchase. Launch prices are shown on each product page.",
    "terms.p3": "The resources are support tools and do not replace diagnosis, therapy or professional care.",
  },
  pt: {
    "language.label": "Idioma",
    "language.es": "Espanhol",
    "language.en": "Inglês",
    "language.ptBR": "Português (Brasil)",
    "language.ptPT": "Português (Portugal)",
    "language.fr": "Francês",
    "nav.resources": "Recursos",
    "nav.about": "Sobre o projeto",
    "nav.faq": "Perguntas frequentes",
    "nav.home": "Início",
    "nav.allResources": "Todos os recursos",
    "nav.explore": "Explorar recursos",
    "suggest.button": "Sugerir uma ideia",
    "hero.eyebrow": "Olá, cérebro diferente!",
    "hero.titleStart": "Ferramentas para uma vida que funcione",
    "hero.titleHighlight": "com você",
    "hero.titleEnd": ", não contra você.",
    "hero.description": "Recursos práticos para ajudar você a se organizar, cuidar da sua energia e fazer as coisas do seu jeito. Criados considerando diferentes formas de vivenciar o mundo.",
    "hero.finder": "Descobrir do que preciso",
    "hero.tag": "Do seu jeito",
    "value.eyebrow": "Menos cobranças, mais apoio",
    "value.title": "Você não precisa de mais uma lista de coisas que deveria fazer.",
    "value.description": "Estes recursos buscam facilitar tarefas específicas com ferramentas visuais, instruções claras e opções flexíveis. Você decide o que usar.",
    "value.daily": "Para o dia a dia",
    "value.dailyDesc": "Recursos voltados para situações reais.",
    "value.flexible": "Flexíveis",
    "value.flexibleDesc": "Use apenas as ferramentas que ajudam você.",
    "value.pace": "No seu ritmo",
    "value.paceDesc": "Sem obrigação de concluir tudo ou seguir uma rotina perfeita.",
    "catalog.eyebrow": "Ferramentas digitais",
    "catalog.title": "Recursos para a vida real",
    "catalog.description": "Ferramentas digitais para situações concretas, sem fórmulas mágicas nem exigências impossíveis.",
    "catalog.launch": "Lançamentos em breve · Acesso antecipado gratuito e sem compromisso",
    "about.eyebrow": "Por trás de Recursos para NDs",
    "about.title": "Um projeto que nasce do Turismo para NDs",
    "about.p1": "Recursos para NDs surgiu do Turismo para NDs, um projeto de divulgação sobre neurodivergência e acessibilidade que busca explorar formas de tornar as experiências cotidianas mais acessíveis.",
    "about.p2": "Esta nova etapa amplia essa ideia com recursos práticos relacionados à organização, energia, necessidades sensoriais e outras situações do dia a dia.",
    "about.p3": "O objetivo é desenvolver ferramentas baseadas em necessidades reais e continuar explorando quais recursos podem ser úteis para a comunidade.",
    "about.follow": "Siga @turismoparands",
    "about.logoAlt": "Logótipo do Turismo para NDs, o projeto de origem.",
    
    "faq.eyebrow": "Antes de começar",
    "faq.title": "Perguntas frequentes",
    "faq.description": "Formatos, acesso e para quem estas ferramentas são indicadas.",
    "faq.q1": "O que é Recursos para NDs?",
    "faq.a1": "Uma loja de recursos digitais que surgiu do Turismo para NDs, com ferramentas práticas para situações do dia a dia: organização, energia, necessidades sensoriais, rotinas e viagens.",
    "faq.q2": "Preciso de um diagnóstico para usar os recursos?",
    "faq.a2": "Não. Eles são para qualquer pessoa a quem possam ser úteis, tenha diagnóstico, suspeite de neurodivergência ou simplesmente sinta que as ferramentas tradicionais não funcionam.",
    "faq.q3": "Os produtos são físicos ou digitais?",
    "faq.a3": "Todos são digitais. Cada página informa se o recurso é para baixar, imprimir ou editar.",
    "faq.q4": "Posso usar os recursos no celular?",
    "faq.a4": "Sim. Todos os arquivos podem ser abertos e lidos no celular. Nos recursos indicados na página do produto, também incluiremos uma versão adaptada à tela do celular, com formato vertical e texto confortável, além do PDF para impressão.",
    "faq.q5": "Como vou receber minha compra?",
    "faq.a5": "As compras serão feitas pela Hotmart. As vendas ainda não estão abertas. Quando um recurso estiver disponível, você receberá o acesso pela Hotmart e a página do produto explicará o formato de entrega.",
    "faq.q6": "Os recursos substituem o atendimento profissional?",
    "faq.a6": "Não. São ferramentas de apoio para o dia a dia e não substituem diagnóstico, terapia nem atendimento médico ou psicológico.",
    "faq.q7": "Como posso sugerir uma nova ferramenta?",
    "faq.a7": "Use o botão “Sugerir uma ideia” nesta página. Lemos todas as sugestões.",
    "cookies.preferences": "Preferências de cookies",
    "privacy.link": "Política de privacidade",
    "terms.link": "Termos",
    "suggest.eyebrow": "Suas ideias importam",
    "suggest.title": "O que você gostaria de tornar mais fácil?",
    "suggest.description": "Conte quais situações do dia a dia são difíceis para você. Suas ideias nos ajudam a decidir o que criar.",
    "footer.tagline": "Ferramentas para fazer as coisas do seu jeito.",
    "footer.links": "Links do rodapé",
    "footer.copyright": "© 2026 Recursos para NDs · Um projeto do Turismo para NDs",
    "finder.title": "O que você gostaria de tornar mais fácil hoje?",
    "finder.description": "Escolha uma opção para ver ideias relacionadas. Isto não é um teste nem uma avaliação.",
    "finder.needs": "Necessidades",
    "finder.ideas": "Ideias para isso:",
    "product.resource": "Recurso digital",
    "product.forWhen": "Para quando:",
    "product.helps": "Pode ajudar você a:",
    "product.view": "Ver recurso",
    "product.earlyAccess": "Quero acesso antecipado",
    "product.problem": "O desafio",
    "product.benefit": "Como pode ajudar",
    "product.contents": "O que vai incluir",
    "product.contentsNote": "O conteúdo pode mudar de acordo com o que a comunidade compartilhar.",
    "product.format": "Formato",
    "product.price": "Preço",
    "product.earlyTitle": "Acesso antecipado",
    "product.availableNote": "As compras online serão habilitadas em breve. Por enquanto, inscreva-se para receber o link.",
    "product.waitlistNote": "Estamos ajustando os últimos detalhes desta ferramenta com a comunidade. Deixe seu e-mail para avisarmos quando estiver pronta e enviar o acesso antecipado (gratuito e sem compromisso).",
    "product.notFound": "Não encontramos esse recurso",
    "product.viewAll": "Ver todos os recursos",
    "status.available": "Disponível",
    "status.coming_soon": "Lançamento em breve",
    "status.waitlist": "Lista de espera",
    "price.toDefine": "Preço a definir",
    "price.launch": "Lançamento",
    "price.regular": "Preço regular:",
    "price.launchPrice": "Preço de lançamento:",
    "form.email": "Seu e-mail",
    "form.trap": "Deixe este campo vazio",
    "form.consent": "Aceito receber novidades por e-mail sobre este recurso. Meu e-mail e o recurso escolhido serão armazenados no Google Sheets. Consulte a",
    "form.submit": "Quero acesso antecipado",
    "form.saving": "Salvando…",
    "form.success": "Pronto! Seu nome está na lista de acesso antecipado.",
    "form.successDetail": "Vamos escrever somente para compartilhar novidades sobre {product}. Você pode pedir a exclusão do seu e-mail quando quiser.",
    "form.duplicateTitle": "Você já solicitou este recurso!",
    "form.duplicateDetail": "Já registramos sua solicitação de acesso antecipado para este produto. Não é necessário enviar novamente. Você pode continuar explorando os outros recursos.",
    "form.understood": "Entendi",
    "form.error": "Não foi possível enviar seu cadastro para a planilha. Tente novamente em instantes.",
    "form.validation": "Confira os dados",
    "form.privacy": "política de privacidade",
    "suggest.dialogTitle": "Sugira uma ideia",
    "suggest.dialogDescription": "Que situação do dia a dia você gostaria de tornar mais fácil?",
    "suggest.idea": "Sua ideia",
    "suggest.placeholder": "Ex.: algo para organizar tarefas que me deixam ansioso…",
    "suggest.sensitive": "Por favor, não inclua dados de saúde nem informações pessoais sensíveis.",
    "suggest.email": "E-mail (opcional)",
    "suggest.contactConsent": "Aceito receber contato sobre esta sugestão.",
    "suggest.send": "Enviar ideia",
    "suggest.sending": "Enviando…",
    "suggest.success": "Obrigado! Recebemos sua ideia.",
    "suggest.successDetail": "Vamos ler com atenção. Sua ideia nos ajuda a decidir o que criar.",
    "suggest.error": "Não foi possível enviar sua ideia para a planilha. Tente novamente.",
    "cookie.title": "Seus cookies",
    "cookie.notice": "Usamos o cookie do Facebook (Meta Pixel) para medir visitas e inscrições na lista de espera e ajudar nossos anúncios a chegar às pessoas certas. Não coletamos dados de saúde nem vendemos seu e-mail. Você pode aceitar ou recusar e mudar sua escolha quando quiser.",
    "cookie.adLabel": "Medição e anúncios do Facebook.",
    "cookie.adDescription": "Ative o cookie do Meta Pixel para contabilizar visitas e inscrições na lista de espera.",
    "cookie.accept": "Aceitar todos",
    "cookie.reject": "Recusar",
    "cookie.save": "Salvar seleção",
    "cookie.configure": "Configurar cookies",
    "cookie.aria": "Aviso de cookies",
    "cookie.skip": "Pular para o conteúdo",
    "error.notFound": "Página não encontrada",
    "error.notFoundDetail": "A página que você procura não existe ou foi movida.",
    "error.load": "Não foi possível carregar esta página",
    "error.loadDetail": "Algo deu errado. Você pode tentar novamente ou voltar ao início.",
    "error.retry": "Tentar novamente",
    "error.home": "Ir para o início",
    "privacy.languageNote": "Esta tradução é fornecida para facilitar a leitura. A política original foi redigida em espanhol; em caso de diferença de interpretação, prevalecerá a versão em espanhol. Estas informações não substituem uma revisão jurídica para o seu país.",
    "terms.languageNote": "Esta tradução é fornecida para facilitar a leitura. A versão original em espanhol prevalece em caso de diferença de interpretação. Os termos definitivos serão publicados antes da abertura das vendas.",
    "privacy.versionLabel": "Versão",
    "privacy.metaDescription": "Como Recursos para NDs recolhe e utiliza os dados da lista de espera e das sugestões.",
    "terms.metaDescription": "Condições de utilização de Recursos para NDs durante a fase de pré-lançamento.",
  "privacy.title": "Política de privacidade",
    "privacy.updated": "Última atualização: 22 de dezembro de 2026",
    "privacy.s1": "1. Quem gerencia os dados",
    "privacy.s1p": "Recursos para NDs é um projeto gerenciado a partir da Colômbia. A pessoa responsável pelo projeto decide como os dados são utilizados e gerencia as solicitações relacionadas. Para dúvidas ou pedidos de acesso ou exclusão, entre em contato com @turismoparands no Instagram.",
    "privacy.s2": "2. Quais dados coletamos e por quê",
    "privacy.s2p1": "Lista de acesso antecipado: quando você solicita novidades sobre um recurso, coletamos seu endereço de e-mail, o nome do recurso escolhido, a data e hora de recebimento do formulário, a confirmação de que marcou a caixa de autorização e a versão desta política exibida naquele momento. Usamos esses dados para gerenciar sua solicitação e enviar novidades relacionadas ao recurso.",
    "privacy.s2p2": "Sugestões: se você enviar uma ideia, armazenamos o texto, a data e hora de recebimento e, se quiser fornecer, seu e-mail. Se marcar a caixa de contato, também registramos essa autorização e a versão correspondente desta política.",
    "privacy.s2p3": "Não solicitamos dados de saúde nem dados de cartão. Evite incluir informações pessoais sensíveis no texto de uma sugestão.",
    "privacy.s3": "3. Onde os dados são armazenados",
    "privacy.s3p1": "Os formulários são recebidos pelo Google Apps Script e as inscrições e sugestões são armazenadas em uma planilha do Google Sheets administrada pela pessoa responsável pelo projeto. O Google fornece os serviços técnicos necessários para receber e armazenar essas informações. O acesso ao documento deve ser limitado à pessoa responsável e a colaboradores autorizados.",
    "privacy.s3p2": "O site pode usar o Meta Pixel para medir visitas e eventos de publicidade. Nos locais onde o consentimento é solicitado, o Meta Pixel só é ativado após a aceitação. Você pode alterar sua escolha nas preferências de cookies.",
    "privacy.s3p3": "Google, Cloudflare e Meta podem processar informações técnicas nos países onde seus serviços operam, de acordo com seus respectivos termos e políticas de privacidade.",
    "privacy.s4": "4. E-mails e comunicações",
    "privacy.s4p1": "Ao se inscrever, você autoriza o uso do seu e-mail para receber novidades sobre o recurso selecionado. Atualmente, o formulário mostra uma confirmação na tela, mas não envia um e-mail automático de confirmação. Se houver comunicações posteriores, elas estarão relacionadas à finalidade indicada e você poderá pedir para não receber mais mensagens.",
    "privacy.s4p2": "Nas sugestões, o e-mail é opcional. Só o utilizaremos para responder ou acompanhar a sugestão quando você marcar expressamente a caixa de contato.",
    "privacy.s5": "5. Retenção e exclusão",
    "privacy.s5p1": "Mantemos os dados enquanto forem necessários para gerenciar o recurso ou a sugestão correspondente. A pessoa responsável pelo projeto revisará as informações periodicamente e as excluirá quando não forem mais necessárias para essa finalidade ou quando a pessoa interessada solicitar a exclusão, salvo se houver uma razão legal para mantê-las.",
    "privacy.s5p2": "Você pode solicitar acesso, correção, atualização, exclusão ou retirar sua autorização entrando em contato com @turismoparands no Instagram. A retirada da autorização não afeta o tratamento realizado antes do recebimento da solicitação.",
    "privacy.s6": "6. Segurança",
    "privacy.s6p1": "A pessoa responsável pelo projeto administra o acesso à planilha e às ferramentas utilizadas para gerenciar os formulários. Nenhum sistema de transmissão ou armazenamento na internet pode garantir segurança absoluta, mas o acesso deve ser limitado às pessoas que precisam dele para gerenciar o projeto.",
    "privacy.cookiesButton": "Preferências de cookies",
    "terms.title": "Termos e condições",
    "terms.draft": "Rascunho provisório: os termos definitivos e a política de compras e reembolsos serão publicados antes da abertura das vendas.",
    "terms.p1": "No momento, este site está em fase de pré-lançamento: não há venda de produtos nem cobranças.",
    "terms.p2": "Os recursos estão sendo preparados para o lançamento. Inscrever-se para receber acesso antecipado é gratuito e não obriga você a comprar. Os preços de lançamento aparecem em cada página de produto.",
    "terms.p3": "Os recursos são ferramentas de apoio e não substituem diagnóstico, terapia nem atendimento profissional.",
  },
  fr: {
    "language.label": "Langue",
    "language.es": "Espagnol",
    "language.en": "Anglais",
    "language.ptBR": "Portugais (Brésil)",
    "language.ptPT": "Portugais (Portugal)",
    "language.fr": "Français",
    "nav.resources": "Ressources",
    "nav.about": "À propos du projet",
    "nav.faq": "Questions fréquentes",
    "nav.home": "Accueil",
    "nav.allResources": "Toutes les ressources",
    "nav.explore": "Explorer les ressources",
    "suggest.button": "Proposer une idée",
    "hero.eyebrow": "Bonjour, cerveau différent !",
    "hero.titleStart": "Des outils pour une vie qui fonctionne",
    "hero.titleHighlight": "avec vous",
    "hero.titleEnd": ", et non contre vous.",
    "hero.description": "Des ressources pratiques pour vous organiser, préserver votre énergie et faire les choses à votre manière. Conçues en tenant compte des différentes façons de vivre le monde.",
    "hero.finder": "Découvrir mes besoins",
    "hero.tag": "À votre manière",
    "value.eyebrow": "Moins d'exigences, plus de soutien",
    "value.title": "Vous n'avez pas besoin d'une autre liste de choses à faire.",
    "value.description": "Ces ressources visent à faciliter certaines tâches grâce à des outils visuels, des instructions claires et des options souples. Vous choisissez ce qui vous convient.",
    "value.daily": "Pour le quotidien",
    "value.dailyDesc": "Des ressources centrées sur des situations réelles.",
    "value.flexible": "Souples",
    "value.flexibleDesc": "N'utilisez que les outils qui vous sont utiles.",
    "value.pace": "À votre rythme",
    "value.paceDesc": "Aucune obligation de tout terminer ni de suivre une routine parfaite.",
    "catalog.eyebrow": "Outils numériques",
    "catalog.title": "Des ressources pour la vraie vie",
    "catalog.description": "Des outils numériques pour des situations concrètes, sans formule magique ni exigence impossible.",
    "catalog.launch": "Prochainement · Accès anticipé gratuit et sans engagement",
    "about.eyebrow": "Derrière Recursos para NDs",
    "about.title": "Un projet né de Turismo para NDs",
    "about.p1": "Recursos para NDs est né de Turismo para NDs, un projet de sensibilisation à la neurodivergence et à l'accessibilité qui explore des façons de rendre les expériences quotidiennes plus accessibles.",
    "about.p2": "Cette nouvelle étape prolonge cette idée avec des ressources pratiques sur l'organisation, l'énergie, les besoins sensoriels et d'autres situations de la vie quotidienne.",
    "about.p3": "Notre objectif est de créer des outils fondés sur des besoins réels et de continuer à chercher les ressources qui peuvent être utiles à la communauté.",
    "about.follow": "Suivre @turismoparands",
    "about.logoAlt": "Logo de Turismo para NDs, le projet à l’origine de cette initiative.",
    "faq.eyebrow": "Avant de commencer",
    "faq.title": "Questions fréquentes",
    "faq.description": "Formats, accès et personnes auxquelles ces outils s'adressent.",
    "faq.q1": "Qu'est-ce que Recursos para NDs ?",
    "faq.a1": "Une boutique de ressources numériques issue de Turismo para NDs, avec des outils pratiques pour le quotidien : organisation, énergie, besoins sensoriels, routines et voyages.",
    "faq.q2": "Faut-il un diagnostic pour utiliser ces ressources ?",
    "faq.a2": "Non. Elles s'adressent à toute personne qui peut en tirer profit, qu'elle ait un diagnostic, qu'elle soupçonne une neurodivergence ou qu'elle ait simplement l'impression que les outils habituels ne lui conviennent pas.",
    "faq.q3": "Les produits sont-ils physiques ou numériques ?",
    "faq.a3": "Ils sont tous numériques. Chaque fiche précise si la ressource est téléchargeable, imprimable ou modifiable.",
    "faq.q4": "Puis-je utiliser les ressources sur mon téléphone ?",
    "faq.a4": "Oui. Tous les fichiers peuvent être ouverts et lus sur téléphone. Pour les ressources indiquées sur leur fiche, nous ajouterons aussi une version adaptée aux écrans mobiles, au format vertical et avec une taille de texte confortable, en plus du PDF imprimable.",
    "faq.q5": "Comment vais-je recevoir mon achat ?",
    "faq.a5": "Les achats se feront via Hotmart. Les ventes ne sont pas encore ouvertes. Lorsqu'une ressource sera disponible, vous y aurez accès via Hotmart et sa fiche précisera le format de livraison.",
    "faq.q6": "Ces ressources remplacent-elles un accompagnement professionnel ?",
    "faq.a6": "Non. Ce sont des outils de soutien au quotidien ; ils ne remplacent ni un diagnostic, ni une thérapie, ni des soins médicaux ou psychologiques.",
    "faq.q7": "Comment proposer un nouvel outil ?",
    "faq.a7": "Utilisez le bouton « Proposer une idée » sur cette page. Nous lisons toutes les propositions.",
    "cookies.preferences": "Préférences des cookies",
    "privacy.link": "Politique de confidentialité",
    "terms.link": "Conditions",
    "suggest.eyebrow": "Vos idées comptent",
    "suggest.title": "Qu'aimeriez-vous rendre plus facile ?",
    "suggest.description": "Dites-nous quelles situations du quotidien vous posent problème. Vos idées nous aident à choisir ce que nous allons créer.",
    "footer.tagline": "Des outils pour faire les choses à votre manière.",
    "footer.links": "Liens de pied de page",
    "footer.copyright": "© 2026 Recursos para NDs · Un projet de Turismo para NDs",
    "finder.title": "Qu'aimeriez-vous rendre plus facile aujourd'hui ?",
    "finder.description": "Choisissez une option pour voir des idées associées. Il ne s'agit ni d'un test ni d'une évaluation.",
    "finder.needs": "Besoins",
    "finder.ideas": "Des idées pour cela :",
    "product.resource": "Ressource numérique",
    "product.forWhen": "Quand :",
    "product.helps": "Cela peut vous aider à :",
    "product.view": "Voir la ressource",
    "product.earlyAccess": "Demander un accès anticipé",
    "product.problem": "La difficulté",
    "product.benefit": "Comment cela peut aider",
    "product.contents": "Contenu prévu",
    "product.contentsNote": "Le contenu peut évoluer selon les retours de la communauté.",
    "product.format": "Format",
    "product.price": "Prix",
    "product.earlyTitle": "Accès anticipé",
    "product.availableNote": "Les achats en ligne seront bientôt disponibles. En attendant, inscrivez-vous pour recevoir le lien.",
    "product.waitlistNote": "Nous peaufinons cet outil avec la communauté. Laissez votre adresse e-mail pour être informé de sa disponibilité et recevoir un accès anticipé (gratuit et sans engagement).",
    "product.notFound": "Cette ressource est introuvable",
    "product.viewAll": "Voir toutes les ressources",
    "status.available": "Disponible",
    "status.coming_soon": "Bientôt disponible",
    "status.waitlist": "Liste d'attente",
    "price.toDefine": "Prix à définir",
    "price.launch": "Lancement",
    "price.regular": "Prix habituel :",
    "price.launchPrice": "Prix de lancement :",
    "form.email": "Votre adresse e-mail",
    "form.trap": "Laissez ce champ vide",
    "form.consent": "J'accepte de recevoir par e-mail des actualités sur cette ressource. Mon adresse e-mail et la ressource choisie seront enregistrées à l'aide de Google Sheets. Consultez la",
    "form.submit": "Demander un accès anticipé",
    "form.saving": "Enregistrement…",
    "form.success": "C'est fait ! Votre inscription à la liste d'accès anticipé est enregistrée.",
    "form.successDetail": "Nous vous écrirons uniquement pour vous donner des nouvelles de {product}. Vous pouvez demander la suppression de votre adresse e-mail à tout moment.",
    "form.duplicateTitle": "Vous avez déjà demandé cette ressource !",
    "form.duplicateDetail": "Votre demande d'accès anticipé pour ce produit est déjà enregistrée. Il n'est pas nécessaire de l'envoyer à nouveau. Vous pouvez continuer à découvrir les autres ressources.",
    "form.understood": "Compris",
    "form.error": "Nous n'avons pas pu enregistrer votre demande dans le tableur. Veuillez réessayer dans un instant.",
    "form.validation": "Veuillez vérifier les informations saisies",
    "form.privacy": "politique de confidentialité",
    "suggest.dialogTitle": "Proposer une idée",
    "suggest.dialogDescription": "Quelle situation du quotidien aimeriez-vous rendre plus facile ?",
    "suggest.idea": "Votre idée",
    "suggest.placeholder": "Ex. : un outil pour organiser les démarches qui m'angoissent…",
    "suggest.sensitive": "Merci de ne pas inclure de données de santé ni d'informations personnelles sensibles.",
    "suggest.email": "E-mail (facultatif)",
    "suggest.contactConsent": "J'accepte d'être contacté au sujet de cette suggestion.",
    "suggest.send": "Envoyer l'idée",
    "suggest.sending": "Envoi…",
    "suggest.success": "Merci ! Nous avons bien reçu votre idée.",
    "suggest.successDetail": "Nous allons la lire attentivement. Elle nous aide à décider quoi créer.",
    "suggest.error": "Nous n'avons pas pu envoyer votre idée au tableur. Veuillez réessayer.",
    "cookie.title": "Vos cookies",
    "cookie.notice": "Nous utilisons le cookie Facebook (Meta Pixel) pour mesurer les visites et les inscriptions à la liste d'attente, et pour aider nos publicités à atteindre les bonnes personnes. Nous ne recueillons pas de données de santé et ne vendons pas votre adresse e-mail. Vous pouvez accepter ou refuser les cookies et modifier votre choix à tout moment.",
    "cookie.adLabel": "Mesure et publicités Facebook.",
    "cookie.adDescription": "Activez le cookie Meta Pixel pour compter les visites et les inscriptions à la liste d'attente.",
    "cookie.accept": "Tout accepter",
    "cookie.reject": "Refuser",
    "cookie.save": "Enregistrer mon choix",
    "cookie.configure": "Configurer les cookies",
    "cookie.aria": "Avis relatif aux cookies",
    "cookie.skip": "Aller au contenu",
    "error.notFound": "Page introuvable",
    "error.notFoundDetail": "La page recherchée n'existe pas ou a été déplacée.",
    "error.load": "Cette page n'a pas pu se charger",
    "error.loadDetail": "Une erreur s'est produite. Vous pouvez réessayer ou revenir à l'accueil.",
    "error.retry": "Réessayer",
    "error.home": "Accueil",
    "privacy.languageNote": "Cette traduction est fournie pour faciliter la lecture. La politique originale est rédigée en espagnol ; en cas de différence d’interprétation, la version espagnole prévaudra. Ces informations ne remplacent pas une vérification juridique dans votre pays.",
    "terms.languageNote": "Cette traduction est fournie pour faciliter la lecture. La version originale en espagnol prévaut en cas de différence d’interprétation. Les conditions définitives seront publiées avant l’ouverture des ventes.",
    "privacy.versionLabel": "Version",
    "privacy.metaDescription": "Comment Recursos para NDs collecte et utilise les données de la liste d’attente et des suggestions.",
    "terms.metaDescription": "Conditions d’utilisation de Recursos para NDs pendant la phase de pré-lancement.",
    "privacy.title": "Politique de confidentialité",
    "privacy.updated": "Dernière mise à jour : 22 décembre 2026",
    "privacy.s1": "1. Qui gère les données",
    "privacy.s1p": "Recursos para NDs est un projet géré depuis la Colombie. La personne responsable du projet décide de l'utilisation des données et traite les demandes associées. Pour toute question ou demande d'accès ou de suppression, contactez @turismoparands sur Instagram.",
    "privacy.s2": "2. Quelles données collectons-nous et pourquoi",
    "privacy.s2p1": "Liste d'accès anticipé : lorsque vous demandez des nouvelles d'une ressource, nous recueillons votre adresse e-mail, le nom de la ressource choisie, la date et l'heure de réception du formulaire, la confirmation de votre consentement et la version de cette politique affichée à ce moment-là. Ces données servent à gérer votre demande et à vous envoyer des informations concernant cette ressource.",
    "privacy.s2p2": "Suggestions : si vous envoyez une idée, nous conservons son texte ainsi que la date et l'heure de réception et, si vous le souhaitez, votre adresse e-mail. Si vous cochez la case de contact, nous enregistrons également ce consentement et la version correspondante de cette politique.",
    "privacy.s2p3": "Nous ne demandons pas de données de santé ni de coordonnées de carte bancaire. Merci de ne pas inclure d'informations personnelles sensibles dans une suggestion.",
    "privacy.s3": "3. Où les données sont-elles conservées ?",
    "privacy.s3p1": "Les formulaires sont reçus via Google Apps Script. Les inscriptions et les suggestions sont stockées dans une feuille de calcul Google Sheets gérée par la personne responsable du projet. Google fournit les services techniques nécessaires à la réception et au stockage de ces informations. L'accès au document doit être limité à la personne responsable et aux collaborateurs autorisés.",
    "privacy.s3p2": "Le site peut utiliser Meta Pixel pour mesurer les visites et les événements publicitaires. Lorsque le consentement est requis, Meta Pixel n'est activé qu'après votre accord. Vous pouvez modifier votre choix dans les préférences des cookies.",
    "privacy.s3p3": "Google, Cloudflare et Meta peuvent traiter des informations techniques dans les pays où leurs services sont exploités, conformément à leurs conditions et politiques de confidentialité respectives.",
    "privacy.s4": "4. E-mails et communications",
    "privacy.s4p1": "En vous inscrivant, vous autorisez l'utilisation de votre adresse e-mail pour recevoir des nouvelles de la ressource choisie. Le formulaire affiche actuellement une confirmation à l'écran, mais n'envoie pas d'e-mail automatique de confirmation. Les éventuels messages ultérieurs seront liés à la finalité indiquée et vous pourrez demander à ne plus être contacté.",
    "privacy.s4p2": "Pour les suggestions, l'adresse e-mail est facultative. Nous ne l'utiliserons pour répondre ou faire un suivi que si vous avez expressément coché la case de contact.",
    "privacy.s5": "5. Conservation et suppression",
    "privacy.s5p1": "Nous conservons les données aussi longtemps que nécessaire pour gérer la ressource ou la suggestion concernée. La personne responsable du projet examine régulièrement les informations et les supprime lorsqu'elles ne sont plus nécessaires à cette finalité ou lorsque la personne concernée en demande la suppression, sauf obligation légale de conservation.",
    "privacy.s5p2": "Vous pouvez demander l'accès, la correction, la mise à jour, la suppression ou le retrait de votre consentement en contactant @turismoparands sur Instagram. Le retrait du consentement n'affecte pas les traitements effectués avant la réception de votre demande.",
    "privacy.s6": "6. Sécurité",
    "privacy.s6p1": "La personne responsable du projet gère les accès au tableur et aux outils utilisés pour traiter les formulaires. Aucun système de transmission ou de stockage sur Internet ne peut garantir une sécurité absolue, mais l'accès doit être limité aux personnes qui en ont besoin pour gérer le projet.",
    "privacy.cookiesButton": "Préférences des cookies",
    "terms.title": "Conditions générales",
    "terms.draft": "Projet provisoire : les conditions définitives ainsi que les politiques d'achat et de remboursement seront publiées avant l'ouverture des ventes.",
    "terms.p1": "Ce site est actuellement en phase de pré-lancement : aucun produit n'est vendu et aucun paiement n'est effectué.",
    "terms.p2": "Les ressources sont en préparation. L'inscription pour recevoir un accès anticipé est gratuite et ne vous engage pas à acheter. Les prix de lancement figurent sur chaque fiche produit.",
    "terms.p3": "Les ressources sont des outils de soutien et ne remplacent ni un diagnostic, ni une thérapie, ni un accompagnement professionnel.",
  },
};

const ptPortugal: MessageSet = {
  "privacy.languageNote": "Esta tradução é fornecida para facilitar a leitura. A política original está redigida em espanhol; se houver alguma diferença de interpretação, prevalecerá a versão em espanhol. Estas informações não substituem uma revisão jurídica para Portugal.",
  "terms.languageNote": "Esta tradução é fornecida para facilitar a leitura. A versão original em espanhol prevalece em caso de diferença de interpretação. Os termos definitivos serão publicados antes da abertura das vendas.",
  "hero.description": "Recursos práticos para se organizar, cuidar da sua energia e fazer as coisas à sua maneira. Criados tendo em conta diferentes formas de experienciar o mundo.",
  "faq.a4": "Sim. Todos os ficheiros podem ser abertos e lidos no telemóvel. Nos recursos indicados na página do produto, incluiremos também uma versão adaptada ao ecrã do telemóvel, em formato vertical e com texto confortável, além do PDF para impressão.",
  "faq.a5": "As compras serão feitas através da Hotmart. As vendas ainda não estão abertas. Quando um recurso estiver disponível, terá acesso através da Hotmart e a página do produto explicará o formato de entrega.",
  "form.email": "O seu e-mail",
  "form.trap": "Deixe este campo vazio",
  "form.consent": "Aceito receber novidades por e-mail sobre este recurso. O meu e-mail e o recurso escolhido serão guardados através do Google Sheets. Consulte a",
  "suggest.email": "E-mail (opcional)",
  "suggest.placeholder": "Ex.: algo para organizar tarefas que me deixam ansioso…",
  "cookie.notice": "Utilizamos o cookie do Facebook (Meta Pixel) para medir as visitas e as inscrições na lista de espera e ajudar os nossos anúncios a chegar às pessoas certas. Não recolhemos dados de saúde nem vendemos o seu e-mail. Pode aceitar ou rejeitar e alterar a sua escolha quando quiser.",
};

export type ProductTranslation = {
  name: string;
  problem: string;
  benefit: string;
  format: string;
  description: string;
  contents: string[];
};

const productTranslations: Record<string, Record<"en" | "pt" | "fr", ProductTranslation>> = {
  "kit-antisobrecarga": {
    en: { name: "Sensory Overload Kit", problem: "When noise, light or people feel like too much and you don't know where to start to turn things down.", benefit: "Keep a visual plan close at hand to spot early signs and choose what to do.", format: "Printable PDF + mobile version", description: "A toolkit concept to help prepare for, recognise and navigate sensory overload with simple tools.", contents: ["Early-signs map", "“What do I need right now?” cards", "Checklist to prepare before going out", "Post-overload plan template"] },
    pt: { name: "Kit Antissobrecarga Sensorial", problem: "Quando há demasiado ruído, luz ou pessoas e não sabe por onde começar a reduzir a intensidade.", benefit: "Ter um plano visual à mão para reconhecer sinais e escolher o que fazer.", format: "PDF para impressão + versão para telemóvel", description: "Uma proposta de kit para preparar, reconhecer e atravessar momentos de sobrecarga sensorial com ferramentas simples.", contents: ["Mapa de sinais precoces", "Cartões «Do que preciso agora?»", "Lista para preparar uma saída", "Modelo de plano após a sobrecarga"] },
    fr: { name: "Kit anti-surcharge sensorielle", problem: "Quand le bruit, la lumière ou la présence d'autres personnes deviennent trop difficiles et que vous ne savez pas par où commencer pour réduire l'intensité.", benefit: "Avoir un plan visuel à portée de main pour repérer les signes et choisir quoi faire.", format: "PDF imprimable + version mobile", description: "Une idée de kit pour anticiper, reconnaître et traverser les moments de surcharge sensorielle avec des outils simples.", contents: ["Carte des premiers signes", "Cartes « De quoi ai-je besoin maintenant ? »", "Liste de préparation avant une sortie", "Modèle de plan après une surcharge"] },
  },
  "destraba-el-dia": {
    en: { name: "Get Unstuck Today", problem: "You have a thousand things to do, but can't get started on any of them.", benefit: "Break tasks into tiny steps and choose one to begin with.", format: "Editable PDF", description: "Templates to help you get unstuck when task paralysis gets in the way.", contents: ["Energy-based task board", "Task breakdown into micro-steps", "Quick-start menu", "Guilt-free weekly tracker"] },
    pt: { name: "Destrave o Dia", problem: "Tem mil coisas pendentes e não consegue começar nenhuma.", benefit: "Dividir tarefas em pequenos passos e escolher uma para começar.", format: "PDF editável", description: "Modelos para ajudar a destravar o dia quando a paralisia diante das tarefas aparece.", contents: ["Quadro de tarefas por nível de energia", "Divisão de tarefas em micropassos", "Menu de início rápido", "Acompanhamento semanal sem culpa"] },
    fr: { name: "Débloquer la journée", problem: "Vous avez mille choses à faire, mais aucune ne démarre.", benefit: "Découper les tâches en toutes petites étapes et en choisir une pour commencer.", format: "PDF modifiable", description: "Des modèles pour débloquer la journée lorsque la paralysie face aux tâches se fait sentir.", contents: ["Tableau des tâches selon l'énergie", "Découpage des tâches en micro-étapes", "Menu pour se lancer rapidement", "Suivi hebdomadaire sans culpabilité"] },
  },
  "viajar-a-mi-manera": {
    en: { name: "Travel Your Way", problem: "Travel is exciting, but uncertainty and changes can be exhausting.", benefit: "Prepare for a trip with visual guides and backup plans.", format: "Printable PDF", description: "Tools inspired by Turismo para NDs to plan trips and outings with fewer surprises.", contents: ["Step-by-step trip planner", "Sensory packing list", "Visual guide for airports and stations", "Plan B for unexpected changes"] },
    pt: { name: "Viajar à Minha Maneira", problem: "Viajar é emocionante, mas a incerteza e as mudanças podem ser desgastantes.", benefit: "Antecipar a viagem com guias visuais e planos alternativos.", format: "PDF para impressão", description: "Ferramentas inspiradas no Turismo para NDs para planear viagens e passeios com menos surpresas.", contents: ["Planeador de viagem passo a passo", "Lista de bagagem sensorial", "Guia visual para aeroportos e terminais", "Plano B para imprevistos"] },
    fr: { name: "Voyager à ma façon", problem: "Voyager est enthousiasmant, mais l'incertitude et les changements peuvent épuiser.", benefit: "Anticiper le voyage grâce à des guides visuels et des solutions de rechange.", format: "PDF imprimable", description: "Des outils issus de Turismo para NDs pour préparer des voyages et des sorties avec moins de surprises.", contents: ["Planificateur de voyage étape par étape", "Liste de bagages sensorielle", "Guide visuel pour les aéroports et les gares", "Plan B en cas d'imprévu"] },
  },
  "bateria-social": {
    en: { name: "Social Battery", problem: "You run out of energy halfway through the week and don't know where it went.", benefit: "See how much energy your plans may take and make room for rest.", format: "Printable PDF + mobile version", description: "A visual tool to look after your social energy without isolating yourself or pushing too hard.", contents: ["Daily battery tracker", "Plans and events calculator", "Recharge menu", "Phrases for leaving a plan"] },
    pt: { name: "Bateria Social", problem: "Chega a meio da semana sem energia e não sabe para onde ela foi.", benefit: "Perceber quanta energia os seus planos exigem e reservar tempo para descansar.", format: "PDF para impressão + versão para telemóvel", description: "Uma ferramenta visual para cuidar da sua energia social sem se isolar nem se exigir demasiado.", contents: ["Medidor diário de energia", "Calculadora de planos e eventos", "Menu de recarga", "Frases para sair de um plano"] },
    fr: { name: "Batterie sociale", problem: "Vous arrivez au milieu de la semaine sans énergie, sans savoir où elle est passée.", benefit: "Visualiser l'énergie que vos projets peuvent demander et prévoir des temps de repos.", format: "PDF imprimable + version mobile", description: "Un outil visuel pour prendre soin de votre énergie sociale sans vous isoler ni vous surmener.", contents: ["Suivi quotidien de la batterie", "Calculateur de sorties et d'événements", "Menu de recharge", "Phrases pour quitter une activité"] },
  },
  "rutinas-sin-rigidez": {
    en: { name: "Flexible Routines", problem: "Perfect routines last three days, then make you feel worse.", benefit: "Build routines with minimal versions for low-energy days.", format: "Editable PDF", description: "Routine templates that adapt to you, not the other way around.", contents: ["Routines for three energy levels", "Basic self-care cards", "Flexible tracker", "Guide to starting again without guilt"] },
    pt: { name: "Rotinas sem Rigidez", problem: "As rotinas perfeitas duram três dias e depois fazem você se sentir pior.", benefit: "Criar rotinas com versões mínimas para dias de pouca energia.", format: "PDF editável", description: "Modelos de rotina que se adaptam a você, e não o contrário.", contents: ["Rotinas em três níveis de energia", "Cartões de autocuidado básico", "Acompanhamento flexível", "Guia para retomar sem culpa"] },
    fr: { name: "Routines sans rigidité", problem: "Les routines parfaites durent trois jours, puis vous font vous sentir encore moins bien.", benefit: "Créer des routines avec des versions minimales pour les jours où l'énergie manque.", format: "PDF modifiable", description: "Des modèles de routines qui s'adaptent à vous, et non l'inverse.", contents: ["Routines selon trois niveaux d'énergie", "Cartes de soins personnels essentiels", "Suivi flexible", "Guide pour reprendre sans culpabilité"] },
  },
  "mi-manual-de-instrucciones": {
    en: { name: "My User Manual", problem: "It's hard to explain what you need at work, at home or with friends.", benefit: "Create your own document to share how you work best.", format: "Editable PDF", description: "A guided workbook to understand yourself and communicate your needs in your own words.", contents: ["Guided self-discovery questions", "Personal user-manual template", "Short version to share", "Ideas for requesting adjustments"] },
    pt: { name: "Meu Manual de Instruções", problem: "É difícil explicar do que você precisa no trabalho, em casa ou com amizades.", benefit: "Criar um documento próprio para compartilhar como funciona melhor para você.", format: "PDF editável", description: "Um caderno guiado para conhecer-se e comunicar suas necessidades com suas próprias palavras.", contents: ["Perguntas de autoconhecimento", "Modelo de manual pessoal", "Versão curta para compartilhar", "Ideias de adaptações que você pode pedir"] },
    fr: { name: "Mon mode d'emploi", problem: "Vous avez du mal à expliquer vos besoins au travail, à la maison ou avec vos proches.", benefit: "Créer votre propre document pour expliquer la façon dont vous fonctionnez le mieux.", format: "PDF modifiable", description: "Un carnet guidé pour mieux vous connaître et communiquer vos besoins avec vos propres mots.", contents: ["Questions guidées pour mieux se connaître", "Modèle de mode d'emploi personnel", "Version courte à partager", "Idées d'aménagements à demander"] },
  },
};

const ptPortugalProducts: Record<string, ProductTranslation> = {
  "kit-antisobrecarga": {
    "name": "Kit para Sobrecarga Sensorial",
    "problem": "Quando há demasiado ruído, luz ou pessoas e não sabe por onde começar a reduzir a intensidade.",
    "benefit": "Ter um plano visual à mão para reconhecer sinais e escolher o que fazer.",
    "format": "PDF para imprimir + versão para telemóvel",
    "description": "Uma proposta de kit para preparar, reconhecer e lidar com momentos de sobrecarga sensorial através de ferramentas simples.",
    "contents": [
      "Mapa de sinais precoces",
      "Cartões «De que preciso agora?»",
      "Lista de preparação para sair",
      "Modelo de plano após a sobrecarga"
    ]
  },
  "destraba-el-dia": {
    "name": "Desbloquear o Dia",
    "problem": "Tem muitas tarefas pendentes e não consegue começar nenhuma.",
    "benefit": "Dividir tarefas em pequenos passos e escolher uma para começar.",
    "format": "PDF editável",
    "description": "Modelos para ajudar a desbloquear o dia quando surge a paralisia perante as tarefas.",
    "contents": [
      "Quadro de tarefas por nível de energia",
      "Ferramenta para dividir tarefas em microetapas",
      "Menu para começar rapidamente",
      "Registo semanal sem culpa"
    ]
  },
  "viajar-a-mi-manera": {
    "name": "Viajar à Minha Maneira",
    "problem": "Viajar é entusiasmante, mas a incerteza e as mudanças podem ser desgastantes.",
    "benefit": "Antecipar a viagem com guias visuais e planos alternativos.",
    "format": "PDF para imprimir",
    "description": "Ferramentas inspiradas no Turismo para NDs para planear viagens e passeios com menos surpresas.",
    "contents": [
      "Planeador de viagem passo a passo",
      "Lista de bagagem sensorial",
      "Guia visual para aeroportos e estações",
      "Plano B para imprevistos"
    ]
  },
  "bateria-social": {
    "name": "Bateria Social",
    "problem": "Chega a meio da semana sem energia e não sabe para onde ela foi.",
    "benefit": "Perceber quanta energia os seus planos exigem e reservar tempo para descansar.",
    "format": "PDF para imprimir + versão para telemóvel",
    "description": "Uma ferramenta visual para cuidar da energia social sem isolamento nem exigências excessivas.",
    "contents": [
      "Medidor diário de energia",
      "Calculadora de planos e eventos",
      "Menu de recarga",
      "Frases para sair de um plano"
    ]
  },
  "rutinas-sin-rigidez": {
    "name": "Rotinas sem Rigidez",
    "problem": "As rotinas perfeitas duram três dias e depois deixam a pessoa a sentir-se pior.",
    "benefit": "Criar rotinas com versões mínimas para os dias de pouca energia.",
    "format": "PDF editável",
    "description": "Modelos de rotinas que se adaptam a si, e não o contrário.",
    "contents": [
      "Rotinas em três níveis de energia",
      "Cartões de autocuidado básico",
      "Registo flexível",
      "Guia para retomar sem culpa"
    ]
  },
  "mi-manual-de-instrucciones": {
    "name": "O Meu Manual de Instruções",
    "problem": "É difícil explicar do que precisa no trabalho, em casa ou com amigos.",
    "benefit": "Criar um documento próprio para partilhar a forma como funciona melhor.",
    "format": "PDF editável",
    "description": "Um caderno orientado para se conhecer melhor e comunicar as suas necessidades pelas suas próprias palavras.",
    "contents": [
      "Perguntas orientadoras de autoconhecimento",
      "Modelo de manual pessoal",
      "Versão curta para partilhar",
      "Ideias de adaptações a pedir"
    ]
  }
};

const categoryTranslations: Record<string, Record<"en" | "pt" | "fr", { name: string; description: string }>> = {
  organizacion: {
    en: { name: "Organisation and tasks", description: "Getting started, prioritising and finishing without fighting your brain." },
    pt: { name: "Organização e tarefas", description: "Começar, definir prioridades e terminar sem lutar contra a sua cabeça." },
    fr: { name: "Organisation et tâches", description: "Commencer, établir des priorités et terminer sans vous battre contre votre cerveau." },
  },
  sensorial: {
    en: { name: "Sensory overload", description: "Notice early signs and know what to do when everything feels like too much." },
    pt: { name: "Sobrecarga sensorial", description: "Reconhecer sinais e ter à mão o que fazer quando tudo fica demais." },
    fr: { name: "Surcharge sensorielle", description: "Repérer les signes et savoir quoi faire quand tout devient trop intense." },
  },
  "energia-social": {
    en: { name: "Social energy and rest", description: "Keep an eye on your energy and plan breaks without guilt." },
    pt: { name: "Energia social e descanso", description: "Acompanhar sua energia e planear pausas sem culpa." },
    fr: { name: "Énergie sociale et repos", description: "Suivre votre énergie et prévoir des pauses sans culpabiliser." },
  },
  rutinas: {
    en: { name: "Routines and self-care", description: "Routines that adapt to your good days and your harder days." },
    pt: { name: "Rotinas e autocuidado", description: "Rotinas que se adaptam aos dias bons e aos dias mais difíceis." },
    fr: { name: "Routines et soins personnels", description: "Des routines qui s'adaptent aux bons jours comme aux jours plus difficiles." },
  },
  viajes: {
    en: { name: "Accessible travel and experiences", description: "Plan outings and trips with fewer surprises." },
    pt: { name: "Viagens e experiências acessíveis", description: "Planear passeios e viagens com menos surpresas." },
    fr: { name: "Voyages et expériences accessibles", description: "Préparer des sorties et des voyages avec moins de surprises." },
  },
  autoconocimiento: {
    en: { name: "Self-knowledge and communication", description: "Understand how you work and explain it to other people." },
    pt: { name: "Autoconhecimento e comunicação", description: "Entender como você funciona e explicar isso a outras pessoas." },
    fr: { name: "Connaissance de soi et communication", description: "Comprendre votre fonctionnement et l'expliquer aux autres." },
  },
};

function getMessageSet(locale: Locale): MessageSet {
  const base = messages[locale === "pt-BR" || locale === "pt-PT" ? "pt" : locale];
  return locale === "pt-PT" ? { ...base, ...ptPortugal } : base;
}

export function getText(locale: Locale, key: string): string {
  const value = getMessageSet(locale)[key] ?? messages.es[key] ?? key;
  return value;
}

export function localizeProduct(product: Product, locale: Locale) {
  if (locale === "es") return product;
  const language = locale === "pt-BR" || locale === "pt-PT" ? "pt" : locale;
  const translation = locale === "pt-PT"
    ? ptPortugalProducts[product.slug]
    : productTranslations[product.slug]?.[language];
  if (!translation) return product;
  return {
    ...product,
    name: translation.name,
    problem: translation.problem,
    benefit: translation.benefit,
    format: translation.format,
    description: translation.description,
    proposedContents: translation.contents,
  };
}

export function localizeCategory(category: Category, locale: Locale): Category {
  if (locale === "es") return category;
  const language = locale === "pt-BR" || locale === "pt-PT" ? "pt" : locale;
  const translated = categoryTranslations[category.slug]?.[language];
  return translated ? { ...category, ...translated } : category;
}

const LOCALE_COOKIE = "rpn_locale";

function localeFromCookie(cookieHeader: string | null | undefined): Locale | null {
  const entry = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${LOCALE_COOKIE}=`));
  if (!entry) return null;
  return normalizeLocale(entry.slice(LOCALE_COOKIE.length + 1));
}

function browserCookieLocale(): Locale | null {
  if (typeof document === "undefined") return null;
  return localeFromCookie(document.cookie);
}

function persistLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("rpn:locale", locale);
  } catch {
    // The cookie still preserves the preference if localStorage is unavailable.
  }
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

export function normalizeLocale(value: string | null): Locale | null {
  if (!value) return null;
  const normalized = value.toLowerCase();
  if (normalized === "es" || normalized.startsWith("es-")) return "es";
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  if (normalized === "fr" || normalized.startsWith("fr-")) return "fr";
  if (normalized === "pt-pt" || normalized.startsWith("pt-pt-")) return "pt-PT";
  if (normalized === "pt" || normalized.startsWith("pt-")) return "pt-BR";
  return null;
}

/** Resolve language from the URL or request cookie so SSR can render it before hydration. */
export function getInitialLocale(
  search: Record<string, unknown>,
  cookieHeader?: string | null,
): Locale {
  const queryLocale = normalizeLocale(typeof search.lang === "string" ? search.lang : null);
  return queryLocale ?? localeFromCookie(cookieHeader) ?? "es";
}

function detectLocale(): Locale {
  if (typeof window === "undefined") return "es";
  const queryLocale = normalizeLocale(new URLSearchParams(window.location.search).get("lang"));
  if (queryLocale) return queryLocale;
  const cookieLocale = browserCookieLocale();
  if (cookieLocale) return cookieLocale;
  try {
    const savedLocale = normalizeLocale(window.localStorage.getItem("rpn:locale"));
    if (savedLocale) return savedLocale;
  } catch {
    // Storage may be unavailable; browser language detection still works.
  }
  for (const language of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const match = normalizeLocale(language);
    if (match) return match;
  }
  return "es";
}

type I18nContextValue = {
  locale: Locale;
  ready: boolean;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  product: (value: Product) => Product;
  category: (value: Category) => Category;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children, initialLocale = "es" }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  // Spanish is the default language, so it can render immediately. Other
  // locales start with the neutral skeleton while the saved language loads.
  const [ready, setReady] = useState(initialLocale === "es");

  useEffect(() => {
    const detected = detectLocale();
    setLocaleState(detected);
    persistLocale(detected);

    if (detected === "es") {
      setReady(true);
      return;
    }

    setReady(false);
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    persistLocale(nextLocale);
    document.documentElement.lang = nextLocale;
  }, []);

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    ready,
    setLocale,
    t: (key) => getText(locale, key),
    product: (item) => localizeProduct(item, locale),
    category: (item) => localizeCategory(item, locale),
  }), [locale, ready, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
