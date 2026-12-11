export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  related: string[];
  relatedGuides?: string[];
};

export const services: ServicePage[] = [
  {
    slug: "betonarme-statik-proje-hizmeti",
    title: "Betonarme Statik Proje Hizmeti",
    description: "Konut, villa, ticari yapı ve endüstriyel tesisler için betonarme statik proje, taşıyıcı sistem tasarımı, analiz, boyutlandırma ve uygulama paftaları.",
    intro: "Betonarme statik proje hizmeti, mimari tasarımın güvenli ve uygulanabilir bir taşıyıcı sisteme dönüştürülmesini kapsar. Çalışma; proje girdilerinin incelenmesi, taşıyıcı sistem kararları, analiz modeli, eleman tasarımı, temel çözümü, donatı detayları ve uygulama dokümantasyonundan oluşur. Her yapı, kullanım amacı ve teknik verileri üzerinden ayrı değerlendirilir.",
    sections: [
      {
        heading: "Proje girdilerinin incelenmesi",
        paragraphs: [
          "Statik proje süreci güncel mimari plan, kesit ve görünüşlerin incelenmesiyle başlar. Yapının kullanım amacı, kat adedi, açıklıkları, kat yükseklikleri, malzeme kabulleri, tesisat boşlukları ve varsa özel ekipman yükleri netleştirilir. Geoteknik etüt raporu, parsel kotları ve çevre yapı koşulları temel tasarımının girdilerini oluşturur.",
          "Eksik, çelişkili veya henüz kesinleşmemiş veriler analiz öncesinde belirlenmelidir. Tasarım kabulleri proje ekibiyle koordine edilir ve gerekli görülen bilgiler kayıt altına alınır. Proje verilerinin doğruluğu, analiz modelinin ve hesap sonuçlarının güvenilirliği açısından belirleyicidir."
        ]
      },
      {
        heading: "Taşıyıcı sistem seçimi ve analiz",
        paragraphs: [
          "Kolon, kiriş, perde ve döşeme düzeni; mimari gereksinimler, yapı geometrisi, deprem etkileri, rijitlik dağılımı ve yapım uygulanabilirliği birlikte değerlendirilerek belirlenir. Çerçeve, perdeli veya karma sistem alternatifleri proje özelinde karşılaştırılır. Düşey yük yolu ve yatay yük aktarımı temele kadar kesintisiz olacak şekilde kurgulanır.",
          "Üç boyutlu analiz modelinde geometri, kesitler, malzeme özellikleri, yükler, kütleler, mesnet koşulları ve diyafram kabulleri tanımlanır. Model sonuçları denge, deformasyon, iç kuvvet dağılımı, kat ötelemeleri ve yönetmelik koşulları açısından mühendislik kontrollerinden geçirilir."
        ]
      },
      {
        heading: "Eleman boyutlandırması ve temel tasarımı",
        paragraphs: [
          "Döşeme, kiriş, kolon ve perdeler için dayanım kontrolleri ilgili yük birleşimleri ve tasarım esasları doğrultusunda yapılır. Gereken durumlarda sehim, çatlak, titreşim, zımbalama, narinlik, ikinci mertebe etkileri ve süneklik koşulları değerlendirilir. Kesit ve donatı kararları yalnızca yazılım çıktısına göre değil, sistem davranışı ve detaylandırma koşullarıyla birlikte oluşturulur.",
          "Temel sistemi geoteknik etüt raporu ve üst yapıdan gelen kuvvetler esas alınarak seçilir. Tekil, sürekli, radye veya derin temel alternatifleri taşıma gücü, oturma, zemin koşulları ve komşu yapı etkileri bakımından incelenir. Temel ve üst yapı arasındaki kuvvet aktarımı tasarımın bütünlüğü içinde ele alınır."
        ]
      },
      {
        heading: "Uygulama paftaları ve disiplin koordinasyonu",
        paragraphs: [
          "Kalıp planları, kolon-perde aplikasyonları, kiriş ve döşeme donatıları, temel planları, kesitler ve özel birleşim detayları birbiriyle tutarlı hazırlanır. Donatı çapları, aralıkları, kenetlenme ve bindirme bilgileri sahada okunabilir ve uygulanabilir biçimde gösterilir. Paftalar, hesap kabulleri ve tasarım kararlarıyla uyumlu olmalıdır.",
          "Mimari, mekanik ve elektrik projelerindeki şaftlar, kanal geçişleri, döşeme boşlukları, cihaz kaideleri ve kot farklılıkları taşıyıcı sistemle koordine edilir. Revizyonların kontrollü yürütülmesi, uygulama sırasında taşıyıcı elemanlara sonradan müdahale ihtiyacını azaltır."
        ]
      }
    ],
    related: ["tasiyici-sistem-tasarimi", "betonarme-temel-projesi-hizmeti", "endustriyel-betonarme-yapi-projesi", "statik-proje-revizyonu-ve-teknik-kontrol"],
    relatedGuides: ["betonarme-statik-proje-sureci", "betonarme-analiz-modeli", "betonarme-donati-detaylari"]
  },
  {
    slug: "tasiyici-sistem-tasarimi",
    title: "Betonarme Taşıyıcı Sistem Tasarımı",
    description: "Betonarme yapılarda kolon, kiriş, perde ve döşeme düzeninin; mimari, deprem davranışı, rijitlik, dayanım ve uygulama koşullarıyla birlikte tasarlanması.",
    intro: "Taşıyıcı sistem tasarımı, yapının düşey ve yatay etkiler altında güvenli davranmasını sağlayacak eleman düzeninin belirlenmesidir. Kolon ve perde aksları, döşeme sistemi, açıklıklar, kat yükseklikleri ve temel çözümü birlikte ele alınır. Erken aşamada verilen sistem kararları, sonraki analiz ve uygulama süreçlerinin verimliliğini doğrudan etkiler.",
    sections: [
      {
        heading: "Mimari gereksinimlerle uyumlu sistem seçimi",
        paragraphs: [
          "Taşıyıcı sistem kararı mimari planın incelenmesiyle başlar. Kolonların kullanım alanlarını engellememesi, perdelerin uygun doğrultularda yerleşmesi, kiriş derinliklerinin net kat yüksekliğiyle uyumu ve döşeme açıklıklarının ekonomik sınırlar içinde kalması hedeflenir. Merdiven-asansör çekirdekleri, cephe boşlukları ve tesisat şaftları tasarımın parçasıdır.",
          "Çerçeve, perde ve karma sistemler yapı yüksekliği, plan geometrisi, açıklıklar, deprem tasarım parametreleri ve yapım koşulları bakımından karşılaştırılır. Her proje için geçerli tek bir sistem yoktur; seçim, yapının gerçek girdileri üzerinden yapılmalıdır."
        ]
      },
      {
        heading: "Rijitlik, dayanım ve düzenlilik",
        paragraphs: [
          "Kütle ve rijitlik dağılımı, iki ana doğrultudaki taşıyıcı eleman yerleşimi ve düşey süreklilik sistem davranışını belirler. Asimetrik perde yerleşimi, büyük döşeme boşlukları, açık zemin katlar ve katlar arasında değişen kolon düzeni burulma veya düşey düzensizlik oluşturabilir. Bu etkiler analiz öncesinde plan ve kesit üzerinden değerlendirilmelidir.",
          "Yatay yüklerin döşeme diyaframından kolon ve perdelere, oradan temele aktarılması için eleman bağlantıları ve diyafram sürekliliği sağlanmalıdır. Dayanım kontrollerinin yanında kat ötelemeleri, ikinci mertebe etkileri ve süneklik koşulları da tasarımın parçasıdır."
        ]
      },
      {
        heading: "Alternatiflerin analiz ve mühendislik kontrolleri",
        paragraphs: [
          "Taşıyıcı sistem alternatifleri uygun analiz modeli üzerinden karşılaştırılır. Kesit boyutları, rijitlik kabulleri, yük birleşimleri, mesnet koşulları ve temel bağlantıları gerçekçi tanımlanmalıdır. Model sonuçları yalnızca sayısal oranlar üzerinden değil, deformasyon şekilleri ve yük aktarım mantığı açısından da incelenir.",
          "Alternatif seçiminde ilk yatırım maliyeti kadar imalat kolaylığı, kalıp tekrarı, donatı yoğunluğu, tesisat koordinasyonu ve ilerideki kullanım gereksinimleri de değerlendirilir. En uygun çözüm, tüm bu ölçütler arasında proje özelinde dengeli sonuç veren sistemdir."
        ]
      }
    ],
    related: ["betonarme-statik-proje-hizmeti", "mevcut-betonarme-bina-performans-analizi-hizmeti", "betonarme-temel-projesi-hizmeti"],
    relatedGuides: ["betonarme-tasiyici-sistemler", "betonarme-deprem-tasarimi", "betonarme-analiz-modeli"]
  },
  {
    slug: "mevcut-betonarme-bina-performans-analizi-hizmeti",
    title: "Mevcut Betonarme Bina Performans Analizi Hizmeti",
    description: "Mevcut betonarme binalarda rölöve, malzeme ve donatı bilgileri, analiz modeli, deprem performans değerlendirmesi ve teknik raporlama süreci.",
    intro: "Mevcut betonarme bina performans analizi, yapının fiili durumunun belirlenmesi ve ilgili mevzuat kapsamında hedeflenen performansın değerlendirilmesi sürecidir. Yeni yapı tasarımından farklı olarak mevcut malzeme özellikleri, donatı düzeni, hasarlar, geçmiş müdahaleler ve kullanım koşulları esas alınır. Sonuçlar, yapının kullanımına ve olası güçlendirme ihtiyacına ilişkin teknik kararların temelini oluşturur.",
    sections: [
      {
        heading: "Mevcut durum tespiti ve bilgi düzeyi",
        paragraphs: [
          "Çalışma kapsamında mevcut statik ve mimari projeler, yapı ruhsatı ve tadilat kayıtları, rölöve, kat ve kesit ölçüleri, taşıyıcı eleman düzeni ve gözlemlenen hasarlar incelenir. Projelerin sahadaki mevcut yapıyla uyumu kontrol edilir. Proje bulunmaması veya eksik olması halinde gerekli ölçüm ve tespit kapsamı belirlenir.",
          "Beton ve donatı özellikleri için gerekli görülen numune alma, deney ve donatı tespit çalışmaları ilgili uzman ve yetkin kuruluşlarla koordine edilir. Analizde kullanılacak malzeme ve eleman bilgileri, elde edilen verilerin güvenilirliği ve bilgi düzeyi esas alınarak belirlenmelidir."
        ]
      },
      {
        heading: "Analiz modelinin kurulması ve değerlendirme",
        paragraphs: [
          "Mevcut yapının üç boyutlu analiz modeli, ölçülen geometri, eleman kesitleri, malzeme özellikleri, donatı bilgileri, kütle ve yük kabulleri üzerinden kurulur. Mesnet koşulları, döşeme diyaframı, kısa kolon etkisi oluşturabilecek mimari durumlar ve taşıyıcı sistem süreksizlikleri modelde temsil edilmelidir.",
          "İlgili değerlendirme yöntemine göre doğrusal veya doğrusal olmayan analiz seçenekleri ele alınır. Eleman hasar bölgeleri, kesit kapasiteleri, kat ötelemeleri, ikinci mertebe etkileri ve sistem davranışı birlikte değerlendirilir. Analiz yöntemi ve performans hedefi yapı türü ve mevzuat koşullarına göre belirlenir."
        ]
      },
      {
        heading: "Sonuçların raporlanması ve karar süreci",
        paragraphs: [
          "Teknik raporda inceleme kapsamı, kullanılan belgeler, saha tespitleri, malzeme kabulleri, analiz yöntemi, model varsayımları ve sonuçlar açıkça belirtilmelidir. Yapının performans değerlendirmesi, tespit edilen yetersizlikler ve belirsizlikler ile birlikte sunulur. Rapor, yalnızca yazılım çıktılarından oluşmamalı; mühendislik yorumunu ve sonuçların sınırlarını içermelidir.",
          "Güçlendirme ihtiyacı ortaya çıkarsa müdahale seçenekleri, yapı kullanım koşulları ve uygulanabilirlik bakımından değerlendirilir. Güçlendirme projesi ayrı bir tasarım aşamasıdır; analiz raporundaki öneriler, uygulama projesi ve gerekli izin süreçleriyle birlikte ele alınmalıdır."
        ]
      }
    ],
    related: ["betonarme-guclendirme-projesi-hizmeti", "betonarme-analiz-modeli", "mevcut-betonarme-bina-performans-analizi"],
    relatedGuides: ["mevcut-betonarme-bina-performans-analizi", "betonarme-analiz-modeli", "betonarme-yonetmelikler"]
  },
  {
    slug: "betonarme-guclendirme-projesi-hizmeti",
    title: "Betonarme Güçlendirme Projesi Hizmeti",
    description: "Mevcut betonarme yapılarda performans değerlendirmesine dayalı güçlendirme seçenekleri, hesap, detaylandırma ve uygulama koordinasyonu.",
    intro: "Betonarme güçlendirme projesi, mevcut taşıyıcı sistemin belirlenen performans hedefini karşılaması için gerekli mühendislik müdahalelerinin tasarlanmasını kapsar. Güçlendirme kararı, öncelikle yapının mevcut durumunun ve yetersizlik nedenlerinin belirlenmesine dayanır. Seçilecek yöntem; taşıyıcı sistem davranışı, mimari kısıtlar, temel koşulları ve uygulama imkanları birlikte değerlendirilerek belirlenir.",
    sections: [
      {
        heading: "Güçlendirme öncesi mevcut yapı incelemesi",
        paragraphs: [
          "Mevcut projeler, rölöve, beton ve donatı bilgileri, hasar gözlemleri, geçmiş tadilatlar ve kullanım değişiklikleri birlikte incelenir. Yapının zayıf yönleri yalnızca tek bir kolon veya kiriş üzerinden değerlendirilmemeli; yük aktarım zinciri ve sistem genelindeki rijitlik dağılımı dikkate alınmalıdır.",
          "Performans analizi sonucunda hedeflenen performans ile mevcut durum arasındaki fark belirlenir. Yetersizliklerin dayanım, rijitlik, süneklik, temel veya bağlantı koşullarından hangileriyle ilişkili olduğu ortaya konulmadan güçlendirme yöntemi seçilmemelidir."
        ]
      },
      {
        heading: "Güçlendirme yöntemlerinin karşılaştırılması",
        paragraphs: [
          "Betonarme kolon veya perde mantolama, yeni perde eklenmesi, kiriş müdahaleleri, çelik elemanlarla güçlendirme ve FRP uygulamaları proje koşullarına göre değerlendirilebilir. Her yöntemin mevcut yapıya getireceği ek rijitlik, dayanım, ağırlık ve bağlantı gereksinimleri farklıdır. Mimari kullanım alanı ve uygulama sırası da yöntem seçiminde etkilidir.",
          "Yeni taşıyıcı eleman eklenmesi yük dağılımını değiştirebilir ve mevcut temel reaksiyonlarını artırabilir. Bu nedenle güçlendirme çözümü yalnızca müdahale edilen elemanla sınırlı tutulmamalı; birleşimler, döşemeler, temeller ve komşu taşıyıcı elemanlar yeniden kontrol edilmelidir."
        ]
      },
      {
        heading: "Hesap, detaylandırma ve uygulama sırası",
        paragraphs: [
          "Güçlendirme projesinde mevcut ve yeni elemanların birlikte çalışma koşulları analiz edilir. Eski ve yeni beton arasındaki aderans, ankrajlar, bağlantı donatıları, yüzey hazırlığı, çelik bağlantılar ve FRP uygulama detayları yöntem özelinde tasarlanmalıdır. Proje paftaları, sahada yapılacak müdahaleleri ve geçici destek ihtiyaçlarını anlaşılır biçimde göstermelidir.",
          "Uygulama sırası, yapının kullanım durumu ve geçici taşıma koşulları dikkate alınarak planlanmalıdır. Bazı müdahalelerde yük aktarımının geçici olarak değişmesi veya belirli alanların boşaltılması gerekebilir. Bu kararlar uygulama öncesinde teknik olarak değerlendirilmelidir."
        ]
      }
    ],
    related: ["mevcut-betonarme-bina-performans-analizi-hizmeti", "betonarme-statik-proje-hizmeti", "betonarme-perde-tasarimi"],
    relatedGuides: ["betonarme-guclendirme-yontemleri", "mevcut-betonarme-bina-performans-analizi", "betonarme-perde-tasarimi"]
  },
  {
    slug: "endustriyel-betonarme-yapi-projesi",
    title: "Endüstriyel Betonarme Yapı Statik Projesi",
    description: "Fabrika, atölye, üretim ve depo tesislerinde makine yükleri, ağır hizmet döşemeleri, ekipman temelleri ve taşıyıcı sistem tasarımı.",
    intro: "Endüstriyel betonarme yapı projesi, üretim ve lojistik süreçlerinin oluşturduğu yüklerin taşıyıcı sistem tarafından güvenli biçimde karşılanmasını hedefler. Makine yerleşimi, ekipman platformları, depolama, araç trafiği, geniş açıklıklar ve bakım alanları tasarım girdilerini belirler. Endüstriyel yapının statik projesi, yalnızca bina geometrisine değil, işletme senaryosuna ve ekipman verilerine göre hazırlanmalıdır.",
    sections: [
      {
        heading: "Üretim ve işletme yüklerinin belirlenmesi",
        paragraphs: [
          "Makine ağırlıkları, mesnet reaksiyonları, çalışma sırasında oluşan dinamik etkiler, malzeme stokları, forklift ve servis araçları ile varsa vinç sistemleri proje başlangıcında tanımlanmalıdır. Ekipman üreticilerinin verdiği yük tabloları, ankraj ve bağlantı bilgileri temin edilmelidir. Belirsiz veya değişken kullanım yükleri açık tasarım kabulleriyle yönetilmelidir.",
          "Üretim hattının gelecekte değişmesi veya kapasite artışı bekleniyorsa bu senaryo işverenle birlikte tanımlanmalıdır. Proje, sınırları belirlenmemiş sınırsız bir yük artışını varsaymamalı; esas alınan ekipman ve kullanım koşullarını dokümante etmelidir."
        ]
      },
      {
        heading: "Ağır hizmet döşemeleri ve makine temelleri",
        paragraphs: [
          "Endüstriyel döşemelerde makine ayakları, raf reaksiyonları, tekerlek yükleri, tekrarlı trafik ve derz düzeni önemlidir. Döşeme tasarımı, beton özellikleri ve donatı düzeninin yanında zemin altı tabakalarının desteği ve oturma koşullarıyla birlikte değerlendirilmelidir. Kanal, çukur, rampa ve kapı eşikleri döşeme sürekliliğini bozmayacak biçimde çözülmelidir.",
          "Titreşim oluşturan makinelerde üretici verileri ve çalışma koşulları dikkate alınarak ayrı makine temeli veya bütünleşik çözüm seçenekleri incelenir. Makine temeli, ankrajlar ve ana bina taşıyıcı sistemi arasındaki etkileşim proje özelinde değerlendirilmelidir."
        ]
      },
      {
        heading: "Geniş açıklıklar, vinç ve platform sistemleri",
        paragraphs: [
          "Üretim alanlarında kolon sayısının azaltılması ve net iç yüksekliğin korunması istenir. Taşıyıcı sistem alternatifleri açıklık, kiriş yüksekliği, rijitlik, deprem davranışı ve imalat kolaylığı bakımından karşılaştırılır. Vinç veya monoray sistemleri varsa tekerlek reaksiyonları, yatay etkiler, frenleme ve tekrarlı yükler tasarım girdisi olarak ele alınmalıdır.",
          "Ara katlar, bakım platformları, boru köprüleri ve ekipman taşıyıcıları ana sisteme ek kuvvet aktarır. Bu elemanların bağlantıları, mevcut kolon ve kiriş kapasiteleriyle uyumlu olmalı; imalat ve montaj detayları uygulama paftalarında gösterilmelidir."
        ]
      }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-temel-projesi-hizmeti"],
    relatedGuides: ["betonarme-fabrika-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi"]
  },
  {
    slug: "betonarme-temel-projesi-hizmeti",
    title: "Betonarme Temel Projesi Hizmeti",
    description: "Betonarme yapılarda geoteknik rapora dayalı temel sistemi seçimi, taşıma gücü, oturma, zımbalama, temel donatısı ve üst yapı koordinasyonu.",
    intro: "Betonarme temel projesi, üst yapıdan gelen kuvvetlerin zemine güvenli ve kabul edilebilir deformasyonlarla aktarılmasını sağlayacak temel sisteminin tasarlanmasını kapsar. Tekil, sürekli, radye veya derin temel seçenekleri geoteknik etüt raporu, yapı yükleri, oturma koşulları, yeraltı suyu ve komşu yapı etkileri birlikte değerlendirilerek belirlenir.",
    sections: [
      {
        heading: "Geoteknik verilerin ve üst yapı yüklerinin incelenmesi",
        paragraphs: [
          "Temel tasarımında geoteknik etüt raporundaki zemin tabakaları, yeraltı suyu, taşıma gücü, oturma parametreleri ve önerilen temel koşulları incelenir. Üst yapı analizinden gelen düşey ve yatay kuvvetler, momentler ve yük birleşimleri temel tasarımının diğer ana girdileridir.",
          "Zemin koşulları veya üst yapı yükleri eksikse temel tipi kesinleştirilmemelidir. Komşu yapı temelleri, parsel sınırları, kazı derinliği ve altyapı hatları da temel ve kazı çözümünü etkileyebilir."
        ]
      },
      {
        heading: "Temel sisteminin seçimi ve hesap kontrolleri",
        paragraphs: [
          "Tekil, sürekli, radye veya kazıklı temel seçenekleri taşıma gücü, toplam ve farklı oturma, yük dağılımı, yapı geometrisi ve uygulama koşullarına göre karşılaştırılır. Temel sisteminin seçimi yalnızca zemin emniyet gerilmesine veya kolon yüküne bakılarak yapılamaz; üst yapı-zemin etkileşimi birlikte değerlendirilmelidir.",
          "Temel elemanlarında eğilme, kesme, zımbalama, kayma, devrilme ve gerekli durumlarda kaldırma etkileri kontrol edilir. Temel kalınlığı, donatı düzeni ve kolon-perde bağlantıları bu kontroller ve uygulama detayları doğrultusunda belirlenir."
        ]
      },
      {
        heading: "Bodrum, istinat ve su etkileri",
        paragraphs: [
          "Bodrum katlı yapılarda çevre perdeleri, zemin itkisi, sürşarj ve yeraltı suyu basıncı tasarımın parçasıdır. Kazı aşamasındaki geçici durumlar ile tamamlanmış yapının kalıcı yük durumları ayrı değerlendirilmelidir. Gerekli durumlarda iksa sistemi ve komşu yapıların korunması ana yapı temel tasarımıyla koordine edilir.",
          "Su yalıtımı, drenaj, derzler ve temel-perde birleşimleri taşıyıcı sistem detaylarıyla birlikte çözülmelidir. Yeraltı suyu seviyesi ve hidrostatik basınçlar geoteknik veriler üzerinden değerlendirilmeden kaldırma veya su etkisi hakkında varsayım yapılmamalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-hizmeti", "betonarme-temel-sistemleri", "endustriyel-betonarme-yapi-projesi", "tasiyici-sistem-tasarimi"],
    relatedGuides: ["betonarme-temel-sistemleri", "betonarme-tasiyici-sistemler"]
  },
  {
    slug: "statik-proje-revizyonu-ve-teknik-kontrol",
    title: "Statik Proje Revizyonu ve Teknik Kontrol Hizmeti",
    description: "Betonarme statik projelerde mimari değişiklik, kullanım değişikliği, teknik uyumsuzluk ve uygulama revizyonlarının mühendislik kontrolü.",
    intro: "Statik proje revizyonu ve teknik kontrol hizmeti, mevcut proje kararlarının yeni mimari veya kullanım gereksinimleri karşısında yeniden değerlendirilmesini kapsar. Kolon, kiriş, perde, döşeme, temel veya tesisat boşluklarında değişiklik yapılması taşıyıcı sistem davranışını etkileyebilir. Revizyon, yalnızca çizim üzerinde değişiklik yapmak değil, ilgili elemanların ve bütün sistemin etkilerini yeniden kontrol etmektir.",
    sections: [
      {
        heading: "Revizyon talebinin ve mevcut projenin incelenmesi",
        paragraphs: [
          "Öncelikle onaylı statik proje, mimari proje, varsa hesap raporu ve sahadaki mevcut durum incelenir. Revizyonun nedeni; mimari değişiklik, kullanım yükü artışı, yeni ekipman, kapı veya döşeme boşluğu, kat ilavesi ya da uygulama sırasında ortaya çıkan bir uyumsuzluk olabilir. Talebin kapsamı ve etkilenen taşıyıcı elemanlar belirlenmelidir.",
          "Mevcut proje ile uygulama arasındaki farklar tespit edilmeden revizyon kararı verilmemelidir. Saha ölçümleri, fotoğraflar, malzeme bilgileri ve mevcut donatı düzeni gerektiğinde kontrol girdisi olarak kullanılır."
        ]
      },
      {
        heading: "Taşıyıcı sistem üzerindeki etkilerin değerlendirilmesi",
        paragraphs: [
          "Bir kolonun yerinin değiştirilmesi, kirişte boşluk açılması, döşeme boşluğunun büyütülmesi veya yeni ekipman yükü eklenmesi kuvvet aktarımını ve rijitlik dağılımını değiştirebilir. Değişikliğin yalnızca ilgili eleman üzerindeki etkisi değil, komşu elemanlar, temel reaksiyonları ve sistem genelindeki davranışı da incelenmelidir.",
          "Gerekli durumlarda analiz modeli güncellenir ve ilgili yük birleşimleri, kesit kapasiteleri, deformasyonlar ve detaylandırma koşulları yeniden kontrol edilir. Mevcut kapasiteyi aşan bir değişiklik, alternatif taşıyıcı çözüm veya güçlendirme gerektirebilir."
        ]
      },
      {
        heading: "Revizyon paftaları ve uygulama koordinasyonu",
        paragraphs: [
          "Onaylanan tasarım değişiklikleri ilgili kalıp, donatı, kesit ve detay paftalarına işlenmelidir. Eski ve yeni çizimler arasında çelişki bırakılmamalı; revizyon tarihi, kapsamı ve değişen elemanlar açıkça gösterilmelidir. Hesap kabulleri ve uygulama notları da güncel proje ile tutarlı olmalıdır.",
          "Mimari, mekanik ve elektrik disiplinleriyle koordinasyon yapılarak şaftlar, tesisat geçişleri, cihaz kaideleri ve kot farklılıkları kontrol edilir. Taşıyıcı elemanlara sahada kesme, delme veya kesit değiştirme işlemi, mühendislik değerlendirmesi ve gerekli proje revizyonu olmadan uygulanmamalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-hizmeti", "mevcut-betonarme-bina-performans-analizi-hizmeti", "betonarme-guclendirme-projesi-hizmeti"],
    relatedGuides: ["betonarme-statik-proje-sureci", "betonarme-analiz-modeli", "betonarme-donati-detaylari"]
  }
];

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
