import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { ContentImage, getVisual, getSecondaryVisual } from '@/lib/visuals';

export const metadata: Metadata = buildMetadata({
  title: 'İletişim – Bursa Betonarme Statik Proje',
  description: 'MKA Statik Proje Ofisi ile betonarme statik proje, taşıyıcı sistem tasarımı, performans analizi ve güçlendirme hizmetleri için iletişime geçin.',
  path: '/iletisim',
});

export default function ContactPage() {
  return <section className="guide-index contact-page">
    <p className="eyebrow">MKA STATİK PROJE OFİSİ · BURSA</p>
    <h1>Projeniz için mühendislik görüşmesi</h1>
    <p className="lead">Yeni yapı, endüstriyel tesis veya mevcut betonarme bina için teknik değerlendirme ve proje kapsamını görüşmek üzere doğrudan iletişime geçebilirsiniz.</p>
    <ContentImage visual={getVisual('iletisim','konut')} priority />
    <div className="contact-modern-grid">
      <div className="contact-primary-card"><span className="contact-kicker">DOĞRUDAN İLETİŞİM</span><h2>Projenizi birlikte değerlendirelim.</h2><p>İlk görüşmede yapı türü, konum, proje aşaması ve mevcut teknik belgeler üzerinden ihtiyaç duyulan çalışma kapsamını netleştirebiliriz.</p><a className="contact-phone" href="tel:+905365930955">0536 593 09 55</a><div className="contact-action-row"><a className="primary-link" href="https://wa.me/905365930955" target="_blank" rel="noopener noreferrer">WhatsApp ile yazın</a><a className="secondary-link" href="tel:+905365930955">Telefonla arayın</a></div></div>
      <div className="contact-detail-stack">
        <section className="contact-detail-card"><span className="contact-kicker">OFİS ADRESİ</span><h3>Karaman Mah. Koray Sk. No: 1</h3><p>Nilüfer / Bursa</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Karaman+Mahallesi+Koray+Sokak+No+1+Nil%C3%BCfer+Bursa" target="_blank" rel="noopener noreferrer">Haritada görüntüle →</a></section>
        <section className="contact-detail-card"><span className="contact-kicker">ÇALIŞMA ALANI</span><h3>Bursa ve çevresi</h3><p>Betonarme statik proje, mevcut yapı analizi, güçlendirme ve endüstriyel yapı mühendisliği.</p></section>
      </div>
    </div>
    <ContentImage visual={getSecondaryVisual('iletisim','akustik')} />
    <section className="contact-documents"><h2>İlk değerlendirme için paylaşılabilecek belgeler</h2><div className="document-grid"><div><strong>Yeni yapı</strong><p>Güncel mimari proje ve geoteknik etüt raporu.</p></div><div><strong>Mevcut yapı</strong><p>Varsa eski statik proje, rölöve ve hasar fotoğrafları.</p></div><div><strong>Endüstriyel tesis</strong><p>Makine listesi, ekipman yükleri ve yerleşim planı.</p></div><div><strong>Revizyon / güçlendirme</strong><p>Planlanan değişikliklerin özeti ve mevcut teknik dokümanlar.</p></div></div></section>
    <div className="contact-links"><Link href="/hizmetler">Mühendislik hizmetleri</Link><Link href="/rehber">Teknik rehberler</Link><Link href="/bursa">Bursa ilçe rehberleri</Link></div>
  </section>;
}
