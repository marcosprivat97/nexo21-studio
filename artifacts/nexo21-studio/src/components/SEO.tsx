import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noindex?: boolean;
  nofollow?: boolean;
}

const SITE_NAME = 'Nexo 21 Studio';
const SITE_URL = 'https://nexo21studio.site';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
const TWITTER_HANDLE = '@nexo21studio';

export default function SEO({
  title,
  description,
  url,
  image = DEFAULT_IMAGE,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
  noindex = false,
  nofollow = false,
}: SEOProps) {
  const fullUrl = url.startsWith('http') ? url : `${SITE_URL}${url}`;
  const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': type === 'article' ? 'Article' : 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    headline: title,
    description,
    image: fullImage,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    author: authors?.map(name => ({
      '@type': 'Person',
      name,
    })) || [
      {
        '@type': 'Person',
        name: 'Marcos Fernandes',
        url: 'https://wa.me/5521999737492',
      },
    ],
    datePublished: publishedTime,
    dateModified: modifiedTime,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': fullUrl,
    },
    ...(type === 'article' && {
      articleSection: section,
      keywords: tags?.join(', '),
    }),
  };

  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Nexo 21 Studio',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      'https://wa.me/5521999737492',
      'https://www.instagram.com/nexo21studio',
      'https://www.linkedin.com/company/nexo21studio',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+55-21-99973-7492',
      contactType: 'customer service',
      availableLanguage: ['Portuguese'],
      areaServed: 'BR',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rio de Janeiro',
      addressCountry: 'BR',
    },
  };

  const localBusinessData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Nexo 21 Studio',
    image: fullImage,
    url: SITE_URL,
    telephone: '+55-21-99973-7492',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rio de Janeiro',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -22.9068,
      longitude: -43.1729,
    },
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    serviceArea: {
      '@type': 'Country',
      name: 'Brasil',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de Desenvolvimento',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desenvolvimento de Sites Profissionais',
            description: 'Criação de sites institucionais, corporativos e landing pages de alta conversão.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Landing Pages de Alta Conversão',
            description: 'Páginas de vendas otimizadas para Google Ads, Meta Ads e tráfego orgânico.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Aplicativos Android (Kotlin/Flutter)',
            description: 'Desenvolvimento de apps nativos e multiplataforma para Android.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Automações Empresariais (n8n, Make, Zapier)',
            description: 'Integração de sistemas, automação de fluxos de trabalho e chatbots.',
          },
        },
      ],
    },
  };

  return (
    <Helmet>
      <html lang="pt-BR" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
      <meta name="theme-color" content="#0a0f1e" />
      <meta name="robots" content={`${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`} />
      <link rel="canonical" href={fullUrl} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

      {type === 'website' && (
        <>
          <meta property="og:type" content="website" />
          <meta property="og:url" content={fullUrl} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={fullImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:site_name" content={SITE_NAME} />
          <meta property="og:locale" content="pt_BR" />
        </>
      )}

      {type === 'article' && (
        <>
          <meta property="og:type" content="article" />
          <meta property="og:url" content={fullUrl} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={fullImage} />
          <meta property="og:site_name" content={SITE_NAME} />
          <meta property="og:locale" content="pt_BR" />
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          {authors?.map(author => <meta key={author} property="article:author" content={author} />)}
          {section && <meta property="article:section" content={section} />}
          {tags?.map(tag => <meta key={tag} property="article:tag" content={tag} />)}
        </>
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:creator" content={TWITTER_HANDLE} />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
      <meta name="twitter:image:alt" content={title} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <script type="application/ld+json">{JSON.stringify(organizationData)}</script>
      <script type="application/ld+json">{JSON.stringify(localBusinessData)}</script>
    </Helmet>
  );
}