export type Visual = { src: string; alt: string; caption: string; source: string };
const visuals: Record<string, Visual> = {
  concrete: { src: 'https://images.unsplash.com/photo-1694521787162-5373b598945c?w=1600&q=82&auto=format&fit=crop', alt: 'Betonarme döşeme üzerinde kolon filizleri ve donatı hazırlığı', caption: 'Betonarme taşıyıcı sistem imalatında donatı ve betonarme eleman ilişkisi.', source: 'https://unsplash.com/photos/a-group-of-men-standing-on-top-of-a-construction-site-DWp5nUqTn6E' },
  housing: { src: 'https://images.unsplash.com/photo-1723369962563-5e873df9b93b?w=1600&q=82&auto=format&fit=crop', alt: 'Yapım aşamasındaki konut yapıları ve şantiye alanı', caption: 'Konut yapılarında mimari düzen ile taşıyıcı sistem tasarımının birlikte ele alınması.', source: 'https://unsplash.com/photos/an-aerial-view-of-a-construction-site-with-blue-shutters-yWBIdNvlY7Q' },
  crane: { src: 'https://images.unsplash.com/photo-1586472003620-73184ff05c4a?w=1600&q=82&auto=format&fit=crop', alt: 'Şantiye üzerinde yükselen kule vinçler', caption: 'Büyük açıklıklı ve endüstriyel yapılarda yapım organizasyonu ve taşıyıcı sistem.', source: 'https://unsplash.com/photos/8uOgRsRuI4k' },
  scaffold: { src: 'https://images.unsplash.com/photo-1777104247068-ad8c489cd9e9?w=1600&q=82&auto=format&fit=crop', alt: 'İnşaat iskelesi çevresinde yapım aşamasındaki bina cephesi', caption: 'Yapı üretiminde taşıyıcı sistem, cephe ve uygulama koordinasyonu.', source: 'https://unsplash.com/photos/building-under-construction-with-scaffolding-and-blue-sky-UK3vs6Z7PaE' },
};
export function getVisual(slug = '', category = ''): Visual {
  const key = (slug + ' ' + category).toLocaleLowerCase('tr');
  if (/bursa|ilçe|konut|villa|apartman|eğitim|sağlık|ticari/.test(key)) return visuals.housing;
  if (/fabrika|endüstri|çelik|depo|hangar|makine|atölye|vinç/.test(key)) return visuals.crane;
  if (/güçlendirme|performans|mevcut|deprem|hasar|analiz/.test(key)) return visuals.scaffold;
  return visuals.concrete;
}
export function ContentImage({ visual, priority = false }: { visual: Visual; priority?: boolean }) {
  return <figure className="content-visual">
    <img src={visual.src} alt={visual.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
    <figcaption>{visual.caption} <a href={visual.source} target="_blank" rel="noopener noreferrer">Görsel kaynağı</a></figcaption>
  </figure>;
}
