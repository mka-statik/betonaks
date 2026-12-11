import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'BETON AKS | MKA STATİK PROJE OFİSİ', template: '%s | BETON AKS' },
  description: 'Bursa Betonarme Statik Projelendirme. MKA Statik Proje Ofisi; betonarme taşıyıcı sistem tasarımı, performans analizi ve güçlendirme mühendisliği.',
  applicationName: SITE.name,
  openGraph: { type: 'website', locale: 'tr_TR', siteName: 'BETON AKS | MKA STATİK PROJE OFİSİ', title: 'BETON AKS | MKA STATİK PROJE OFİSİ', description: 'Bursa Betonarme Statik Projelendirme.' },
  verification: { google: 'RWE1cKECW7JGwPZLDvdmXThsrQN4OLZ7027y6J_juew' },
  robots: { index: true, follow: true },
};

const categories = [
  { label: 'Statik Proje ve Taşıyıcı Sistem Tasarımı', href: '/hizmetler#statik-proje' },
  { label: 'Mevcut Yapı Analizi ve Güçlendirme', href: '/hizmetler#mevcut-yapi' },
  { label: 'Endüstriyel Yapılar ve Özel Yapısal Çözümler', href: '/hizmetler#endustriyel' },
  { label: 'Akustik Raporlama ve Teknik Dokümantasyon', href: '/hizmetler#akustik' },
];

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="tr"><body>
    <header className="site-header">
      <Link className="brand-lockup" href="/" aria-label="BETON AKS ana sayfa">
        <img className="brand-logo" src="https://celikaks.vercel.app/assets/mka-statik-logo.jpg" alt="MKA Statik Proje Ofisi logosu" />
        <span className="brand-copy"><strong>BETON AKS <i>|</i> MKA STATİK PROJE OFİSİ</strong><small>Bursa Betonarme Statik Projelendirme</small></span>
      </Link>
      <nav aria-label="Ana menü">
        <Link href="/hizmetler">Hizmetler</Link>
        <details className="nav-dropdown"><summary>Hizmet Kategorileri</summary><div className="nav-dropdown-panel">{categories.map(c => <Link key={c.href} href={c.href}>{c.label}</Link>)}</div></details>
        <Link href="/rehber">Teknik Rehberler</Link><Link href="/bursa">Bursa ve İlçeler</Link><Link href="/hakkimizda">Hakkımızda</Link><Link href="/iletisim">İletişim</Link>
      </nav>
      <a className="header-phone" href="tel:+905365930955">0536 593 09 55</a>
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-identity">
          <img src="https://celikaks.vercel.app/assets/mka-statik-logo.jpg" alt="MKA Statik Proje Ofisi logosu" />
          <div><strong>Bursa Betonarme Statik Proje Hizmeti</strong><span>MKA Statik Ofis</span><span>Mert Kaan ARI</span><span>İnşaat Mühendisi</span></div>
        </div>
        <div className="footer-column"><h2>Site</h2><Link href="/hizmetler">Mühendislik Hizmetleri</Link><Link href="/rehber">Teknik Rehberler</Link><Link href="/bursa">Bursa ve İlçeler</Link><Link href="/hakkimizda">Hakkımızda</Link></div>
        <div className="footer-column"><h2>İletişim</h2><a href="tel:+905365930955">0536 593 09 55</a><a href="https://wa.me/905365930955" target="_blank" rel="noopener noreferrer">WhatsApp</a><span>Karaman Mah. Koray Sk. No: 1,<br/>Nilüfer / Bursa</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} MKA Statik Proje Ofisi</span><span>Teknik içerikler bilgilendirme amaçlıdır; proje özelindeki mühendislik hesabının ve yürürlükteki mevzuatın yerini almaz.</span></div>
    </footer>
  </body></html>;
}
