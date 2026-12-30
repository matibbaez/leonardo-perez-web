import { areas, faqs, site } from './site';

/** Datos estructurados para Google. Las reseñas no se marcan: Google no admite
 *  aggregateRating de un negocio local publicado en su propio sitio. */
export function buildSchema(url: string, image: string) {
    const id = `${url}#estudio`;
    const lawyerId = `${url}#leonardo-perez`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': ['LegalService', 'Attorney'],
                '@id': id,
                name: site.name,
                description:
                    'Estudio jurídico en Villa Ballester, Partido de San Martín. Derecho de Familia, Derecho Comercial y Previsional.',
                url,
                image,
                telephone: site.phoneE164,
                email: site.email,
                founder: { '@id': lawyerId },
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: site.street,
                    addressLocality: 'Villa Ballester',
                    addressRegion: 'Buenos Aires',
                    postalCode: site.postalCode,
                    addressCountry: 'AR',
                },
                geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
                hasMap: site.googleProfile,
                areaServed: [
                    { '@type': 'City', name: 'Villa Ballester' },
                    { '@type': 'AdministrativeArea', name: 'Partido de General San Martín' },
                    { '@type': 'State', name: 'Provincia de Buenos Aires' },
                ],
                openingHoursSpecification: {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    opens: '09:00',
                    closes: '19:00',
                },
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Áreas de práctica',
                    itemListElement: areas.map((area) => ({
                        '@type': 'Offer',
                        itemOffered: {
                            '@type': 'Service',
                            name: area.title,
                            description: `${area.intro} ${area.items.join(', ')}.`,
                        },
                    })),
                },
            },
            {
                '@type': 'Person',
                '@id': lawyerId,
                name: 'Leonardo Javier Pérez',
                honorificPrefix: 'Dr.',
                jobTitle: 'Abogado',
                worksFor: { '@id': id },
                alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de Buenos Aires' },
                knowsAbout: areas.map((area) => area.title),
            },
            {
                '@type': 'WebSite',
                '@id': `${url}#web`,
                url,
                name: site.name,
                inLanguage: 'es-AR',
                publisher: { '@id': id },
            },
            {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                mainEntity: faqs.map(({ q, a }) => ({
                    '@type': 'Question',
                    name: q,
                    acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') },
                })),
            },
        ],
    };
}
