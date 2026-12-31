// Datos del estudio en un solo lugar: los usan las secciones y el JSON-LD.

const PHONE = '5491157203891';

/** Link a WhatsApp con el mensaje ya escrito. */
export const wa = (message = 'Hola Dr. Pérez, le escribo desde su web. Quisiera realizar una consulta.') =>
    `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const site = {
    name: 'Estudio Jurídico Leonardo Pérez',
    lawyer: 'Dr. Leonardo Javier Pérez',
    phoneDisplay: '11 5720-3891',
    phoneE164: `+${PHONE}`,
    // Segunda línea: solo llamadas, WhatsApp sigue en la principal.
    phone2Display: '11 7271-5990',
    phone2E164: '+5491172715990',
    email: 'contacto@estudioleonardoperez.com.ar',
    street: 'Arenales 3889',
    postalCode: 'B1653',
    geo: { lat: -34.5615365, lng: -58.5535826 },
    mapEmbed: 'https://maps.google.com/maps?q=Estudio%20Juridico%20Leonardo%20Perez%2C%20Arenales%203889%2C%20Villa%20Ballester&hl=es-419&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapDirections: 'https://www.google.com/maps/search/?api=1&query=Arenales+3889+Villa+Ballester',
    googleProfile: 'https://maps.app.goo.gl/xayKN41uyvbVsTMF9',
    // Ficha de Google consultada el 29/12/2026. Actualizar cuando cambie.
    google: { rating: '5,0', count: 11 },
};

export const nav = [
    { href: '#sobre-mi', label: 'Sobre el Dr.' },
    { href: '#servicios', label: 'Áreas de práctica' },
    { href: '#opiniones', label: 'Opiniones' },
    { href: '#faq', label: 'Preguntas' },
    { href: '#ubicacion', label: 'Contacto' },
];

export const areas = [
    {
        icon: 'familia',
        title: 'Derecho de Familia',
        intro: 'Con prioridad en la protección de los derechos del niño.',
        items: ['Divorcios (express y contenciosos)', 'Alimentos y cuota alimentaria', 'Régimen de visitas y filiaciones'],
        message: 'Hola Dr. Pérez, quisiera hacer una consulta sobre Derecho de Familia.',
    },
    {
        icon: 'comercial',
        title: 'Derecho Comercial',
        intro: 'Asesoramiento a empresas y particulares.',
        items: ['Contratos comerciales', 'Ejecuciones, cheques y pagarés', 'Concursos preventivos'],
        message: 'Hola Dr. Pérez, quisiera hacer una consulta sobre Derecho Comercial.',
    },
    {
        icon: 'previsional',
        title: 'Previsional',
        intro: 'Acompañamiento completo en trámites ante ANSES.',
        items: ['Jubilaciones y pensiones', 'Reajustes de haberes', 'Moratorias'],
        message: 'Hola Dr. Pérez, quisiera hacer una consulta previsional (jubilación, pensión o reajuste).',
    },
] as const;

export const steps = [
    { title: 'Solicitud de consulta', text: 'Nos escribe previamente por WhatsApp y elige si la consulta será presencial o virtual.' },
    { title: 'Evaluación', text: 'Analizamos la viabilidad sin costo.' },
    { title: 'Acción legal', text: 'Si decide avanzar, iniciamos el reclamo.' },
];

// Años aproximados a partir de las fechas relativas que muestra Google.
export const reviews = [
    {
        text: 'Excelente abogado y persona, nos resolvió la lucha de cuota de alimentos súper rápido para beneficio de mi hija porque tiene una gran calidad humana, le importa cuidar los derechos, súper recomendable!',
        name: 'Carla G.',
        topic: 'Cuota alimentaria',
        year: '2025',
    },
    {
        text: 'Excelente profesional, muchas gracias por tu dedicación. Altamente recomendable.',
        name: 'Nancy R.',
        topic: 'Laboral',
        year: '2025',
    },
    {
        text: 'Excelente profesional. Se resolvió todo en muy buen tiempo.',
        name: 'Andrea D.',
        topic: 'Familia',
        year: '2024',
    },
];

// Las respuestas admiten <strong>.
export const faqs = [
    {
        q: '¿La primera consulta tiene costo?',
        a: 'La primera consulta tiene un costo fijo para el análisis profundo de su caso. Este valor <strong>se bonifica totalmente</strong> si decide iniciar el trámite con el estudio. Esto asegura una dedicación profunda a su caso desde el inicio.',
    },
    {
        q: '¿Cuánto tiempo tarda un trámite de divorcio o laboral?',
        a: 'La duración es variable y depende del juzgado. Nuestro compromiso es la <strong>celeridad</strong>. Trabajamos activamente en mediaciones para resolver el conflicto sin dilaciones, buscando siempre el plazo más corto.',
    },
    {
        q: '¿Qué documentación necesito para iniciar mi jubilación?',
        a: 'Para iniciar su trámite jubilatorio, requerimos DNI, CUIL y su <strong>historia laboral</strong> completa (certificaciones de servicios y haberes). Le guiaremos en la obtención de cualquier documento faltante.',
    },
    {
        q: '¿Trabajan con honorarios de éxito (cuota litis)?',
        a: 'Sí. En juicios laborales, por reajustes previsionales y otros, ofrecemos la modalidad de honorarios a resultado (<strong>cuota litis</strong>). Nuestros honorarios se cubren con el éxito obtenido en su caso, sin adelantos.',
    },
    {
        q: '¿Puedo hacer la consulta online/virtual?',
        a: 'Absolutamente. Ofrecemos <strong>consultas por videollamada</strong> (Meet/Zoom) para su comodidad. Eliminamos las barreras geográficas y nos adaptamos a su agenda, ideal para clientes de Capital Federal o interior.',
    },
    {
        q: '¿Manejan casos en Capital Federal?',
        a: 'Nuestra principal área de trabajo es la Provincia de Buenos Aires (Lomas, San Martín, etc.). Sin embargo, evaluamos y tomamos casos en <strong>Capital Federal (CABA)</strong> si la complejidad y el alcance lo requieren. No dude en consultar.',
    },
];
