import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Bursa Betonarme Statik Proje | BETON AKS',
    template: '%s | BETON AKS',
  },
  description: 'Bursa merkezli betonarme statik proje, taşıyıcı sistem tasarımı, performans analizi ve güçlendirme mühendisliği.',
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE.name,
    title: 'Bursa Betonarme Statik Proje | BETON AKS',
    description: 'Betonarme yapı mühendisliği, statik proje ve taşıyıcı sistem tasarımı.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="BETON AKS ana sayfa">
            BETON <span>AKS</span>
          </Link>
          <nav aria-label="Ana menü">
            <Link href="/hizmetler">Hizmetler</Link>
            <Link href="/rehber">Teknik Rehberler</Link>
            <Link href="/bursa">Bursa ve İlçeler</Link>
            <Link href="/hakkimizda">Hakkımızda</Link>
            <Link href="/iletisim">İletişim</Link>
          </nav>
          <a className="header-phone" href="tel:+905365930955">0536 593 09 55</a>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p className="footer-brand">BETON AKS · Betonarme Yapı Mühendisliği</p>
          <p>MKA Statik Proje Ofisi · İnşaat Mühendisi Mert Kaan Arı · Bursa / Nilüfer</p>
          <p><a href="tel:+905365930955">0536 593 09 55</a> · <Link href="/hizmetler">Mühendislik hizmetleri</Link> · <Link href="/rehber">Teknik rehberler</Link></p>
          <p>Teknik içerikler bilgilendirme amaçlıdır; proje özelindeki mühendislik hesabının ve yürürlükteki mevzuatın yerini almaz.</p>
        </footer>
      </body>
    </html>
  );
}
