import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'İletişim – Bursa Betonarme Statik Proje',
  description: 'MKA Statik Proje Ofisi ile betonarme statik proje, taşıyıcı sistem tasarımı, performans analizi ve güçlendirme hizmetleri için iletişime geçin.',
  path: '/iletisim',
});

export default function ContactPage() {
  return (
    <section className="guide-index contact-page">
      <p className="eyebrow">MKA STATİK PROJE OFİSİ · BURSA</p>
      <h1>Betonarme statik proje için iletişim</h1>
      <p className="lead">
        Yeni yapı, endüstriyel tesis veya mevcut betonarme bina için teknik
        değerlendirme ve proje kapsamı hakkında iletişime geçebilirsiniz.
      </p>
      <div className="contact-layout">
        <div className="contact-card">
          <p className="guide-card-category">TELEFON</p>
          <h2><a href="tel:+905365930955">0536 593 09 55</a></h2>
          <p>Proje kapsamı ve gerekli teknik belgeler hakkında görüşme.</p>
          <a className="primary-link" href="https://wa.me/905365930955" target="_blank" rel="noopener noreferrer">WhatsApp üzerinden yazın</a>
        </div>
        <div className="contact-card">
          <p className="guide-card-category">OFİS KONUMU</p>
          <h2>Bursa / Nilüfer</h2>
          <p>Karaman Mah. Koray Sk. No: 1, Nilüfer / Bursa</p>
          <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Karaman+Mahallesi+Koray+Sokak+No+1+Nil%C3%BCfer+Bursa" target="_blank" rel="noopener noreferrer">Haritada görüntüle <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <section className="contact-documents">
        <h2>İlk değerlendirme için paylaşılabilecek belgeler</h2>
        <ul>
          <li>Yeni yapı için güncel mimari proje ve geoteknik etüt raporu</li>
          <li>Mevcut yapı için varsa eski statik proje, rölöve ve hasar fotoğrafları</li>
          <li>Endüstriyel yapılarda makine listesi, ekipman yükleri ve yerleşim planı</li>
          <li>Revizyon veya güçlendirme taleplerinde planlanan değişikliklerin özeti</li>
        </ul>
        <p>Belgeler incelendikten sonra gerekli teknik girdiler ve çalışma kapsamı netleştirilir.</p>
      </section>
      <div className="contact-links">
        <Link href="/hizmetler">Mühendislik hizmetleri</Link>
        <Link href="/rehber">Teknik rehberler</Link>
        <Link href="/bursa">Bursa ilçe rehberleri</Link>
      </div>
    </section>
  );
}
