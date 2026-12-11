import type { Article } from './articles';

export const buildingTypeArticles: Article[] = [
  {
    slug: "betonarme-konut-statik-projesi",
    title: "Betonarme Konut Statik Projesi: Apartman ve Çok Katlı Konut Tasarımı",
    description: "Betonarme konut statik projesinde kat planı, kolon-perde yerleşimi, döşeme sistemi, merdiven, asansör, temel ve deprem tasarımı kararlarını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme konut statik projesi, daire planlarının ve ortak kullanım alanlarının güvenli, ekonomik ve uygulanabilir bir taşıyıcı sisteme dönüştürülmesini kapsar. Apartman ve çok katlı konutlarda mimari tekrar, kat yükseklikleri, otopark veya ticari zemin kat, merdiven-asansör çekirdeği ve tesisat boşlukları taşıyıcı sistem kararlarını doğrudan etkiler. Tasarım, yalnızca tip katın hesabı olarak değil, temel seviyesinden çatıya kadar bütün yapının davranışı üzerinden yürütülmelidir.",
    sections: [
      {
        heading: "Mimari planın taşıyıcı sisteme dönüştürülmesi",
        paragraphs: [
          "Konut projelerinde ilk değerlendirme, mimari aksların ve kat planlarının taşıyıcı sistem açısından incelenmesidir. Kolonların oda kullanımlarını engellemeden yerleştirilmesi, kiriş derinliklerinin kapı ve pencere açıklıklarıyla uyumu, merdiven ve asansör çekirdeğinin konumu ile tesisat şaftlarının sürekliliği birlikte ele alınır. Mimari çözümdeki her değişiklik, kolon-perde akslarını ve döşeme açıklıklarını etkileyebileceğinden statik proje başlangıcında disiplinler arası koordinasyon kurulmalıdır.",
          "Tekrarlanan kat planları tasarım ve uygulama açısından avantaj sağlayabilir; ancak zemin kat, çatı katı, geri çekilen katlar veya farklı daire tipleri nedeniyle düşey süreksizlikler oluşabilir. Bu geçiş bölgeleri yalnızca plan üzerinde değil, üç boyutlu taşıyıcı sistem içinde değerlendirilmelidir. Kolonların katlar boyunca devamlılığı, kiriş aktarımı gerektiren bölgeler ve rijitlik değişimleri analiz modelinde doğru temsil edilmelidir."
        ]
      },
      {
        heading: "Kolon, perde ve döşeme düzeninin kurulması",
        paragraphs: [
          "Konut yapılarında taşıyıcı sistem seçimi; kat adedi, plan geometrisi, açıklıklar, zemin koşulları ve deprem tasarım parametrelerine göre yapılır. Betonarme çerçeveler, perdeli sistemler veya çerçeve-perde birlikteliği proje özelinde karşılaştırılır. Perdelerin yalnızca uygun görülen boş duvarlara yerleştirilmesi yeterli değildir; iki ana doğrultudaki rijitlik dağılımı, burulma davranışı ve temele kadar süreklilik birlikte incelenmelidir.",
          "Döşeme sistemi belirlenirken açıklıklar, hareketli yükler, bölme duvarları, balkonlar, ıslak hacimler ve tesisat boşlukları dikkate alınır. Kirişli ve kirişsiz döşeme seçeneklerinde sehim, çatlak, titreşim ve gerekli durumlarda zımbalama kontrolleri yapılır. Döşemelerin yatay yükler altındaki diyafram davranışı da düşey taşıyıcı elemanlara kuvvet aktarımı bakımından önem taşır."
        ]
      },
      {
        heading: "Deprem davranışı ve düşey düzensizlikler",
        paragraphs: [
          "Konut binalarında zemin katta dükkân, geniş giriş holü veya açık otopark bulunması, üst katlardaki duvar ve bölme düzeninden farklı bir rijitlik dağılımı oluşturabilir. Bu durum yumuşak kat veya zayıf kat davranışı riskini artırabileceğinden taşıyıcı sistem sürekliliği ve kat rijitlikleri analiz aşamasında kontrol edilmelidir. Büyük boşluklar, geri çekilmeler ve kısa kolon oluşturabilecek mimari detaylar da proje girdileri arasında değerlendirilmelidir.",
          "Deprem hesabında kütlelerin, rijitliklerin, diyafram kabullerinin ve mesnet koşullarının gerçekçi tanımlanması gerekir. Kat ötelemeleri, ikinci mertebe etkileri, burulma ve elemanların dayanım koşulları birlikte kontrol edilir. Sonuçların yalnızca yazılım raporundan okunması yeterli değildir; model davranışı, yük yolu ve deformasyon şekilleri mühendislik açısından doğrulanmalıdır."
        ]
      },
      {
        heading: "Merdiven, asansör ve temel tasarımı",
        paragraphs: [
          "Merdiven ve asansör çekirdeği, konut yapısında hem mimari dolaşım hem de taşıyıcı sistem düzeni bakımından belirleyicidir. Merdiven kolları ve sahanlıkların taşıyıcı sisteme bağlantısı, asansör boşluğunun döşeme ve perde düzenine etkisi, makine dairesi veya kuyu dibi detayları projeler arasında koordine edilmelidir. Merdivenlerin deprem sırasında ana taşıyıcı sisteme etkisi ve bağlantı koşulları da tasarım kabullerine uygun ele alınmalıdır.",
          "Temel sistemi, geoteknik etüt raporu ile üst yapıdan gelen yüklerin birlikte değerlendirilmesiyle seçilir. Tekil, sürekli veya radye temel çözümleri; taşıma gücü, toplam ve farklı oturma, yeraltı suyu ve komşu yapı koşullarına göre karşılaştırılır. Perde ve kolonlardan gelen kuvvetlerin temele aktarımı, zımbalama ve eğilme kontrolleri ile temel-zemin etkileşimi birlikte incelenir."
        ]
      },
      {
        heading: "Uygulama paftaları ve proje koordinasyonu",
        paragraphs: [
          "Konut statik projesinin uygulama kalitesi, hesap sonuçlarının açık ve tutarlı paftalara dönüştürülmesine bağlıdır. Kalıp planları, kolon-perde aplikasyonları, kiriş ve döşeme donatıları, temel detayları, merdiven çizimleri ve kesitler birbiriyle uyumlu olmalıdır. Donatı çapı, aralığı, kenetlenme ve bindirme bilgileri sahada tereddüt oluşturmayacak biçimde gösterilmelidir.",
          "Mimari, mekanik ve elektrik projeleriyle koordinasyon; döşeme boşlukları, şaftlar, tesisat geçişleri, rezervasyonlar ve kot farklılıkları çözülmeden paftaların tamamlanmamasını gerektirir. Proje sürecinde revizyonların kontrollü yürütülmesi, sahada sonradan taşıyıcı elemana müdahale edilmesi riskini azaltır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-tasiyici-sistemler", "betonarme-deprem-tasarimi", "betonarme-temel-sistemleri"]
  },
  {
    slug: "betonarme-villa-statik-projesi",
    title: "Betonarme Villa Statik Projesi: Özel Mimari ve Taşıyıcı Sistem Tasarımı",
    description: "Betonarme villa projelerinde geniş açıklık, çıkma, teras, bodrum, çatı, kot farkı ve mimari düzensizliklerin statik tasarıma etkisini öğrenin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme villa statik projesi, çoğu zaman standart kat tekrarına sahip konut yapılarından farklı mimari kararları ve değişken geometrileri içerir. Geniş yaşam alanları, büyük cam açıklıkları, konsol çıkmalar, teraslar, farklı kat kotları, bodrum katlar ve özel çatı çözümleri taşıyıcı sistemin birlikte değerlendirilmesini gerektirir. Tasarımın amacı mimari karakteri korurken yük aktarımını, rijitliği, dayanımı ve uygulama güvenilirliğini sağlamaktır.",
    sections: [
      {
        heading: "Villa mimarisinin statik proje girdilerine dönüştürülmesi",
        paragraphs: [
          "Villa projelerinde mimari geometri çoğu zaman simetrik ve tekrarlı bir düzen izlemez. L biçimli veya parçalı planlar, farklı doğrultularda uzanan kanatlar, çift yükseklikli salonlar ve iç avlular taşıyıcı sistemin plan ve düşey doğrultudaki sürekliliğini etkileyebilir. Bu nedenle mimari çizimler yalnızca alan ve kullanım açısından değil, kolon yerleşimi, perde konumu, döşeme açıklıkları ve yük aktarım yolu açısından da incelenmelidir.",
          "Kat yükseklikleri ve döşeme kotları arasındaki farklılıklar, kiriş ve kolon birleşimlerini karmaşıklaştırabilir. Büyük açıklıklar için daha derin kirişler, plak sistemler veya farklı taşıyıcı çözümler gündeme gelebilir. Her alternatif; deformasyon, mimari yükseklik, imalat kolaylığı ve toplam sistem davranışı bakımından karşılaştırılmalıdır."
        ]
      },
      {
        heading: "Geniş açıklıklar, konsollar ve büyük cephe boşlukları",
        paragraphs: [
          "Salon ve ortak yaşam alanlarında kolon sayısının azaltılması istendiğinde açıklıklar büyür ve kiriş, döşeme veya transfer elemanlarının tasarım talepleri artar. Büyük açıklıklı döşemelerde sehim, çatlak ve titreşim kontrolleri; konsol balkon ve saçaklarda ise dönme, uç deplasmanı ve bağlantı detayları önem kazanır. Konsol uzunluğu ve yükleri, yalnızca elemanın dayanımı üzerinden değil, mesnet bölgesindeki kuvvet aktarımıyla birlikte değerlendirilmelidir.",
          "Geniş cam cepheler ve sürme doğramalar, duvarların taşıyıcı sistemdeki katkısını sınırlayabilir. Bu nedenle yatay rijitlik gereksinimi, perde veya çerçeve elemanlarının uygun konumlandırılmasıyla karşılanmalıdır. Cephe boşluklarının çevresindeki kiriş ve kolonların kesitleri, bağlantı detayları ve deformasyon sınırları mimari sistemle koordine edilmelidir."
        ]
      },
      {
        heading: "Bodrum kat, istinat ve kot farkları",
        paragraphs: [
          "Eğimli arazide tasarlanan villalarda farklı temel kotları, kademeli bodrum duvarları ve zeminle temas eden taşıyıcı elemanlar görülebilir. Toprak itkisi, su basıncı, sürşarj etkileri ve komşu parsel koşulları bodrum çevre duvarlarının tasarımında dikkate alınmalıdır. İstinat etkisi taşıyan bodrum duvarlarının mesnetlenme koşulları ve üst yapı ile bağlantısı doğru modellenmelidir.",
          "Temel kademeleri ve farklı kotlarda çalışan taşıyıcı elemanlar, yük aktarımında yerel kuvvet yoğunlaşmaları oluşturabilir. Geoteknik raporun önerileri doğrultusunda temel sistemi, oturma davranışı ve kazı güvenliği birlikte değerlendirilmelidir. Eğimli arazide komşu yapıların temelleri ve parsel sınırları da uygulama kararlarını etkileyebilir."
        ]
      },
      {
        heading: "Deprem performansı ve üç boyutlu sistem davranışı",
        paragraphs: [
          "Düzensiz villa planlarında kütle ve rijitlik merkezleri arasında mesafe oluşması burulma davranışını artırabilir. Farklı kat yükseklikleri, geri çekilmeler, kısa kolon oluşturabilecek duvar düzenleri ve büyük boşluklar analiz modelinde temsil edilmelidir. Taşıyıcı sistemin iki ana doğrultudaki davranışı ve düşey sürekliliği birlikte incelenmelidir.",
          "Analiz sonuçları; kat ötelemeleri, burulma, ikinci mertebe etkileri, eleman dayanımları ve temel reaksiyonları açısından kontrol edilir. Özellikle konsol ve transfer bölgelerinde deformasyonların kullanım koşullarını bozup bozmadığı değerlendirilmelidir. Model kabulleri, gerçek bağlantı ve mesnet koşullarıyla uyumlu olmalıdır."
        ]
      },
      {
        heading: "Teras, çatı ve özel kullanım alanları",
        paragraphs: [
          "Teras döşemeleri, çatı bahçeleri, pergola veya güneş paneli taşıyıcıları gibi ek kullanımlar projede yük girdisi olarak tanımlanmalıdır. Su yalıtımı eğimleri, parapetler, kaplama katmanları ve hareketli kullanım yükleri döşeme tasarımına etki eder. Sonradan eklenmesi düşünülen ekipmanların yükleri proje aşamasında bilinmiyorsa uygun tasarım kabulleri ve sınırlar açıkça belirtilmelidir.",
          "Villa statik projesinin tamamlanmasında mimari, peyzaj, mekanik ve elektrik projeleriyle koordinasyon önemlidir. Havuz, büyük su deposu, şömine, ağır cephe kaplaması veya özel merdiven gibi unsurların konum ve yükleri netleştirilmeden taşıyıcı sistem paftaları sonlandırılmamalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-tasiyici-sistemler", "betonarme-dosme-sistemleri", "betonarme-temel-sistemleri"]
  },
  {
    slug: "betonarme-ticari-yapi-statik-projesi",
    title: "Betonarme Ticari Yapı Statik Projesi: Mağaza, Ofis ve Showroom Tasarımı",
    description: "Betonarme ticari yapılarda esnek plan, geniş açıklık, vitrin boşlukları, asma kat, hareketli yük ve tesisat koordinasyonunun statik projeye etkisini inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme ticari yapı statik projesi; mağaza, ofis, showroom ve benzeri yapılarda kullanım esnekliğini taşıyıcı sistem güvenliğiyle birlikte çözmeyi gerektirir. Açık satış alanları, geniş vitrinler, değişebilen bölme duvarları, asma katlar ve yoğun mekanik tesisat ihtiyaçları kolon-kiriş düzenini ve döşeme tasarımını etkiler. Proje, yalnızca ilk kiracı veya işletme düzenine göre değil, yapının öngörülen kullanım senaryoları dikkate alınarak hazırlanmalıdır.",
    sections: [
      {
        heading: "Ticari kullanım senaryosunun belirlenmesi",
        paragraphs: [
          "Statik proje öncesinde yapının mağaza, ofis, showroom, restoran veya karma kullanım gibi hangi işlevlere hizmet edeceği netleştirilmelidir. Her kullanım türünün hareketli yükleri, bölme duvarı düzeni, ekipman ağırlıkları ve dolaşım gereksinimleri farklı olabilir. Kullanımın zaman içinde değişmesi bekleniyorsa tasarım girdileri ve kullanım sınırları işverenle birlikte tanımlanmalıdır.",
          "Açık planlı alanlarda kolonların azaltılması mimari esneklik sağlar; ancak daha büyük açıklıklar ve daha yüksek kiriş talepleri doğurur. Taşıyıcı sistem seçenekleri açıklık, kat yüksekliği, döşeme kalınlığı, sehim ve maliyet açısından birlikte değerlendirilmelidir. Kolonların vitrin, giriş ve dolaşım alanlarıyla çakışmaması için mimari koordinasyon erken aşamada yapılmalıdır."
        ]
      },
      {
        heading: "Vitrin cepheleri ve geniş açıklıklar",
        paragraphs: [
          "Mağaza ve showroom cephelerinde geniş cam yüzeyler, giriş açıklıkları ve geri çekilmiş cephe düzenleri yaygındır. Bu açıklıkların çevresinde kalan kolon ve kirişler hem düşey yükleri hem de yatay sistem içindeki kuvvetleri karşılayacak şekilde tasarlanmalıdır. Cephe doğramalarının deformasyonlara duyarlılığı nedeniyle taşıyıcı sistem sehim ve ötelenmeleri cephe tasarımıyla birlikte ele alınmalıdır.",
          "Geniş açıklıkların üstünde transfer kirişleri veya farklı taşıyıcı çözümler gerekebilir. Böyle bir karar, yalnızca ilgili kirişin boyutlandırılması değildir; yüklerin üst katlardan alt taşıyıcılara aktarımı, mesnet kolonlarının kapasitesi ve temel reaksiyonları yeniden değerlendirilmelidir. Transfer bölgeleri analiz modelinde doğru temsil edilmeli ve uygulama detayları açıkça çizilmelidir."
        ]
      },
      {
        heading: "Asma katlar, galeri boşlukları ve döşeme tasarımı",
        paragraphs: [
          "Ticari yapılarda asma kat, galeri boşluğu veya kısmi kat çözümleri kullanılabilir. Bu düzenlemeler döşeme diyaframının sürekliliğini, kütle dağılımını ve yatay yük aktarımını etkileyebilir. Asma katın ana taşıyıcı sisteme bağlantısı, kolon ve kirişlere getirdiği ek etkiler ve merdiven bağlantıları birlikte tasarlanmalıdır.",
          "Döşeme tasarımında kullanım yükleri kadar bölme duvarları, raf sistemleri, hareketli ekipmanlar ve yoğun insan kullanımı da dikkate alınır. Sehim, titreşim, çatlak ve zımbalama kontrolleri sistem seçimine göre yapılır. Mekanik tesisat kanalları ve büyük döşeme boşlukları, donatı düzenini ve kesit kapasitesini zayıflatmayacak biçimde koordine edilmelidir."
        ]
      },
      {
        heading: "Deprem tasarımı ve tesisat koordinasyonu",
        paragraphs: [
          "Ticari yapılarda farklı kat işlevleri, açık zemin kat veya geniş cephe boşlukları rijitlik dağılımını değiştirebilir. Kolon ve perdelerin düşey sürekliliği, burulma etkileri, kat ötelemeleri ve ikinci mertebe etkileri analiz kapsamında kontrol edilmelidir. Tesisat veya mimari gerekçelerle taşıyıcı elemanlarda sonradan boşluk açılması ve kesit değiştirilmesi önlenmelidir.",
          "Mekanik ve elektrik tesisatının ana hatları, şaftları, cihaz platformları ve askı yükleri proje başında belirlenmelidir. Ağır cihazların döşemeye veya kirişlere aktaracağı yükler, titreşim ve bakım erişimi gereksinimleriyle birlikte değerlendirilir. Disiplin koordinasyonu, taşıyıcı elemanlara sonradan müdahale ihtiyacını azaltır."
        ]
      },
      {
        heading: "Uygulama ve değişken kiracı ihtiyaçları",
        paragraphs: [
          "Ticari yapılarda kiracı değişiklikleri nedeniyle bölme duvarları, raflar, tabelalar veya ekipman yerleşimleri zaman içinde değişebilir. Statik proje, izin verilen kullanım yüklerini ve taşıyıcı sisteme müdahale sınırlarını açık biçimde tarif etmelidir. Taşıyıcı duvar, kolon, kiriş veya döşemede kesme, delme ve kırma işlemleri mühendislik değerlendirmesi olmadan yapılmamalıdır.",
          "Uygulama paftalarında kalıp, donatı, birleşim ve rezervasyon detayları okunabilir olmalıdır. Büyük açıklıklar, asma kat bağlantıları ve cephe mesnetleri için gerekli kesitler ayrıca gösterilmelidir. Proje revizyonları mimari ve tesisat değişiklikleriyle birlikte kontrol edilerek kayıt altına alınmalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-kiris-tasarimi", "betonarme-dosme-sistemleri", "betonarme-deprem-tasarimi"]
  },
  {
    slug: "betonarme-fabrika-statik-projesi",
    title: "Betonarme Fabrika Statik Projesi: Üretim Alanı ve Endüstriyel Yapı Tasarımı",
    description: "Betonarme fabrika projelerinde üretim yükleri, geniş açıklıklar, makine temelleri, titreşim, vinç etkileri ve endüstriyel döşeme tasarımını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme fabrika statik projesi, üretim süreçlerinin oluşturduğu sabit, hareketli ve gerektiğinde dinamik etkilerin taşıyıcı sisteme doğru aktarılmasını hedefler. Üretim makineleri, ekipman platformları, depolama alanları, ağır hizmet döşemeleri, servis açıklıkları ve varsa vinç sistemleri tasarım girdilerini belirler. Endüstriyel yapılarda taşıyıcı sistem, yalnızca bina geometrisine göre değil, üretim akışı ve işletme koşullarıyla birlikte tasarlanmalıdır.",
    sections: [
      {
        heading: "Üretim prosesinin ve yük girdilerinin tanımlanması",
        paragraphs: [
          "Fabrika statik projesinin ilk adımı, üretim hattının yerleşimini ve ekipman listesini incelemektir. Makine ağırlıkları, çalışma konumları, mesnet noktaları, bakım yükleri, malzeme stokları ve olası hareketli ekipman güzergâhları proje girdisi olarak toplanmalıdır. İşletme verileri eksikse tasarım kabulleri açıkça tanımlanmalı ve hangi koşullarda geçerli oldukları belirtilmelidir.",
          "Üretim alanlarının kullanımına bağlı olarak bazı bölgelerde yüksek yayılı yükler, bazı bölgelerde ise sınırlı alana etkiyen yoğun noktasal yükler oluşabilir. Yüklerin döşeme, kiriş, kolon ve temel sistemine aktarımı ayrı ayrı incelenmelidir. Makine üreticilerinin verdiği mesnet kuvvetleri ve işletme koşulları, genel bina yüklerinden ayrı değerlendirilmelidir."
        ]
      },
      {
        heading: "Taşıyıcı sistem ve geniş açıklık kararları",
        paragraphs: [
          "Fabrika binalarında üretim hattının kesintisiz çalışması için kolon aralıkları, net iç yükseklik ve açıklıklar önemlidir. Betonarme çerçeve, perde veya karma çözümler; yapı yüksekliği, açıklık, deprem etkisi, ekipman yerleşimi ve mimari gereksinimlere göre değerlendirilir. Kolonların üretim hattını veya araç dolaşımını engellememesi istenirken, yatay rijitlik ve taşıyıcı sistem sürekliliği de korunmalıdır.",
          "Üretim süreçlerinde sonradan hat değişikliği veya kapasite artışı olabileceği için taşıyıcı sistemin esnekliği proje başlangıcında ele alınmalıdır. Ancak gelecekteki olası kullanım değişiklikleri sınırsız yük artışı varsayımı anlamına gelmez; tasarım kapasitesi, kullanım senaryosu ve rezervler işverenle birlikte belirlenmelidir."
        ]
      },
      {
        heading: "Makine temelleri ve titreşim etkileri",
        paragraphs: [
          "Dönen, darbeli veya periyodik çalışan makineler temel ve döşemelerde dinamik etkiler oluşturabilir. Bu tür ekipmanlarda yalnızca statik ağırlıkların karşılanması yeterli olmayabilir; üretici verileri, çalışma frekansları, dinamik kuvvetler ve titreşim sınırları incelenmelidir. Makine temeli ile bina taşıyıcı sistemi arasındaki etkileşim, ekipmanın hassasiyetine ve yerleşimine göre değerlendirilir.",
          "Makine temelleri ayrı blok, ortak temel veya döşeme ile bütünleşik çözüm olarak tasarlanabilir. Karar; makine yükleri, zemin koşulları, titreşim aktarımı, bakım gereksinimi ve üretim düzenine bağlıdır. Temel kütlesi, ankrajlar, grout tabakası ve bağlantı detayları üretici dokümanlarıyla koordine edilmelidir."
        ]
      },
      {
        heading: "Vinç, platform ve servis yükleri",
        paragraphs: [
          "Fabrikada gezer köprülü vinç veya monoray sistem bulunuyorsa tekerlek reaksiyonları, yatay kuvvetler, frenleme etkileri ve tekrarlı yükler ilgili sistemin tasarım girdileri olarak ele alınır. Vinç kirişleri, kolon konsolları, bağlantılar ve temel sistemi bu etkilerin aktarım zinciri içinde kontrol edilmelidir. Vinç üreticisinin yük tabloları ve çalışma sınıfı proje aşamasında temin edilmelidir.",
          "Ara kat platformları, bakım yürüyüş yolları, ekipman kaideleri ve boru köprüleri ana yapıya ek yük getirebilir. Bu elemanların mesnetleri ve bağlantıları, ana taşıyıcı elemanların kapasitesini aşmayacak şekilde tasarlanmalıdır. Sonradan eklenen platform veya ekipmanların mevcut yapıya etkisi ayrıca mühendislik incelemesi gerektirir."
        ]
      },
      {
        heading: "Endüstriyel döşeme, temel ve uygulama koordinasyonu",
        paragraphs: [
          "Zemin üzerindeki endüstriyel beton döşemelerde forklift tekerlek yükleri, raf ayak reaksiyonları, makine yükleri, derz düzeni ve zemin altı tabakalarının özellikleri önemlidir. Döşeme kalınlığı ve donatı düzeni, yükün türüne ve zemin desteğine göre belirlenmelidir. Derz yerleri, kapı eşikleri, kanal ve çukur boşlukları ile makine ankrajları döşeme projesiyle koordine edilmelidir.",
          "Fabrika projelerinde geoteknik, mimari, mekanik, elektrik, proses ve yangın disiplinlerinden gelen girdiler bir arada değerlendirilmelidir. Temel aplikasyonları, ankraj bulonları, gömülü plakalar, kanal boşlukları ve ekipman rezervasyonları imalat öncesinde netleştirilmelidir. Uygulama paftaları ve saha revizyonları kontrollü biçimde yönetilmelidir."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-temel-sistemleri", "betonarme-analiz-modeli", "betonarme-deprem-tasarimi"]
  },
  {
    slug: "betonarme-depo-lojistik-yapi-statik-projesi",
    title: "Betonarme Depo ve Lojistik Yapı Statik Projesi: Raf, Döşeme ve Yükleme Alanları",
    description: "Betonarme depo ve lojistik tesislerde raf sistemleri, yüksek istif, forklift yükleri, zemin döşemesi, rampa ve yükleme alanlarının tasarımını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme depo ve lojistik yapı statik projesi, depolama kapasitesi ve malzeme hareketinin oluşturduğu yüklerin güvenli biçimde taşınmasını amaçlar. Raf sistemleri, yüksek istif, forklift trafiği, yükleme rampaları, sevkiyat alanları, asma katlar ve zemin döşemesi tasarımın temel girdileridir. Depo yapısında taşıyıcı sistem ile operasyon düzeni birlikte ele alınmalı; kullanım değişikliklerinin doğuracağı yükler de proje kapsamı içinde tanımlanmalıdır.",
    sections: [
      {
        heading: "Depolama düzeni ve raf yüklerinin tanımlanması",
        paragraphs: [
          "Depo tasarımında raf tipi, kat sayısı, raf yüksekliği, ayak aralıkları ve depolanacak ürünlerin ağırlıkları proje başlangıcında belirlenmelidir. Raf ayak reaksiyonları çoğu zaman küçük alanlara etkiyen yoğun yükler oluşturur. Bu nedenle yalnızca toplam depo yüküne bakmak yeterli değildir; noktasal reaksiyonların döşeme ve temel sistemine etkisi ayrı olarak incelenmelidir.",
          "Yüksek raf sistemlerinde raf üreticisinin verdiği düşey ve yatay reaksiyonlar, ankraj düzeni ve olası darbe etkileri tasarım girdisi olarak kullanılmalıdır. Rafların binaya bağlanıp bağlanmayacağı, deprem davranışı ve yangın veya işletme gereksinimleriyle birlikte netleştirilmelidir. Raf düzenindeki değişikliklerin taşıyıcı sisteme etkisi kullanım sınırlarında açıklanmalıdır."
        ]
      },
      {
        heading: "Zemin üzerindeki beton döşeme tasarımı",
        paragraphs: [
          "Depo ve lojistik tesislerde zemin döşemesi, forklift ve istif ekipmanlarının tekerlek yüklerini, raf ayak reaksiyonlarını ve depolanan malzeme etkilerini karşılar. Döşeme tasarımı; beton kalitesi, kalınlık, donatı veya lifli beton yaklaşımı, zemin altı tabakalarının rijitliği ve derz düzeni birlikte değerlendirilerek yapılmalıdır. Yüklerin tekrarlı olması ve tekerlek temas alanları yerel gerilme kontrollerini önemli hale getirir.",
          "Derzler, döşeme panellerinin boyutları, kapı eşikleri, drenaj kanalları, servis çukurları ve yükleme rampalarıyla uyumlu yerleştirilmelidir. Zemin oturması veya alt temel tabakasındaki yetersizlikler döşeme çatlaklarını ve kot farklılıklarını artırabilir. Bu nedenle geoteknik veriler ile zemin döşemesi tasarımı arasında doğrudan koordinasyon kurulmalıdır."
        ]
      },
      {
        heading: "Yükleme rampaları ve lojistik dolaşım alanları",
        paragraphs: [
          "Tır yanaşma alanları, yükleme rampaları ve araç manevra bölgeleri farklı kotlarda ve farklı yük koşullarında tasarlanabilir. Rampa plakları, istinat duvarları, kenar kirişleri ve araç çarpma riski bulunan elemanlar proje özelinde değerlendirilmelidir. Araç tekerlek yükleri, frenleme ve manevra etkileri ile zemin koşulları birlikte dikkate alınmalıdır.",
          "Yükleme kapılarının genişliği, rampa kotu, dock leveller ekipmanları ve drenaj düzeni taşıyıcı elemanların yerleşimini etkiler. Bu nedenle mimari, mekanik ve operasyon yerleşimi statik proje ile eş zamanlı koordine edilmelidir. Sonradan açılan kapılar veya genişletilen boşluklar kolon, perde ve kiriş düzenini zayıflatabilir."
        ]
      },
      {
        heading: "Ana taşıyıcı sistem ve deprem tasarımı",
        paragraphs: [
          "Depo binalarında yüksek net iç hacim, geniş açıklık ve sınırlı kolon ihtiyacı taşıyıcı sistem seçiminde belirleyicidir. Betonarme çerçeve, perde veya karma sistem alternatifleri yapı yüksekliği, açıklıklar, deprem etkileri, raf düzeni ve işletme gereksinimleriyle birlikte değerlendirilir. Raf sistemlerinin ana bina taşıyıcısından bağımsız veya bağlantılı olması, deprem davranışı bakımından açıkça tanımlanmalıdır.",
          "Analiz modelinde çatı ve döşeme diyaframları, kütle dağılımı, yatay yük aktarımı, mesnet koşulları ve rijitlik değişimleri kontrol edilmelidir. Kat ötelemeleri, burulma, ikinci mertebe etkileri ve düşey taşıyıcı elemanların dayanımları birlikte incelenir. Yüksek rafların oluşturduğu etkiler, raf üreticisi verileri ve ilgili tasarım esasları üzerinden ayrıca değerlendirilmelidir."
        ]
      },
      {
        heading: "Asma katlar, ofis bölümleri ve kullanım değişiklikleri",
        paragraphs: [
          "Lojistik tesislerde ofis, personel alanı, bakım bölümü veya asma katlar bulunabilir. Bu bölümlerin kullanım yükleri ve ana depo alanından farklı olan taşıyıcı düzenleri projede ayrı tanımlanmalıdır. Asma kat kolonlarının zemine veya ana taşıyıcı sisteme aktaracağı etkiler, temel ve döşeme tasarımına dahil edilmelidir.",
          "Depolama yoğunluğunun artırılması, rafların yükseltilmesi veya farklı ürün gruplarına geçilmesi tasarım yüklerini değiştirebilir. Statik proje, esas alınan kullanım senaryosunu ve sınırlarını açıkça belirtmelidir. Kapasite artışı veya kullanım değişikliği öncesinde mevcut döşeme ve taşıyıcı sistemin yeniden değerlendirilmesi gerekir."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-temel-sistemleri", "betonarme-dosme-sistemleri", "betonarme-analiz-modeli"]
  },
  {
    slug: "betonarme-otopark-statik-projesi",
    title: "Betonarme Otopark Statik Projesi: Katlı ve Yer Altı Otopark Tasarımı",
    description: "Betonarme otopark projelerinde araç yükleri, kolon aksları, rampalar, döşeme açıklıkları, zımbalama, istinat ve su yalıtımı koordinasyonunu inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme otopark statik projesi, araç dolaşımını ve park kapasitesini sağlayan mimari düzenin güvenli bir taşıyıcı sisteme dönüştürülmesini kapsar. Kolon aksları, park modülleri, manevra alanları, rampalar, kat yükseklikleri ve yer altı katlarında zemin etkileri tasarım kararlarını belirler. Otopark yapılarında döşeme ve kolon yerleşimi, araç geometrisi kadar yük aktarımı, deprem davranışı ve dayanıklılık koşullarıyla birlikte ele alınmalıdır.",
    sections: [
      {
        heading: "Park modülü ve kolon akslarının koordinasyonu",
        paragraphs: [
          "Otopark planında park yeri genişlikleri, araç manevra alanları, dolaşım koridorları ve rampalar belirli geometrik gereksinimler oluşturur. Kolonların park alanına veya araç kapı açılımına denk gelmemesi istenir; ancak kolon akslarının seyrekleştirilmesi daha büyük döşeme açıklıkları ve kiriş talepleri doğurabilir. Mimari modül ile taşıyıcı sistem aksları birlikte optimize edilmelidir.",
          "Katlar arasında rampaların, çekirdeklerin ve teknik hacimlerin konumu değişiyorsa düşey süreklilik ayrıca incelenmelidir. Kolonların aktarılması veya büyük transfer elemanları kullanılması, üst ve alt katlardaki kuvvet dağılımını etkiler. Bu kararlar analiz modeli ve temel tasarımıyla birlikte değerlendirilmelidir."
        ]
      },
      {
        heading: "Araç yükleri ve döşeme davranışı",
        paragraphs: [
          "Otopark döşemelerinde araçların oluşturduğu hareketli yükler, tekerlek etkileri, bölme ve kaplama ağırlıkları ile kullanım koşulları tasarım girdisidir. Döşeme sistemi seçilirken açıklık, mesnet düzeni, sehim, çatlak ve titreşim koşulları incelenmelidir. Kirişsiz döşeme çözümlerinde kolon çevresindeki zımbalama güvenliği, kolon başlığı veya kalınlaştırma gibi seçeneklerle birlikte değerlendirilir.",
          "Araç trafiğinin tekrarlı olması, rampalarda ve dönüş bölgelerinde yerel etkileri artırabilir. Döşeme boşlukları, drenaj kanalları, tesisat geçişleri ve derzler donatı düzeniyle koordine edilmelidir. Beton örtüsü, su ve klorür etkilerine maruz kalabilecek yüzeylerde dayanıklılık koşullarıyla birlikte ele alınmalıdır."
        ]
      },
      {
        heading: "Rampalar ve düşey dolaşım",
        paragraphs: [
          "Otopark rampaları düz, eğrisel veya ara sahanlıklı olarak tasarlanabilir. Rampa geometrisi, eğim, geçiş bölgeleri ve bağlantı kirişleri hem araç konforu hem de taşıyıcı sistem açısından önemlidir. Rampanın döşeme ve kirişlere bağlantısı, farklı kotlarda oluşan kuvvet aktarımı ve yerel mesnet koşulları statik hesapta doğru temsil edilmelidir.",
          "Rampa kenarlarında araç güvenliği için kullanılan parapet ve bariyerlerin yükleri, rampanın taşıyıcı elemanlarına aktarılır. Merdiven ve asansör çekirdekleri, yangın kaçış düzeni ve tesisat şaftları mimari proje ile koordineli olmalıdır. Otoparkta görüş ve dolaşım gereksinimleri kolon ve perde yerleşimiyle birlikte çözülmelidir."
        ]
      },
      {
        heading: "Yer altı otoparklarında zemin ve su etkileri",
        paragraphs: [
          "Yer altı otoparklarında çevre perdeleri, zemin itkisi, yeraltı suyu basıncı ve komşu yapıların temel koşulları tasarımın önemli girdileridir. Bodrum çevre duvarları, döşemeler ve temel sistemi; kazı aşamasındaki geçici durumlar ve tamamlanmış yapıdaki kalıcı etkiler dikkate alınarak değerlendirilmelidir. Gerekli durumlarda iksa sistemi tasarımı, ana yapı temel ve bodrum çözümüyle koordineli yürütülmelidir.",
          "Su yalıtımı, drenaj, derzler ve beton dayanıklılığı taşıyıcı sistem detaylarıyla birlikte ele alınmalıdır. Yüzer döşeme veya temel tabanında kaldırma etkisi oluşabilecek durumlarda yeraltı suyu seviyesi ve hidrostatik basınçlar geoteknik veriler üzerinden incelenmelidir. Komşu yapıların oturma ve deplasman hassasiyetleri kazı ve temel tasarımını etkileyebilir."
        ]
      },
      {
        heading: "Deprem tasarımı ve uygulama detayları",
        paragraphs: [
          "Katlı otoparklarda açık cepheler, geniş döşeme boşlukları, rampalar ve değişken kat geometrileri yatay yük aktarımını etkileyebilir. Perde ve çerçeve düzeni, diyafram sürekliliği, burulma davranışı ve kat ötelemeleri analiz kapsamında kontrol edilmelidir. Rampaların ana taşıyıcı sisteme bağlantısı ve farklı kotlarda oluşturduğu etkiler modelde temsil edilmelidir.",
          "Uygulama paftalarında kolon-perde aplikasyonları, kiriş ve döşeme donatıları, rampa kesitleri, çevre perde detayları, temel donatıları ve su yalıtımıyla ilişkili birleşimler açıkça gösterilmelidir. Otopark işletmesinde sonradan yapılacak tesisat geçişleri veya yeni boşluklar taşıyıcı elemanlara zarar vermeyecek şekilde önceden planlanmalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-temel-sistemleri", "betonarme-dosme-sistemleri", "betonarme-deprem-tasarimi"]
  }
];
