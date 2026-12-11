import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { articles } from '@/lib/articles-all';
import { services } from '@/lib/services';
import { buildMetadata } from '@/lib/seo';
import { ContentImage, getVisual, getSecondaryVisual } from '@/lib/visuals';

export const metadata: Metadata = buildMetadata({
  title: 'Bursa Betonarme Statik Proje ve Taşıyıcı Sistem Tasarımı',
  description: 'Bursa ve Nilüfer merkezli betonarme statik proje, konut ve villa projeleri, fabrika ve endüstriyel yapılar, mevcut bina performans analizi ve güçlendirme.',
  path: '/',
});

const buildingGuides = articles.filter(a=>a.category==='Yapı Türüne Göre Statik Proje').slice(0,6);
const districtGuides = articles.filter(a=>a.category==='Bursa ve İlçelerinde Statik Proje');
const technicalGuides = articles.filter(a=>a.category!=='Yapı Türüne Göre Statik Proje' && a.category!=='Bursa ve İlçelerinde Statik Proje').slice(0,6);

export default function HomePage() {
  const organizationJsonLd = {'@context':'https://schema.org','@type':'ProfessionalService',name:'Bursa Betonarme Statik Proje Hizmeti',alternateName:'MKA Statik Proje Ofisi',founder:{'@type':'Person',name:SITE.engineer},telephone:'+90 536 593 09 55',url:SITE.url,areaServed:{'@type':'City',name:'Bursa'},address:{'@type':'PostalAddress',streetAddress:'Karaman Mah. Koray Sk. No: 1',addressLocality:'Nilüfer',addressRegion:'Bursa',addressCountry:'TR'},serviceType:['Betonarme statik proje','Taşıyıcı sistem tasarımı','Mevcut betonarme bina performans analizi','Betonarme güçlendirme projesi']};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationJsonLd)}}/>
    <section className="home-hero">
      <div className="home-hero-copy"><p className="eyebrow">BETON AKS | MKA STATİK PROJE OFİSİ</p><h1>Bursa Betonarme Statik Proje ve Taşıyıcı Sistem Tasarımı</h1><p className="home-lead">Konut, villa, ticari yapı ve endüstriyel tesisler için betonarme statik proje; mevcut yapılar için performans analizi ve güçlendirme mühendisliği.</p><p className="home-intro">Her yapının taşıyıcı sistemi; mimari ihtiyaçlar, kullanım yükleri, geoteknik veriler ve deprem tasarım koşulları birlikte değerlendirilerek tasarlanır. Proje kararlarını hesap, detaylandırma ve uygulama koordinasyonuyla bir bütün olarak ele alıyoruz.</p><div className="home-actions"><Link className="primary-link" href="/hizmetler">Mühendislik hizmetlerini incele</Link><Link className="secondary-link" href="/iletisim">Proje için iletişime geç</Link></div><p className="home-location">Karaman Mah. Koray Sk. No: 1, Nilüfer / Bursa</p></div>
      <div className="home-hero-photo"><ContentImage visual={getVisual('ana-sayfa','betonarme yapı')} priority /></div>
    </section>
    <section className="home-section"><div className="section-heading"><div><p className="eyebrow">MÜHENDİSLİK HİZMETLERİ</p><h2>Betonarme yapı projelerinde uçtan uca mühendislik</h2></div><Link href="/hizmetler">Tüm hizmetler →</Link></div><div className="home-card-grid">{services.slice(0,4).map((s,i)=><article className="home-card" key={s.slug}><p className="card-index">0{i+1}</p><h3><Link href={'/hizmetler/'+s.slug}>{s.title}</Link></h3><p>{s.description}</p><Link className="text-link" href={'/hizmetler/'+s.slug}>Hizmet kapsamı →</Link></article>)}</div></section>
    <section className="home-section home-section-muted"><div className="section-heading"><div><p className="eyebrow">YAPI TÜRÜNE GÖRE</p><h2>Farklı yapıların farklı statik proje ihtiyaçları</h2></div></div><div className="home-card-grid home-card-grid-three">{buildingGuides.map(a=><article className="home-card" key={a.slug}><h3><Link href={'/rehber/'+a.slug}>{a.title}</Link></h3><p>{a.description}</p><Link className="text-link" href={'/rehber/'+a.slug}>Teknik içeriği incele →</Link></article>)}</div></section>
    <section className="home-section"><div className="section-heading"><div><p className="eyebrow">BURSA VE İLÇELERİ</p><h2>Bursa genelinde proje ve mühendislik çalışmaları</h2><p className="section-description">İlçelerin yapı ve üretim profillerini dikkate alan yerel teknik içerikler.</p></div><Link href="/bursa">Bursa ilçe sayfaları →</Link></div><div className="district-chip-list">{districtGuides.slice(0,8).map(a=><Link key={a.slug} href={'/rehber/'+a.slug}>{a.title.replace(' Betonarme Statik Proje','')}</Link>)}</div></section>
    <section className="home-section home-section-dark"><div className="section-heading"><div><p className="eyebrow">TEKNİK BİLGİ KÜTÜPHANESİ</p><h2>Betonarme tasarım kararlarını teknik temelleriyle inceleyin</h2></div><Link href="/rehber">Tüm rehberler →</Link></div><div className="home-card-grid">{technicalGuides.map(a=><article className="home-card" key={a.slug}><p className="card-category">{a.category}</p><h3><Link href={'/rehber/'+a.slug}>{a.title}</Link></h3><p>{a.description}</p><Link className="text-link" href={'/rehber/'+a.slug}>Rehberi oku →</Link></article>)}</div></section>
    <section className="home-image-break"><ContentImage visual={getSecondaryVisual('ana sayfa','endüstriyel çelik yapı')} /></section>
    <section className="home-process"><p className="eyebrow">ÇALIŞMA YAKLAŞIMI</p><h2>Veriden uygulama paftasına kontrollü proje süreci</h2><div className="process-grid"><div><span>01</span><h3>Proje girdileri</h3><p>Mimari, geoteknik, kullanım ve ekipman verilerinin incelenmesi.</p></div><div><span>02</span><h3>Sistem tasarımı</h3><p>Taşıyıcı sistem seçimi, modelleme ve mühendislik kontrolleri.</p></div><div><span>03</span><h3>Hesap ve detay</h3><p>Eleman boyutlandırması, temel tasarımı ve donatı detayları.</p></div><div><span>04</span><h3>Koordinasyon</h3><p>Uygulama paftaları ve diğer proje disiplinleriyle uyum.</p></div></div></section>
    <section className="home-contact"><div><p className="eyebrow">MKA STATİK PROJE OFİSİ · BURSA</p><h2>Yapınız için doğru mühendislik kapsamını birlikte belirleyelim.</h2><p>Proje türünü ve mevcut teknik belgeleri paylaşarak ilk değerlendirme için iletişime geçebilirsiniz.</p></div><div className="home-contact-actions"><a className="primary-link" href="tel:+905365930955">0536 593 09 55</a><Link className="secondary-link" href="/iletisim">İletişim bilgileri</Link></div></section>
    <p className="home-footnote">{SITE.legalName} · {SITE.city}</p>
  </>;
}
