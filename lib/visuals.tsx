export type Visual = { src: string; alt: string; caption: string; source: string };
const visuals: Record<string, Visual> = {
  concrete: { src: 'https://images.unsplash.com/photo-1694521787162-5373b598945c?w=1600&q=82&auto=format&fit=crop', alt: 'Betonarme döşeme üzerinde kolon filizleri ve donatı hazırlığı', caption: 'Betonarme taşıyıcı sistem imalatında donatı ve betonarme eleman ilişkisi.', source: 'https://unsplash.com/photos/a-group-of-men-standing-on-top-of-a-construction-site-DWp5nUqTn6E' },
  housing: { src: 'https://images.pexels.com/photos/7108783/pexels-photo-7108783.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Yapım aşamasındaki çok katlı betonarme bina taşıyıcı sistemi', caption: 'Çok katlı betonarme yapılarda kolon, kiriş ve döşeme taşıyıcı sisteminin şantiye görünümü.', source: 'https://www.pexels.com/photo/urban-multistory-building-at-construction-site-7108783/' },
  crane: { src: 'https://images.unsplash.com/photo-1586472003620-73184ff05c4a?w=1600&q=82&auto=format&fit=crop', alt: 'Şantiye üzerinde yükselen kule vinçler', caption: 'Büyük açıklıklı ve endüstriyel yapılarda yapım organizasyonu ve taşıyıcı sistem.', source: 'https://unsplash.com/photos/8uOgRsRuI4k' },
  scaffold: { src: 'https://images.unsplash.com/photo-1777104247068-ad8c489cd9e9?w=1600&q=82&auto=format&fit=crop', alt: 'İnşaat iskelesi çevresinde yapım aşamasındaki bina cephesi', caption: 'Yapı üretiminde taşıyıcı sistem, cephe ve uygulama koordinasyonu.', source: 'https://unsplash.com/photos/building-under-construction-with-scaffolding-and-blue-sky-UK3vs6Z7PaE' },
  steel: { src: 'https://images.pexels.com/photos/14213937/pexels-photo-14213937.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Fabrika yapısında çelik taşıyıcı konstrüksiyon', caption: 'Endüstriyel yapılarda çelik taşıyıcı sistem ve çatı konstrüksiyonu.', source: 'https://www.pexels.com/photo/steel-construction-at-factory-14213937/' },
  steelHall: { src: 'https://images.pexels.com/photos/12951624/pexels-photo-12951624.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Endüstriyel yapı içerisinde çelik kiriş ve kolon birleşimleri', caption: 'Çelik yapılarda kolon-kiriş düzeni ve taşıyıcı elemanların mekânsal ilişkisi.', source: 'https://www.pexels.com/photo/steel-beams-connecting-the-pillars-of-the-factory-hall-12951624/' },
  foundation: { src: 'https://images.pexels.com/photos/37733181/pexels-photo-37733181.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Yapım aşamasındaki betonarme temel ve donatı hazırlığı', caption: 'Temel sistemlerinde donatı yerleşimi ve betonarme imalat öncesi hazırlık.', source: 'https://www.pexels.com/photo/construction-worker-on-reinforced-concrete-foundation-37733181/' },
  interior: { src: 'https://images.pexels.com/photos/16158150/pexels-photo-16158150.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Modern bir yapının iç mekânı ve mimari yüzeyleri', caption: 'Yapı kullanımında mimari mekân, iç yüzeyler ve akustik konfor ilişkisi.', source: 'https://www.pexels.com/photo/modern-interior-with-white-walls-and-ceiling-16158150/' },
  apartment: { src: 'https://images.pexels.com/photos/11583700/pexels-photo-11583700.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Balkon ve ortak mekânları görülen modern apartman yapısı', caption: 'Konut yapılarında mimari kurgu ile taşıyıcı sistem kararlarının birlikte ele alınması.', source: 'https://www.pexels.com/photo/apartment-building-with-balconies-11583700/' },
};
export function getVisual(slug = '', category = ''): Visual {
  const key = (slug + ' ' + category).toLocaleLowerCase('tr');
  if (/akustik|gürültü|ses yalıt|iç mekân/.test(key)) return visuals.interior;
  if (/fabrika|endüstri|çelik|depo|hangar|makine|atölye|vinç/.test(key)) return visuals.steel;
  if (/temel|iksa|zemin|radye/.test(key)) return visuals.foundation;
  if (/bursa|ilçe|konut|villa|apartman|eğitim|sağlık|ticari/.test(key)) return visuals.apartment;
  if (/güçlendirme|performans|mevcut|deprem|hasar|analiz/.test(key)) return visuals.scaffold;
  return visuals.concrete;
}
export function getSecondaryVisual(slug = '', category = ''): Visual {
  const key = (slug + ' ' + category).toLocaleLowerCase('tr');
  if (/iletisim/.test(slug)) return visuals.interior;
  if (/akustik|gürültü|ses yalıt/.test(key)) return visuals.apartment;
  if (/teknik rehber/.test(key)) return visuals.scaffold;
  if (/fabrika|endüstri|çelik|depo|hangar|makine|atölye/.test(key)) return visuals.steelHall;
  if (/temel|iksa|zemin/.test(key)) return visuals.concrete;
  if (/bursa|ilçe|konut|villa|apartman|ticari/.test(key)) return visuals.concrete;
  if (/güçlendirme|performans|mevcut|deprem|hasar|analiz/.test(key)) return visuals.foundation;
  return visuals.scaffold;
}
export function ContentImage({ visual, priority = false }: { visual: Visual; priority?: boolean }) {
  return <figure className="content-visual">
    <img src={visual.src} alt={visual.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
    <figcaption>{visual.caption} <a href={visual.source} target="_blank" rel="noopener noreferrer">Görsel kaynağı</a></figcaption>
  </figure>;
}
