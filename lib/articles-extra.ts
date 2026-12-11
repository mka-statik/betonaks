import type { Article } from './articles';

export const extraArticles: Article[] = [
  {
    slug: 'betonarme-kolon-tasarimi',
    title: 'Betonarme Kolon Tasarımı: Eksenel Kuvvet, Eğilme ve Narinlik',
    description:
      'Betonarme kolonlarda eksenel kuvvet ile eğilmenin etkileşimi, iki eksenli eğilme, narinlik etkileri ve P-delta davranışı hakkında mühendislik rehberi.',
    category: 'Betonarme Eleman Tasarımı',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    intro:
      'Betonarme kolonlar, yapı düşey taşıyıcı sisteminin temel bileşenidir. Kolonlar yalnızca eksenel basınç kuvvetini taşımaz; rüzgâr ve deprem kaynaklı yatay etkiler ile döşeme ve kirişlerden gelen eğilme momentleri de kolon kesitlerinde belirleyicidir. Tasarımda narinlik, ikinci mertebe etkileri ve sünek detaylandırma, kolonun güvenli davranışını belirleyen temel kavramlardır.',
    sections: [
      {
        heading: 'Kolonun taşıyıcı sistemdeki görevi',
        paragraphs: [
          'Kolonlar, döşemelerden ve kirişlerden gelen düşey yükleri temele aktaran ana düşey elemanlardır. Aynı zamanda yatay yüklerin de karşılanmasında kritik rol oynar; rüzgâr ve deprem etkileri sonucu ortaya çıkan kesme kuvveti ve eğilme momentinin büyük bir kısmı kolonlar tarafından taşınır. Taşıyıcı sistemin bütünlüğü, kolonların doğru konumlandırılması ve yeterli rijitlikte tasarlanmasıyla sağlanır.',
          'Gerçek bir yapıda kolonlar tek başına çalışmaz; kirişler, perdeler ve döşeme sistemi ile birlikte davranır. Birleşim bölgelerindeki dayanım ve detaylandırma, bütün sistemin deprem performansını doğrudan etkiler. Bu nedenle kolon tasarımı yalnızca kesit hesabıyla sınırlı kalmamalı; sistem davranışı da gözetilmelidir.',
        ],
      },
      {
        heading: 'Eksenel kuvvet ve eğilme etkileşimi',
        paragraphs: [
          'Betonarme kolonlar çoğunlukla eksenel basıncın yanı sıra bir veya iki eksende eğilme momentine maruz kalır. Bu etkileşim, N-M etkileşim diyagramlarıyla değerlendirilir. Diyagram, kolon kesitinin farklı ekselans değerleri için taşıyabileceği maksimum eksenel yükü gösterir; saf basınç durumundan eğilme hakim duruma doğru giden bir azalma eğrisi oluşur.',
          'İki eksenli eğilme durumunda, kolon hem X hem de Y ekseninde moment taşır. Bu tür durumlar, eksenel yükün her iki eksendeki eğilme kapasitesiyle nasıl etkileşime girdiğini gösteren üç boyutlu etkileşim yüzeyi ile analiz edilir. Mühendis, tasarım yük kombinasyonlarının bu yüzeyin içinde kalmasını sağlamalıdır.',
        ],
      },
      {
        heading: 'Narinlik ve ikinci mertebe etkileri',
        paragraphs: [
          'Narin kolonlarda, düşey yükün yatay yer değiştirmelerle çarpımından kaynaklanan ek momentler ihmal edilemeyecek büyüklüktedir. Buna ikinci mertebe etkiler veya P-delta etkisi denir. Narinlik oranı, kolonun efektif boyunun en küçük kesit boyuna oranıdır ve yönetmelikler bu oranın sınır değerleri belirler.',
          'İkinci mertebe etkilerinin dikkate alınması, yapının global analizinde P-delta analizleri gerçekleştirilerek yapılır. Bu analizler, kolonlara etkiyen ek momentlerin eklenmesini gerektirir. Eğer yapı belirli bir narinlik sınırının altında kalıyorsa, ikinci mertebe etkileri ihmal edilebilir; ancak bu durum yönetmelik şartlarına göre doğrulanmalıdır.',
        ],
      },
      {
        heading: 'Kesme güvenliği ve sünek davranış',
        paragraphs: [
          'Betonarme kolonlarda kesme hasarı, eğilme hasarına göre daha ani ve tehlikelidir. Bu nedenle kesme tasarımı, eğilme tasarımından önce veya en az ondan bağımsız olarak ele alınır. Kesme donatısı (etriye) boyutu ve aralığı, kolona etki edecek tahmini kesme kuvvetine göre belirlenir.',
          'Sünek davranış, deprem bölgelerinde kolon tasarımının en önemli ilkelerinden biridir. Kolonlarda ezilme hasarı yerine eğilme kaynaklı sünek davranış teşvik edilmelidir. Bunun için etriye sıklaştırma bölgeleri, kesit boyutları ve donatı oranları uygun şekilde tasarlanmalıdır.',
        ],
      },
      {
        heading: 'Donatı düzeni ve uygulama',
        paragraphs: [
          'Kolonlarda boy donatısı, eksenel yük ve eğilme momentinin karşılanmasından sorumludur. Kenetlenme uzunlukları, bindirme bölgeleri ve donatı dağılımı, yapının bütünlüğü açısından büyük önem taşır. Donatı oranları, minimum ve maksimum sınırlar dahilinde olmalıdır.',
          'Etriye düzeni, kolonun sünekliğini ve kesme dayanımını belirler. Özellikle birleşim bölgelerinde, kiriş-kolon bağlantı noktalarında etriye sıklaştırma gerekir. Uygulama sırasında donatı konumları, pas payı ve beton dolum kalitesi, tasarım varsayımlarının sahada karşılık bulmasını sağlar.',
        ],
      },
    ],
    related: [
      'betonarme-yapi-elemanlari',
      'betonarme-deprem-tasarimi',
      'betonarme-donati-detaylari',
    ],
  },
  {
    slug: 'betonarme-kiris-tasarimi',
    title: 'Betonarme Kiriş Tasarımı: Eğilme, Kesme ve Birleşim Bölgeleri',
    description:
      'Betonarme kirişlerde eğilme, kesme, sehim ve çatlak kontrolü ile kolon-kiriş birleşim bölgelerinin deprem davranışı hakkında kapsamlı rehber.',
    category: 'Betonarme Eleman Tasarımı',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    intro:
      'Betonarme kirişler, döşemelerden gelen yükleri kolon ve perdelere aktaran yatay taşıyıcı elemanlardır. Eğilme ve kesme kiriş tasarımının temel iç kuvvetleridir. Ancak kiriş tasarımı yalnızca dayanım hesaplarından ibaret değildir; sehim, çatlak kontrolü, birleşim bölgelerinin detaylandırılması ve genel deprem davranışı da tasarım kapsamını oluşturur.',
    sections: [
      {
        heading: 'Kirişin yük aktarımındaki rolü',
        paragraphs: [
          'Kirişler, döşemelerden gelen düşey yükleri kolektif olarak toplayarak kolonlara veya perdelere aktarır. Döşeme sistemi tek doğrultuluysa kirişler tek doğrultuda çalışır; iki doğrultulu döşemelerde kirişler daha az yük taşır veya plak davranışı ortaya çıkar. Bu nedenle kiriş boyutlandırması, döşeme sistemine göre değişir.',
          'Kirişler, sadece düşey yükleri değil; yapı sisteminin rijitlik dağılımında da önemli rol oynar. Doğru kiriş boyutlandırması, kat ötelemelerini sınırlar ve burulma davranışını kontrol eder. Bu durum, özellikle düzensiz geometrili yapılarda kritik öneme sahiptir.',
        ],
      },
      {
        heading: 'Eğilme kapasitesi ve donatı düzeni',
        paragraphs: [
          'Betonarme kirişlerde eğilme kapasitesi, çekme donatısı ile presyon betonu arasındaki dengeye dayanır. Eğilme momenti, kiriş açıklıklarının ortasında alt tarafta, mesnetlerde üst tarafta maksimize olur. Bu nedenle hem alt hem üst donatı düzeni, moment dağılımına göre planlanmalıdır.',
          'Kirişlerde donatı düzeni, yalnızca maksimum moment bölgelerinde değil; moment sıfıra düştüğü noktalarda da devam ettirilmelidir. Bu, yapının gerçek davranışı ile analiz modelinin idealizasyonu arasındaki farkları giderir. Ayrıca minimum donatı oranları da ihmal edilmemelidir.',
        ],
      },
      {
        heading: 'Kesme kuvveti ve etriye tasarımı',
        paragraphs: [
          'Kirişlerde kesme kuvveti, mesnet yakınında en yüksek değerlere ulaşır. Kesme hasarı, eğilme hasarına göre daha ani gerçekleştiğinden, kirişlerde kesme dayanımı eğilme dayanımından önce karşılanmalıdır. Bu, "güçlü kiriş, zayıf kolon" prensibinin bir parçasıdır.',
          'Etriye tasarımı, kesme kuvvetinin karşılanmasında temel araçtır. Etriye çapı, kolon boyutu ve yük düzeyine göre belirlenir. Özellikle mesnet bölgelerinde etriye sıklaştırma, kirişin sünek davranışını ve kesme kapasitesini artırır.',
        ],
      },
      {
        heading: 'Sehim, çatlak ve kullanım koşulları',
        paragraphs: [
          'Kirişler, kullanım koşulları altında belirli sehim ve çatlak sınırlarına uymak zorundadır. Aşırı sehim, bölme duvarlarda, cephelerde ve estetik unsurlarda hasara yol açabilir. Çatlak genişlikleri, beton kaplamada korozyon riskini artırabilir.',
          'Sehim hesapları, uzun dönem yükler altında gerçekleşir. Kalıcı yükler ve kılavuz sehim faktörleri, anlık sehim hesaplarına eklenir. Çatlak kontrolü ise donatı gerilmeleri ve kesit boyutlarına bağlı olarak yapılır. Bu kontroller, yapının kullanım ömrü ve hizmet kalitesi açısından önemlidir.',
        ],
      },
      {
        heading: 'Kolon-kiriş birleşimleri ve deprem davranışı',
        paragraphs: [
          'Kiriş-kolon birleşim bölgeleri, yapının deprem performansında en kritik alanlardan biridir. Deprem sırasında kirişlerde plastik menceklerin oluşması hedeflenir; ancak bu menceklerin birleşim bölgesine yayılmaması gerekir. Bunun için birleşim bölgesinde yeterli etriye sıklaştırma ve donatı kenetlenmesi sağlanmalıdır.',
          'Kapasite tasarımı yaklaşımı, birleşim bölgelerinin kirişlerin gerçek taşıma kapasitesine göre tasarlanmasını gerektirir. Gerçek donatı akma dayanımı ve işçilik toleransları göz önünde bulundurularak birleşim kesiti yeterli kesme dayanımına sahip olmalıdır.',
        ],
      },
    ],
    related: [
      'betonarme-yapi-elemanlari',
      'betonarme-donati-detaylari',
      'betonarme-deprem-tasarimi',
    ],
  },
  {
    slug: 'betonarme-perde-tasarimi',
    title: 'Betonarme Perde Tasarımı: Yatay Yükler, Rijitlik ve Sınır Elemanları',
    description:
      'Betonarme perde duvarların yatay yük karşılaması, rijitlik dağılımı, eğilme ve kesme davranışı ile sınır bölgelerinin tasarımı hakkında teknik rehber.',
    category: 'Betonarme Eleman Tasarımı',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    intro:
      'Betonarme perde duvarlar, yüksek ve orta katlı yapılarda yatay yüklerin karşılanmasında ana taşıyıcı eleman olarak kullanılır. Perdelere, deprem ve rüzgâr yükleri sonucu oluşan büyük kesme kuvvetleri ve eğilme momentleri etkir. Perde tasarımı, yalnızca kesit hesabından ibaret olmayıp; perde yerleşimi, burulma davranışı, sınır bölgeleri ve temel bağlantısı da kapsamadır.',
    sections: [
      {
        heading: 'Perdelerin yapısal işlevi',
        paragraphs: [
          'Perde duvarlar, düşey ve yatay yükleri aynı anda taşıyabilen çok işlevli elemanlardır. Yatay yükler karşısında büyük rijitlik ve dayanım sağlayarak yapının ötelenmesini sınırlar. Düşey yükleri ise kolonlara göre daha geniş bir alan üzerinden temele aktarır.',
          'Perdelerin etkin kullanımı, yapının plan düzeni ve mimari gereksinimlerle uyumlu olmasına bağlıdır. Perde yerleşimi, simetrik ise burulma etkileri azalır; düzensiz yerleşim ise ek burulma momentlerine yol açar. Bu nedenle perde planlaması, ilk tasarım kararlarından biridir.',
        ],
      },
      {
        heading: 'Perde yerleşimi ve burulma',
        paragraphs: [
          'Perdelerin binada nasıl konumlandırıldığı, yapının genel davranışını büyük ölçüde belirler. Perde sistemi simetrik ise merkez rijitlik ile merkez kütle üst üste gelir ve burulma etkisi minimiz edilir. Perde yerleşimi düzensiz olduğunda, ek burulma momentleri ortaya çıkar ve bu durum yapının performansını olumsuz etkiler.',
          'Burulma etkilerinin azaltılması için perde yerleşimi plan aşamasında özenle yapılmalıdır. Mümkün olduğunca perdelere iki ana yönün her birinde eşit dağılım hedeflenmeli ve plan düzensizlikleri minimumda tutulmalıdır.',
        ],
      },
      {
        heading: 'Eğilme ve kesme davranışı',
        paragraphs: [
          'Perde duvarlar, yüksekliği boyunca değişen iç kuvvetlere maruz kalır. Temel seviyesinde eğilme momenti ve kesme kuvveti maksimuma ulaşır; yukarı doğru giderek azalır. Bu nedenle perde tasarımında kesit boyutları ve donatı düzeni boyunca değişebilir.',
          'Perdelerde kesme hasarı, eğilme hasarına göre daha ani olduğundan kesme tasarımı büyük önem taşır. Perde duvarlarda yatay ve dikey donatı birlikte kesme dayanımını karşılar. Donatı oranları ve düzeni, yönetmelik sınırları dahilinde seçilmelidir.',
        ],
      },
      {
        heading: 'Sınır bölgeleri ve bağ kirişleri',
        paragraphs: [
          'Perde duvarların alt bölgeleri, yüksek iç kuvvetler nedeniyle sınır bölgesi olarak adlandırılır. Bu bölgelerde beton ezilme hasarına karşı özel detaylandırma uygulanır. Sınır bölgesinde dikey ve yatay donatı sıklaştırılır; bazen ekstra etriye veya açıklı donatı düzeni kullanılır.',
          'Bağ kirişleri, perde duvarlar arasındaki döşeme boşluklarını kapatarak diyafram davranışını sürdürür. Bağ kirişleri, perde rijitliğini artırır ve yük aktarım sürekliliğini sağlar. Bu kirişlerin boyutlandırması ve detaylandırılması, bütün sistemin uyumlu çalışması açısından önemlidir.',
        ],
      },
      {
        heading: 'Temel bağlantısı ve modelleme',
        paragraphs: [
          'Perde duvarların temel bağlantısı, yapıdan gelen büyük eğilme momentlerini ve kesme kuvvetlerini zemine aktarmak için kritik öneme sahiptir. Radye temel veya sürekli şerit temel üzerinde perde ayakları veya bağlantı detayları tasarlanmalıdır.',
          'Analiz modellerinde perde duvarlar, kiriş ve kolon elemanlarından farklı şekilde modellenir. Çoğu analiz programında perde duvarlar kabuk elemanları veya özelleştirilmiş perde elemanları ile temsil edilir. Modelin doğruluğu, perde davranışının doğru tahmin edilmesi için temel öneme sahiptir.',
        ],
      },
    ],
    related: [
      'betonarme-tasiyici-sistemler',
      'betonarme-deprem-tasarimi',
      'betonarme-temel-sistemleri',
    ],
  },
  {
    slug: 'betonarme-analiz-modeli',
    title: 'Betonarme Yapılarda Analiz Modeli: Kabuller, Rijitlik ve Model Kontrolü',
    description:
      'Betonarme yapı analiz modellerinde geometri, mesnet, rijitlik, yük ve doğrulama kabullerinin nasıl yapılması gerektiğine dair kapsamlı rehber.',
    category: 'Analiz ve Modelleme',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    intro:
      'Betonarme yapıların analiz modelleri, gerçek yapının davranışını temsil eden basitleştirilmiş temsillerdir. Doğru analiz, doğru modelle başlar; modelin geometrik temsili, rijitlik kabulleri, yük tanımları ve mesnet koşulları, sonuçların güvenilirliğini belirleyen temel parametrelerdir. Model çıktılarının mühendislik kontrolü olmadan kullanımı, güvenli olmayan tasarım kararlarına yol açabilir.',
    sections: [
      {
        heading: 'Modelin amacı ve idealizasyon',
        paragraphs: [
          'Analiz modeli, gerçek yapının davranışını anlamak ve tahmin etmek için oluşturulan bir matematiksel temsildir. Modelin amacı, yapıya etkiyen yüklerin taşıyıcı sistemde nasıl dağıldığını ve bu dağılımın eleman boyutlandırmalarını nasıl etkilediğini göstermektir. Gerçek yapıdan farklı olarak, model belirli kabuller ve idealizasyonlar içerir.',
          'Model idealizasyonları, yapının karmaşıklığını anlaşılır seviyeye indirgemeyi hedefler. Kirişler çizgi elemanlar olarak, döşemeler kabuk veya plaka elemanlar olarak, temeller ise mesnet veya yay elemanlar olarak temsil edilebilir. Bu idealizasyonların gerçek yapıya yansıması, modelin doğruluğunu belirler.',
        ],
      },
      {
        heading: 'Yükler ve kütle tanımı',
        paragraphs: [
          'Analiz modelinde yük tanımları, yapının karşılaşacağı tüm düşey ve yatay etkileri kapsar. Düşey yükler arasında kendi ağırlığı, kullanım yükleri ve özel yükler bulunur. Yatay yükler arasında deprem ve rüzgâr yükleri yer alır. Her yük türü, yapısal davranışı farklı şekilde etkiler.',
          'Kütle tanımı, deprem analizinde özellikle önemlidir. Kütle dağılımı, yapının doğal periyotlarını ve mod şekillerini etkiler. Kütle tanımlarının eksik veya hatalı olması, deprem kuvvetlerinin yanlış hesaplanmasına yol açabilir. Bu nedenle kütle toplanması dikkatli şekilde yapılmalıdır.',
        ],
      },
      {
        heading: 'Rijitlik kabulleri ve çatlamış kesit',
        paragraphs: [
          'Analiz modelinde eleman rijitlikleri, beton ve donatı özelliklerine göre belirlenir. Ancak betonarme elemanlar yük altında çatladığı için, saf beton rijitlikleri gerçek davranışı yansıtmayabilir. Çatlamış kesit rijitlikleri, daha gerçekçi sonuçlar verir.',
          'Çatlamış kesit rijitliklerinde, betonun çekme rijitliği azaltılır veya sıfıra indirilir. Donatı etkisi ise eksenel rijitliğe eklenir. Bu kabuller, analizin gerçek davranışa yakınlığını artırır. Ancak aşırı azaltmalar da modelin gerçek dışı sonuçlar vermesine neden olabilir.',
        ],
      },
      {
        heading: 'Diyafram, mesnet ve temel kabulleri',
        paragraphs: [
          'Döşeme diyafram kabulleri, yatay yüklerin düşey taşıyıcı sisteme nasıl dağıtıldığını belirler. Tam rijit diyafram kabulu, döşemenin kendi düzlemi içinde rijit olduğunu varsayar. Esnek diyafram kabulu ise döşemenin esnek davranışını dikkate alır.',
          'Mesnet ve temel kabulleri, modelin alt sınır koşullarını tanımlar. Temellerin rijitliği, zemin özellikleri ve oturma davranışı mesnet modellemesini etkiler. Sabit mesnet kabulu, temel hareketinin olmadığı varsayımına dayanır; yay temsilleri ise zemin-esnek temel etkileşimini yakalamaya çalışır.',
        ],
      },
      {
        heading: 'Sonuçların mühendislik kontrolü',
        paragraphs: [
          'Analiz sonuçlarının mühendislik kontrolü, model güvenilirliğinin en önemli adımıdır. Model çıktılarının fiziksel mantığa uygunluğu, denge koşullarının sağlandığı, deformasyon davranışının makul olup olmadığı kontrol edilmelidir.',
          'Basit örneklerle veya analitik çözümlerle model doğrulaması yapılabilir. Modelin verdiği sonuçlar, beklenen davranışla karşılaştırılmalı; beklenmedik sonuçlar ortaya çıktığında model kabulleri gözden geçirilmelidir. Bu kontrol, analiz sonuçlarının güvenle kullanılabilmesi için şarttır.',
        ],
      },
    ],
    related: [
      'betonarme-statik-proje-sureci',
      'betonarme-deprem-tasarimi',
      'betonarme-yonetmelikler',
    ],
  },
  {
    slug: 'mevcut-betonarme-bina-performans-analizi',
    title:
      'Mevcut Betonarme Binalarda Deprem Performans Analizi: İnceleme ve Değerlendirme',
    description:
      'Mevcut betonarme binaların deprem performansının değerlendirilmesi; veri toplama, saha incelemesi, malzeme testi, modelleme ve raporlama süreçleri hakkında rehber.',
    category: 'Mevcut Yapıların İncelenmesi',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    intro:
      'Mevcut betonarme binaların deprem performansının analizi, yapının mevcut durumunun anlaşılması ve olası hasarlara karşı hazırlıklı olunması amacıyla gerçekleştirilir. Bu süreç; mevcut proje belgelerinin incelenmesi, saha incelemesi, malzeme testleri, analiz ve modelleme, performans değerlendirmesi ve raporlama adımlarını içerir. Her adım, bir önceki adımın çıktısına dayanarak ilerler ve sonuçların güvenilirliği bu sıralamaya bağlıdır.',
    sections: [
      {
        heading: 'Değerlendirmenin amacı ve kapsamı',
        paragraphs: [
          'Mevcut betonarme binaların deprem performansı analizi, yapının deprem sırasında nasıl davranacağını tahmin etmeyi ve olası hasar mekanizmalarını ortaya koymayı amaçlar. Bu analiz, yapı güvenliğini değerlendirmek, güçlendirme gereksinimlerini belirlemek ve karar vericilere mühendislik tabanlı bilgi sunmak için yapılır.',
          'Değerlendirme kapsamı, yapının kullanım amacına, kat yüksekliğine, yaşına ve önceki deprem deneyimlerine göre değişebilir. Tüm yapılar için aynı detay seviyesi gerekli değildir; yapının özen derecesi ve risk kategorisi, değerlendirme kapsamını belirler.',
        ],
      },
      {
        heading: 'Mevcut bilgi ve saha çalışmaları',
        paragraphs: [
          'Mevcut binaların değerlendirilmesinde, mevcut proje belgeleri ilk kaynak olarak kullanılır. Ancak birçok durumda proje belgeleri eksik, güncel değil veya sahadaki durumla uyuşmayabilir. Bu nedenle saha incelemesi, belgelerde bulunmayan veya güncel olmayan bilgileri tamamlamak için kritiktir.',
          'Saha incelemesi, görsel inceleme, ölçüm ve gerekli durumlarda sınırlı yıkımsal testleri içerir. Yapısal elemanlardaki çatlaklar, korozyon izleri, beton kalitesi ve donatı konumu saha çalışmalarıyla kayıt altına alınır. Bu bilgiler, analiz için temel girdi oluşturur.',
        ],
      },
      {
        heading: 'Malzeme ve zemin verileri',
        paragraphs: [
          'Analiz modelinin doğruluğu, kullanılan malzeme verilerinin güvenirliğine bağlıdır. Mevcut yapılarda beton basınç dayanımı, donatı akma dayanımı ve çelik özellikleri saha testleriyle belirlenmelidir. Silindirim numune çekme, çekme testleri ve nüfuz testleri, malzeme özelliklerini belirlemek için kullanılan yöntemlerden bazılarıdır.',
          'Zemin verileri de değerlendirme sürecinin önemli bir parçasıdır. Zemin Etüt raporu varsa bu veri kullanılabilir; yoksa saha zemin etütleri yapılması gerekebilir. Zemin sınıfı, tasarım spektrumunu ve deprem kuvvetlerini doğrudan etkiler.',
        ],
      },
      {
        heading: 'Analiz ve performans değerlendirmesi',
        paragraphs: [
          'Toplanan veriler doğrultusunda analiz modeli oluşturulur. Model, saha incelemesinde tespit edilen gerçek geometriyi, malzeme özelliklerini ve mevcut hasarları yansıtmalıdır. Statik ve dinamik analizler, yapının beklenen davranışını tahmin etmek için kullanılır.',
          'Performans değerlendirmesi, analiz sonuçlarının yönetmelik kriterleri veya kabul edilebilir performans seviyeleri ile karşılaştırılmasını içerir. Yapının hangi performans seviyesinde olduğu, hangi elemanlarda zayıflıklar bulunduğu ve hangi hasar mekanizmaları potansiyel olarak ortaya çıkabileceği belirlenir.',
        ],
      },
      {
        heading: 'Raporlama ve karar süreci',
        paragraphs: [
          'Performans analizinin sonuçları, kapsamlı bir raporda sunulur. Rapor; değerlendirme yöntemi, kullanılan veriler, analiz sonuçları, tespit edilen zayıflıklar, performans derecelendirmesi ve önerilen müdahaleleri içerir.',
          'Rapor, yapı sahipleri, yöneticiler ve yetkili merciler tarafından anlaşılır şekilde hazırlanmalıdır. Rapor sonuçlarına dayanarak güçlendirme kararları alınır; acil müdahale gereken durumlarda yapı boşaltılabilir veya kullanım kısıtlaması getirilebilir.',
        ],
      },
    ],
    related: [
      'betonarme-deprem-tasarimi',
      'betonarme-analiz-modeli',
      'betonarme-guclendirme-yontemleri',
    ],
  },
  {
    slug: 'betonarme-guclendirme-yontemleri',
    title: 'Betonarme Yapılarda Güçlendirme Yöntemleri: Mantolama, Perde ve FRP',
    description:
      'Mevcut betonarme yapıların deprem performansını artırmak için kullanılan betonarme mantolama, yeni taşıyıcı sistem ekleme, çelik ve FRP güçlendirme yöntemleri hakkında rehber.',
    category: 'Güçlendirme ve Onarım',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    intro:
      'Mevcut betonarme yapılar, zamanla değişen kullanım gereksinimleri, yeni deprem yönetmeliği standartları veya hasar durumları nedeniyle güçlendirme ihtiyacı duyabilir. Güçlendirme yöntemleri; yapının zayıf yönlerini gidermek, taşıma kapasitesini artırmak ve deprem performansını iyileştirmek için kullanılır. Hangi yöntemin seçileceği, yapının mevcut durumu, performans hedefi ve ekonomik etkenlere bağlıdır.',
    sections: [
      {
        heading: 'Güçlendirme öncesi hasar ve neden analizi',
        paragraphs: [
          'Güçlendirme projesi başlamadan önce, yapının mevcut hasar durumu ve bu hasarların nedenleri dikkatlice incelenmelidir. Hasarlar, tasarım eksikliğinden, uygulama hatalarından, malzeme kalitesinden veya dışsal faktörlerden kaynaklanabilir. Neden analizi, doğru güçlendirme yönteminin seçilmesi için temel oluşturur.',
          'Yapının hasar durumunun anlaşılması, sadece güçlendirme yönteminin seçimini etkilemez; aynı zamanda güçlendirme kapsamını ve önceliklerini de belirler. Kritik elemanlar ve kritik birleşim bölgeleri, güçlendirme önceliği olan alanlardır.',
        ],
      },
      {
        heading: 'Betonarme mantolama',
        paragraphs: [
          'Betonarme mantolama, mevcut kolon, perde ve kirişlerin etrafına yeni betonarme kesit eklenmesi yöntemidir. Bu yöntem, elemanların taşıma kapasitesini önemli ölçüde artırır ve özellikle kolonların kesme ve eğilme dayanımını iyileştirir.',
          'Mantolama uygulaması, yüzey hazırlığı, yeni donatı yerleştirme ve beton dökümünü içerir. Eski ve yeni beton arasındaki aderans, yöntem başarısını belirleyen en kritik faktörlerden biridir. Yüzey pürüzlendirme, çapa donatıları ve epoksi enjeksiyonu aderans kalitesini artırır.',
        ],
      },
      {
        heading: 'Yeni perde ve taşıyıcı sistem müdahalesi',
        paragraphs: [
          'Bazen mevcut yapıya yeni taşıyıcı elemanlar eklemek, en etkili güçlendirme çözümü olabilir. Yeni perde duvarlar veya çelik çerçeveler, yapının yatay rijitliğini ve dayanımını artırır. Bu yöntem, özellikle taşıyıcı sistemin yetersiz olduğu durumlarda tercih edilir.',
          'Yeni taşıyıcı sistem ekleme, yapının yük yolunu ve rijitlik dağılımını değiştirir. Bu değişiklikler, mevcut elemanların davranışını da etkileyebileceğinden, bütün sistemin yeniden analizi gerekir. Yeni elemanların mevcut yapıya bağlantısı, dikkatle tasarlanmalıdır.',
        ],
      },
      {
        heading: 'Çelik ve FRP çözümleri',
        paragraphs: [
          'Çelik saçaklar ve FRP (fiber takviyeli polimer) sargılar, betonarme elemanların güçlendirilmesinde kullanılan diğer yöntemlerdir. Çelik saçaklar, kiriş ve kolonların etrafına çelik profiller montajı ile uygulanır. FRP sargılar ise elemanların etrafına karbon veya cam fiber dokulu malzeme sarılmasıyla gerçekleştirilir.',
          'FRP sargılar, özellikle kesme dayanımı ve süneklik artırımı için kullanılır. Hafif, hızlı uygulanabilir ve yapı kullanımı sırasında minimal müdahale gerektirir. Çelik sistemler ise daha yüksek ek dayanım sağlar ancak ağırlık artışı ve korozyon koruma gereksinimi taşır.',
        ],
      },
      {
        heading: 'Uygulama, kalite ve performans kontrolü',
        paragraphs: [
          'Güçlendirme uygulamaları, planlara uygun şekilde ve kalite kontrol süreçleriyle yürütülmelidir. Uygulama sırasında malzeme özellikleri, işçilik kalitesi ve montaj doğruluğu kontrol edilmelidir. Güçlendirme sonrası testler ve incelemeler, müdahalenin etkinliğini doğrular.',
          'Performans kontrolü, güçlendirme sonrası yapının analiz edildiği ve önceki duruma kıyasla iyileşmenin ölçüldüğü adımdır. Bu kontrol, güçlendirme tasarımının hedeflenen performansa ulaşıp ulaşmadığını gösterir. Tüm bu süreçler, yapı güvenliğinin sürdürülebilirliğini sağlar.',
        ],
      },
    ],
    related: [
      'mevcut-betonarme-bina-performans-analizi',
      'betonarme-perde-tasarimi',
      'betonarme-donati-detaylari',
    ],
  },
];
