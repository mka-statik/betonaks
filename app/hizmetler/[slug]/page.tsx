import { notFound } from 'next/navigation';
import { SITE } from '@/lib/site';
import { services, getService } from '@/lib/services';
import { getArticle } from '@/lib/articles-all';
import { buildMetadata, breadcrumbJsonLd } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.description,
    path: `/hizmetler/${service.slug}`,
    type: 'website',
  });
}

export default async function ServicePage({ params }: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService)
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedGuides = (service.relatedGuides ?? []).map(getArticle)
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    serviceType: 'Betonarme statik proje ve yapı mühendisliği',
    provider: {
      '@type': 'ProfessionalService',
      name: SITE.legalName,
      telephone: '+90 536 593 09 55',
      areaServed: { '@type': 'City', name: 'Bursa' },
    },
    url: new URL(`/hizmetler/${service.slug}`, SITE.url).toString(),
    inLanguage: 'tr-TR',
  };

  const crumbs = breadcrumbJsonLd([
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Hizmetler', path: '/hizmetler' },
    { name: service.title, path: `/hizmetler/${service.slug}` },
  ]);

  return (
    <article className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <p className="eyebrow">MKA STATİK · BETONARME MÜHENDİSLİĞİ</p>
      <h1>{service.title}</h1>
      <p className="lead">{service.intro}</p>
      <p className="notice">
        Hizmet kapsamı, proje belgeleri ve teknik girdiler incelendikten sonra
        yapı özelinde belirlenir. Tasarım kararları yürürlükteki mevzuat ve
        yetkin mühendislik değerlendirmesi esas alınarak oluşturulur.
      </p>
      {service.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      <section>
        <h2>Proje hakkında görüşme</h2>
        <p>
          Yapı türünü, çalışma kapsamını ve mevcut teknik belgeleri paylaşarak
          mühendislik hizmetinin kapsamı hakkında ön değerlendirme talep edebilirsiniz.
        </p>
        <p><a href="tel:+905365930955">0536 593 09 55</a></p>
        <p><a href="https://wa.me/905365930955" target="_blank" rel="noopener noreferrer">WhatsApp üzerinden iletişim</a></p>
      </section>
      {relatedGuides.length > 0 && (
        <aside className="related">
          <h2>İlgili teknik rehberler</h2>
          <ul>
            {relatedGuides.map((item) => (
              <li key={item.slug}><a href={`/rehber/${item.slug}`}>{item.title}</a></li>
            ))}
          </ul>
        </aside>
      )}
      {related.length > 0 && (
        <aside className="related">
          <h2>İlgili mühendislik hizmetleri</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}><a href={`/hizmetler/${item.slug}`}>{item.title}</a></li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
