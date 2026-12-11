import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { articles } from '@/lib/articles-all';
import { services } from '@/lib/services';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Bursa Betonarme Statik Proje ve Taşıyıcı Sistem Tasarımı',
  description: 'Bursa ve Nilüfer merkezli betonarme statik proje, konut ve villa projeleri, fabrika ve endüstriyel yapılar, mevcut bina performans analizi ve güçlendirme.',
  path: '/',
});

const buildingGuides = articles.filter((article) => article.category === 'Yapı Türüne Göre Statik Proje').slice(0, 6);
const districtGuides = articles.filter((article) => article.category === 'Bursa ve İlçelerinde Statik Proje');
const technicalGuides = articles.filter((article) => article.category !== 'Yapı Türüne Göre Statik Proje' && article.category !== 'Bursa ve İlçelerinde Statik Proje').slice(0, 6);

export default function HomePage() {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.legalName,
    alternateName: SITE.name,
    founder: { '@type': 'Person', name: SITE.engineer },
    telephone: '+90 536 593 09 55',
    url: SITE.url,
    areaServed: { '@type': 'City', name: 'Bursa' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Karaman Mah. Koray Sk. No: 1',
      addressLocality: 'Nilüfer',
      addressRegion: 'Bursa',
      addressCountry: 'TR',
    },
    serviceType: [
      'Betonarme statik proje',
      'Taşıyıcı sistem tasarımı',
      'Mevcut betonarme bina performans analizi',
      'Betonarme güçlendirme projesi',
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">BETON AKS · MKA STATİK PROJE OFİSİ</p>
          <h1>Bursa Betonarme Statik Proje ve Taşıyıcı Sistem Tasarımı</h1>
          <p className="home-lead">
            Konut, villa, ticari yapı ve endüstriyel tesisler için betonarme statik
            proje; mevcut yapılar için performans analizi ve güçlendirme mühendisliği.
          </p>
          <p className="home-intro">
            Her yapının taşıyıcı sistemi; mimari ihtiyaçlar, kullanım yükleri,
            geoteknik veriler ve deprem tasarım koşulları birlikte değerlendirilerek
            tasarlanır. Proje kararlarını hesap, detaylandırma ve uygulama
            koordinasyonuyla bir bütün olarak ele alıyoruz.
          </p>
          <div className="home-actions">
            <Link className="primary-link" href="/hizmetler">Mühendislik hizmetlerini incele</Link>
            <Link className="secondary-link" href="/iletisim">Proje için iletişime geç</Link>
          </div>
          <p className="home-location">Bursa merkezli · Nilüfer / Bursa</p>
        </div>
        <div className="home-hero-graphic" role="img" aria-label="Betonarme kolon, kiriş, döşeme ve temel sistemini gösteren şematik yapı çizimi">
          <svg viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#dce3df" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="560" height="440" fill="url(#grid)"/>
            <g fill="none" stroke="#17232d" strokeWidth="7" strokeLinejoin="round">
              <path d="M100 344V102H450V344"/>
              <path d="M100 182H450M100 262H450"/>
              <path d="M215 102V344M335 102V344"/>
              <path d="M75 344H475"/>
            </g>
            <g fill="#c65a35" stroke="#17232d" strokeWidth="2">
              <rect x="86" y="94" width="28" height="16"/>
              <rect x="201" y="94" width="28" height="16"/>
              <rect x="321" y="94" width="28" height="16"/>
              <rect x="436" y="94" width="28" height="16"/>
              <rect x="86" y="174" width="28" height="16"/>
              <rect x="201" y="174" width="28" height="16"/>
              <rect x="321" y="174" width="28" height="16"/>
              <rect x="436" y="174" width="28" height="16"/>
              <rect x="86" y="254" width="28" height="16"/>
              <rect x="201" y="254" width="28" height="16"/>
              <rect x="321" y="254" width="28" height="16"/>
              <rect x="436" y="254" width="28" height="16"/>
            </g>
            <g fill="#e8eeeb" stroke="#17232d" strokeWidth="3">
              <path d="M75 344H475L455 378H95Z"/>
              <path d="M95 378H455V395H95Z"/>
            </g>
            <g stroke="#c65a35" strokeWidth="3" fill="none">
              <path d="M100 70H450M100 70L112 62M100 70L112 78M450 70L438 62M450 70L438 78"/>
              <path d="M490 102V344M490 102L482 114M490 102L498 114M490 344L482 332M490 344L498 332"/>
            </g>
            <g fill="#17232d" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">
              <text x="275" y="55" textAnchor="middle">TAŞIYICI SİSTEM</text>
              <text x="505" y="225" transform="rotate(90 505 225)" textAnchor="middle">KAT DÜZENİ</text>
              <text x="275" y="420" textAnchor="middle">TEMEL · ZEMİN AKTARIMI</text>
            </g>
          </svg>
          <p>Kolon · Kiriş · Perde · Döşeme · Temel</p>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MÜHENDİSLİK HİZMETLERİ</p>
            <h2>Betonarme yapı projelerinde uçtan uca mühendislik</h2>
          </div>
          <Link href="/hizmetler">Tüm hizmetler <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-card-grid">
          {services.slice(0, 4).map((service) => (
            <article className="home-card" key={service.slug}>
              <p className="card-index">0{services.indexOf(service) + 1}</p>
              <h3><Link href={`/hizmetler/${service.slug}`}>{service.title}</Link></h3>
              <p>{service.description}</p>
              <Link className="text-link" href={`/hizmetler/${service.slug}`}>Hizmet kapsamı <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-section-muted">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YAPI TÜRÜNE GÖRE</p>
            <h2>Farklı yapıların farklı statik proje ihtiyaçları</h2>
          </div>
        </div>
        <div className="home-card-grid home-card-grid-three">
          {buildingGuides.map((article) => (
            <article className="home-card" key={article.slug}>
              <h3><Link href={`/rehber/${article.slug}`}>{article.title}</Link></h3>
              <p>{article.description}</p>
              <Link className="text-link" href={`/rehber/${article.slug}`}>Teknik içeriği incele <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BURSA VE İLÇELERİ</p>
            <h2>Bursa genelinde proje ve mühendislik çalışmaları</h2>
            <p className="section-description">İlçelerin yapı ve üretim profillerini dikkate alan yerel teknik içerikler.</p>
          </div>
          <Link href="/bursa">Bursa ilçe sayfaları <span aria-hidden="true">→</span></Link>
        </div>
        <div className="district-chip-list">
          {districtGuides.slice(0, 8).map((article) => (
            <Link key={article.slug} href={`/rehber/${article.slug}`}>{article.title.replace(' Betonarme Statik Proje', '')}</Link>
          ))}
        </div>
      </section>

      <section className="home-section home-section-dark">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TEKNİK BİLGİ KÜTÜPHANESİ</p>
            <h2>Betonarme tasarım kararlarını teknik temelleriyle inceleyin</h2>
          </div>
          <Link href="/rehber">Tüm rehberler <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-card-grid">
          {technicalGuides.map((article) => (
            <article className="home-card" key={article.slug}>
              <p className="card-category">{article.category}</p>
              <h3><Link href={`/rehber/${article.slug}`}>{article.title}</Link></h3>
              <p>{article.description}</p>
              <Link className="text-link" href={`/rehber/${article.slug}`}>Rehberi oku <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-process">
        <p className="eyebrow">ÇALIŞMA YAKLAŞIMI</p>
        <h2>Veriden uygulama paftasına kontrollü proje süreci</h2>
        <div className="process-grid">
          <div><span>01</span><h3>Proje girdileri</h3><p>Mimari, geoteknik, kullanım ve ekipman verilerinin incelenmesi.</p></div>
          <div><span>02</span><h3>Sistem tasarımı</h3><p>Taşıyıcı sistem seçimi, modelleme ve mühendislik kontrolleri.</p></div>
          <div><span>03</span><h3>Hesap ve detay</h3><p>Eleman boyutlandırması, temel tasarımı ve donatı detayları.</p></div>
          <div><span>04</span><h3>Koordinasyon</h3><p>Uygulama paftaları ve diğer proje disiplinleriyle uyum.</p></div>
        </div>
      </section>

      <section className="home-contact">
        <div>
          <p className="eyebrow">MKA STATİK PROJE OFİSİ · BURSA</p>
          <h2>Yapınız için doğru mühendislik kapsamını birlikte belirleyelim.</h2>
          <p>Proje türünü ve mevcut teknik belgeleri paylaşarak ilk değerlendirme için iletişime geçebilirsiniz.</p>
        </div>
        <div className="home-contact-actions">
          <a className="primary-link" href="tel:+905365930955">0536 593 09 55</a>
          <Link className="secondary-link" href="/iletisim">İletişim bilgileri</Link>
        </div>
      </section>
      <p className="home-footnote">{SITE.legalName} · {SITE.city}</p>
    </>
  );
}
