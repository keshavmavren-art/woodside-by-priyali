import { useEffect } from 'react';
import { BRAND_IDENTITY, CORE_FAQS, type FaqEntry, SITE_URL } from '../data/seoConfig';

interface SeoSchemaProps {
  pagePath?: string;
  pageName?: string;
  pageDescription?: string;
  faqs?: FaqEntry[];
}

export function buildStructuredDataGraph({
  pagePath = '/',
  pageName = BRAND_IDENTITY.homeTitle,
  pageDescription = BRAND_IDENTITY.homeDescription,
  faqs = CORE_FAQS,
}: SeoSchemaProps = {}) {
  const canonicalUrl = `${SITE_URL}${pagePath === '/' ? '/' : pagePath.replace(/\/+$/, '')}`;
  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'WoodSide by Priyali (Woodside Habitat)',
      item: `${SITE_URL}/`,
    },
  ];
  if (pagePath !== '/') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: pageName,
      item: canonicalUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_IDENTITY.primaryName,
        alternateName: [BRAND_IDENTITY.alternateName, BRAND_IDENTITY.shortName],
        description: pageDescription,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#localbusiness` },
      },
      {
        '@type': ['FurnitureStore', 'HomeGoodsStore', 'LocalBusiness'],
        '@id': `${SITE_URL}/#localbusiness`,
        name: BRAND_IDENTITY.primaryName,
        alternateName: [
          'Woodside Habitat',
          'Woodside',
          'WoodSide by Priyali Gurugram',
          'Woodside Furniture Sector 104',
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/media/woodside-crest.jpg`,
        image: [
          `${SITE_URL}/media/luxury-modular-kitchen.jpg`,
          `${SITE_URL}/media/factory-cnc-milling.jpg`,
          `${SITE_URL}/media/luxury-modular-wardrobe.jpg`,
          `${SITE_URL}/media/sofa-cognac-slate.png`,
        ],
        priceRange: '₹₹₹',
        foundingDate: '2010',
        founder: {
          '@type': 'Person',
          name: BRAND_IDENTITY.founder,
          jobTitle: 'Founder & Managing Director',
        },
        telephone: BRAND_IDENTITY.phones,
        email: BRAND_IDENTITY.email,
        description: pageDescription,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BRAND_IDENTITY.addressStreet,
          addressLocality: BRAND_IDENTITY.addressCity,
          addressRegion: BRAND_IDENTITY.addressRegion,
          addressCountry: BRAND_IDENTITY.addressCountry,
        },
        areaServed: [
          'Sector 104 Gurugram',
          'Dwarka Expressway',
          'Gurugram',
          'Gurgaon',
          'Delhi NCR',
        ],
        // Clean official profile links; update/append verified Google Business Profile & Facebook URLs below when available
        sameAs: [
          'https://www.instagram.com/woodsideluxurykitchenwardrobe/',
          'https://www.google.com/maps/search/?api=1&query=WoodSide+by+Priyali+Plot+No+111+Sector+104+Dwarka+Expressway+Gurugram',
          'https://www.youtube.com/channel/UCBCFPhW7llyq34g_9ZKK-7w',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'WoodSide by Priyali (Woodside Habitat) — Gurugram Catalog',
          itemListElement: [
            {
              '@type': 'OfferCatalog',
              name: 'Modular Kitchens in Gurugram',
              url: `${SITE_URL}/modular-kitchens-gurugram`,
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Modular Kitchens in Gurugram',
                    description:
                      'Factory-direct Acrylic & ICA French Matte PU modular kitchens on CenturyPly BWP Marine Ply with Hettich Germany soft-close hardware.',
                  },
                },
              ],
            },
            {
              '@type': 'OfferCatalog',
              name: 'Custom Wooden Furniture (Beds, Sofas, Dining Sets, Wardrobes)',
              url: `${SITE_URL}/wooden-furniture-sector-104-gurugram`,
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Custom Wooden Furniture (Beds, Sofas, Dining Sets, Wardrobes)',
                    description:
                      'Made-to-measure solid wood beds, sofas, marble dining sets, walk-in wardrobes & B2B millwork crafted in Sector 104 Gurugram.',
                  },
                },
              ],
            },
            {
              '@type': 'OfferCatalog',
              name: 'Luxury Home Furnishings & Interior Solutions',
              url: `${SITE_URL}/luxury-furnishings-gurugram`,
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Luxury Home Furnishings & Interior Solutions',
                    description:
                      'Sculpted lounge seating, Belgian linen drapery, motorized tracks, and B2B commercial turnkey interiors across Gurugram.',
                  },
                },
              ],
            },
          ],
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5.0',
          bestRating: '5',
          ratingCount: '6',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '10:00',
            closes: '20:00',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs,
      },
    ],
  };
}

/**
 * Reusable JSON-LD Schema injector synchronizing static head markup
 * and dynamic route schemas under a single #woodside-jsonld element.
 */
export function SeoSchema(props: SeoSchemaProps) {
  useEffect(() => {
    const schema = buildStructuredDataGraph(props);
    let script = document.getElementById('woodside-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'woodside-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, [props.pagePath, props.pageName, props.pageDescription, props.faqs]);

  return null;
}
