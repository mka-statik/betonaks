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
  },

  {
    slug: "betonarme-atolye-statik-projesi",
    title: "Betonarme Atölye Statik Projesi: Üretim, Bakım ve Servis Alanları",
    description: "Betonarme atölye projelerinde çalışma alanları, ekipman yükleri, servis çukurları, asma katlar, titreşim ve taşıyıcı sistem kararlarını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme atölye statik projesi; bakım, onarım, imalat ve servis faaliyetlerinin yürütüldüğü çalışma alanlarında ekipman ve kullanım yüklerinin taşıyıcı sisteme güvenli aktarılmasını amaçlar. Atölyenin faaliyet türü, makine yerleşimi, araç girişleri, servis kanalları, depolama alanları ve varsa kaldırma ekipmanları tasarım girdilerini belirler. Atölye yapısı, küçük ölçekli olsa dahi kullanımına özgü yükler ve operasyon düzeni dikkate alınarak projelendirilmelidir.",
    sections: [
      {
        heading: "Atölye faaliyetinin ve ekipman yerleşiminin tanımlanması",
        paragraphs: [
          "Atölye projelerinde öncelikle yapılacak işin niteliği belirlenmelidir. Metal işleme, araç bakım, marangozluk, montaj veya genel bakım faaliyetlerinin her biri farklı makine, tezgâh, depolama ve dolaşım gereksinimleri doğurur. Ekipmanların ağırlıkları, mesnet noktaları, çalışma sırasında oluşturduğu etkiler ve bakım alanları proje girdisi olarak alınmalıdır.",
          "Makine yerleşimindeki değişiklikler döşeme yüklerini ve servis boşluklarını etkileyebilir. Bu nedenle proje başlangıcında sabit ekipmanlar ile ileride taşınabilecek ekipmanlar ayrıştırılmalı, tasarım kabulleri ve kullanım sınırları açıkça belirtilmelidir. Ağır tezgâhlar ve noktasal mesnet reaksiyonları, genel yayılı yüklerden ayrı olarak kontrol edilmelidir."
        ]
      },
      {
        heading: "Açıklıklar, kolon aksları ve net çalışma yüksekliği",
        paragraphs: [
          "Atölyelerde geniş ve kesintisiz çalışma alanı ihtiyacı kolon akslarını ve kiriş düzenini belirler. Araç girişleri, büyük kapılar, malzeme taşıma güzergâhları ve tezgâh yerleşimi kolonların konumunu sınırlayabilir. Kolon aralıkları büyütüldüğünde kiriş ve döşeme talepleri artacağından taşıyıcı sistem alternatifleri açıklık, kat yüksekliği, deformasyon ve maliyet bakımından karşılaştırılmalıdır.",
          "Net çalışma yüksekliği, havalandırma kanalları, aydınlatma, kaldırma ekipmanları ve servis tesisatlarıyla birlikte değerlendirilmelidir. Kiriş alt kotları ve tesisat güzergâhları mimari kesitlerde çakışmayacak şekilde koordine edilmeli; taşıyıcı elemanlarda sonradan delik açılmasına ihtiyaç bırakılmamalıdır."
        ]
      },
      {
        heading: "Servis çukurları, kanallar ve döşeme yükleri",
        paragraphs: [
          "Araç bakım veya makine servisi yapılan atölyelerde döşeme içinde kanal, çukur, bakım platformu ve drenaj hattı bulunabilir. Bu boşluklar döşemenin sürekliliğini ve donatı düzenini etkiler. Çukur çevresindeki kirişleme, kenar donatısı, su yalıtımı ve araç yüklerinin aktarımı proje aşamasında çözülmelidir.",
          "Döşeme tasarımında tekerlek yükleri, makine ayak reaksiyonları, depolanan malzemeler ve tekrarlı kullanım etkileri birlikte değerlendirilir. Alt temel ve zemin koşulları, döşemenin deformasyon ve çatlak davranışını etkilediğinden geoteknik verilerle koordinasyon kurulmalıdır."
        ]
      },
      {
        heading: "Titreşim, kaldırma ekipmanı ve özel etkiler",
        paragraphs: [
          "Darbeli veya dönen makineler çalışma sırasında titreşim oluşturabilir. Hassas ekipmanlarda üretici verileri, çalışma frekansı, dinamik kuvvetler ve izin verilen titreşim düzeyleri incelenmelidir. Makine temeli ile bina döşemesi arasındaki bağlantı, ekipman türüne ve titreşim aktarımının sınırlandırılması ihtiyacına göre tasarlanmalıdır.",
          "Atölyede monoray, caraskal veya benzeri kaldırma ekipmanı bulunuyorsa kaldırma kapasitesi, mesnet reaksiyonları, yatay etkiler ve bağlantı detayları tasarım girdisi olmalıdır. Bu ekipmanların kiriş, kolon ve temele aktardığı kuvvetler taşıyıcı sistemin tamamında kontrol edilmelidir."
        ]
      },
      {
        heading: "Deprem tasarımı ve uygulama koordinasyonu",
        paragraphs: [
          "Atölye yapısında geniş kapı açıklıkları, tek katlı yüksek hacimler, ara katlar veya farklı rijitlikte bölümler bulunabilir. Taşıyıcı sistemin iki doğrultudaki yatay davranışı, burulma, kat ötelemeleri ve düşey sürekliliği analiz kapsamında incelenmelidir. Ekipman platformları ve asma katlar ana taşıyıcı sisteme getirdikleri ek etkilerle birlikte değerlendirilmelidir.",
          "Statik paftalar; makine kaideleri, ankrajlar, servis çukurları, döşeme derzleri, gömülü plakalar ve tesisat boşluklarıyla koordine edilmelidir. Ekipman yerleşimindeki revizyonlar statik projeye işlenmeden sahada uygulanmamalıdır."
        ]
      }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-statik-proje-sureci", "betonarme-temel-sistemleri", "betonarme-dosme-sistemleri"]
  },
  {
    slug: "betonarme-tarimsal-yapi-statik-projesi",
    title: "Betonarme Tarımsal Yapı Statik Projesi: Ahır, Depolama ve Üretim Tesisleri",
    description: "Betonarme tarımsal yapılarda ahır, yem deposu, ürün işleme alanı, silo çevresi, nem, kimyasal etki ve temel tasarımı koşullarını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme tarımsal yapı statik projesi; hayvancılık, ürün depolama, işleme ve tarımsal işletme faaliyetlerinin gerektirdiği yapıların taşıyıcı sistem tasarımını kapsar. Ahır, yem deposu, ürün işleme alanı, gübre ve sıvı depolama bölümleri farklı yük, nem ve çevresel etkilere maruz kalabilir. Tasarımda kullanım senaryosu, hijyen ve temizlik koşulları, zemin özellikleri ve malzeme dayanıklılığı birlikte değerlendirilmelidir.",
    sections: [
      {
        heading: "Tarımsal işletme işlevlerinin ve yüklerin belirlenmesi",
        paragraphs: [
          "Tarımsal yapılarda ilk adım, yapının hangi faaliyete hizmet edeceğini ve bölümlerin nasıl kullanılacağını belirlemektir. Hayvan barınakları, yem depoları, ürün sınıflandırma alanları, soğuk depolar ve makine parkları farklı hareketli yükler ve ekipman ihtiyaçları doğurur. Depolanan ürünlerin istif yüksekliği, makine ağırlıkları ve servis araçlarının hareketi tasarım girdilerine dahil edilmelidir.",
          "Silo, su deposu veya büyük yem haznesi gibi özel ekipmanlar yoğun ve belirli noktalarda toplanan yükler oluşturabilir. Üretici verileri, dolu ve boş çalışma durumları, mesnet reaksiyonları ve bağlantı koşulları tasarım öncesinde temin edilmelidir. Gelecekteki kapasite artışları da kullanım senaryosu içinde tanımlanmalıdır."
        ]
      },
      {
        heading: "Nem, yıkama ve çevresel dayanıklılık koşulları",
        paragraphs: [
          "Hayvancılık ve tarımsal üretim yapılarında yüksek nem, düzenli yıkama, organik atıklar ve bazı kimyasal maddeler betonarme elemanların dayanıklılık koşullarını etkileyebilir. Beton sınıfı, pas payı, çatlak kontrolü, yüzey koruması ve su yalıtımı maruz kalma koşullarına göre belirlenmelidir. Drenaj ve eğim detayları, suyun taşıyıcı elemanlarda birikmesini önleyecek şekilde çözülmelidir.",
          "Gübre çukurları, sıvı depolama bölümleri ve yıkama alanlarında sıvı basıncı, sızdırmazlık ve kimyasal etki tasarımın parçasıdır. Bu bölümlerin çevre duvarları ve taban plakları dolu-boş durumlar ile olası dış zemin etkileri bakımından değerlendirilmelidir. Derz ve birleşim detayları yapısal süreklilik ve sızdırmazlık gereksinimlerini birlikte karşılamalıdır."
        ]
      },
      {
        heading: "Geniş açıklıklar, havalandırma ve çatı sistemi",
        paragraphs: [
          "Ahır ve tarımsal depolarda iç mekânın bölünmeden kullanılabilmesi için geniş açıklıklar istenebilir. Kolon aralıkları, çatı taşıyıcı düzeni, kapı açıklıkları ve ekipman güzergâhları birlikte planlanmalıdır. Betonarme çerçeve veya karma taşıyıcı çözümler, açıklık ve yük koşullarına göre değerlendirilirken çatı yükleri ve yatay sistem davranışı da hesaba katılmalıdır.",
          "Doğal havalandırma açıklıkları, ışıklıklar ve çatı üstü ekipmanlar taşıyıcı sistemde boşluk ve ek yük oluşturabilir. Bu açıklıkların çevresindeki kiriş ve döşeme detayları projede gösterilmeli; güneş paneli, fan veya benzeri ekipmanların yükleri önceden tanımlanmalıdır."
        ]
      },
      {
        heading: "Temel ve zemin koşullarının değerlendirilmesi",
        paragraphs: [
          "Tarımsal tesisler çoğu zaman yerleşim alanı dışında veya farklı zemin koşullarına sahip arazilerde inşa edilir. Geoteknik etüt; zemin tabakalarını, yeraltı suyunu, taşıma gücünü ve oturma davranışını ortaya koymalıdır. Temel sistemi, üst yapı yükleri ile zemin koşulları birlikte değerlendirilerek seçilmeli; makine ve silo temelleri gerekiyorsa ayrı olarak incelenmelidir.",
          "Sıvı depoları ve çukurlarda hidrostatik basınç, boş durumdaki dış zemin itkisi ve kaldırma etkisi gibi farklı yük durumları dikkate alınmalıdır. Temel ve perde birleşimleri, sızdırmazlık detayları ve zeminle temas eden yüzeylerin dayanıklılığı birlikte tasarlanmalıdır."
        ]
      },
      {
        heading: "Uygulama ve işletme değişiklikleri",
        paragraphs: [
          "Tarımsal işletmelerde ekipman, depolama kapasitesi ve üretim biçimi zaman içinde değişebilir. Statik proje, esas alınan kullanım yüklerini ve yapı elemanlarına müdahale sınırlarını açıkça belirtmelidir. Yeni makine, silo veya depo bölümü eklenmesi mevcut döşeme ve temellerin kapasitesini etkileyebileceğinden önceden mühendislik değerlendirmesi yapılmalıdır.",
          "Uygulama paftalarında temel, çevre duvarı, döşeme, çatı mesnetleri, makine kaideleri, sıvı tutucu bölümler ve su yalıtımıyla ilişkili detaylar koordineli hazırlanmalıdır. Beton dökümü, derz uygulaması ve donatı yerleşimi maruz kalma koşullarına uygun kalite kontrolle yürütülmelidir."
        ]
      }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-temel-sistemleri", "betonarme-donati-detaylari"]
  },
  {
    slug: "betonarme-egitim-yapisi-statik-projesi",
    title: "Betonarme Eğitim Yapısı Statik Projesi: Okul ve Öğretim Binası Tasarımı",
    description: "Betonarme okul ve eğitim yapılarında sınıf modülleri, koridorlar, merdivenler, çok amaçlı salonlar, deprem davranışı ve taşıyıcı sistem tasarımını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme eğitim yapısı statik projesi; sınıflar, koridorlar, merdivenler, laboratuvarlar, çok amaçlı salonlar ve ortak kullanım alanlarının güvenli bir taşıyıcı sistem içinde çözülmesini gerektirir. Eğitim binalarında kullanıcı yoğunluğu, tekrarlanan mekân modülleri, geniş toplanma alanları ve farklı işlevlere sahip bölümler mimari ve statik koordinasyonu önemli hale getirir. Tasarım, ilgili mevzuat ve proje özelindeki kullanım koşulları esas alınarak yürütülmelidir.",
    sections: [
      {
        heading: "Eğitim işlevlerinin taşıyıcı sisteme etkisi",
        paragraphs: [
          "Okul projelerinde sınıf ölçüleri, koridor genişlikleri, merdiven ve asansör çekirdekleri, laboratuvarlar ve ortak alanlar taşıyıcı aks düzenini belirler. Sınıf modüllerinin tekrarlanması kolon ve kiriş düzeninde süreklilik sağlayabilir; ancak çok amaçlı salon, yemekhane veya spor alanı gibi büyük hacimler farklı açıklık çözümleri gerektirebilir. Bu alanların geçişleri ve taşıyıcı sistem bağlantıları erken tasarım aşamasında ele alınmalıdır.",
          "Laboratuvar ve atölye gibi özel kullanım alanlarında cihaz, tezgâh ve depolama yükleri standart sınıf alanlarından farklı olabilir. Bu bölümlerin yükleri ve tesisat gereksinimleri proje girdisi olarak alınmalı; döşeme ve kiriş tasarımı buna göre kontrol edilmelidir. Kullanım değişikliği ihtimali varsa esas alınan yükler ve sınırlar dokümante edilmelidir."
        ]
      },
      {
        heading: "Kat planı, merdiven ve dolaşım çekirdekleri",
        paragraphs: [
          "Koridorlar ve merdivenler eğitim yapılarında yoğun kullanılan dolaşım alanlarıdır. Merdiven kolları, sahanlıklar, asansör boşlukları ve düşey tesisat şaftları döşeme sürekliliğini etkiler. Bu elemanların taşıyıcı sisteme bağlantısı, döşeme boşluklarının çevre donatısı ve kiriş yerleşimi mimari planlarla birlikte çözülmelidir.",
          "Katlar arasında farklılaşan planlar, çekirdeklerin yer değiştirmesi veya büyük boşluklar düşey taşıyıcı sürekliliğini etkileyebilir. Kolon ve perdelerin temele kadar devamlılığı, transfer gerektiren bölgeler ve rijitlik değişimleri üç boyutlu modelde doğru temsil edilmelidir."
        ]
      },
      {
        heading: "Çok amaçlı salonlar ve geniş açıklıklar",
        paragraphs: [
          "Konferans, tören veya etkinlik salonlarında kolonların azaltılması ve görüş alanının korunması için geniş açıklıklar gerekebilir. Bu alanlarda kiriş, döşeme veya farklı taşıyıcı çözümler açıklık ve kullanım yüklerine göre değerlendirilmelidir. Sehim, titreşim ve bağlantı detayları, salonun akustik ve mimari gereksinimleriyle birlikte ele alınmalıdır.",
          "Spor salonu veya kapalı etkinlik alanı gibi yüksek hacimli bölümlerde çatı taşıyıcı düzeni, ekipman asma yükleri ve bakım erişimi de tasarım girdisidir. Aydınlatma, ses sistemi, havalandırma ve diğer asılı ekipmanların yükleri önceden tanımlanmalı; çatı ve ana taşıyıcı sisteme bağlantıları projede gösterilmelidir."
        ]
      },
      {
        heading: "Deprem davranışı ve yapısal düzen",
        paragraphs: [
          "Eğitim yapılarında kullanıcı yoğunluğu ve yapının işlevi nedeniyle taşıyıcı sistemin deprem davranışı özel önem taşır. Kütle ve rijitlik dağılımı, burulma, kat ötelemeleri, düşey düzensizlikler ve ikinci mertebe etkileri ilgili yönetmelik esaslarına göre incelenmelidir. Büyük salon boşlukları, açık zemin katlar ve farklı kat yükseklikleri sistem davranışına etkileri bakımından değerlendirilmelidir.",
          "Perde ve çerçeve düzeni, iki ana doğrultuda yeterli rijitlik ve dayanım sağlayacak biçimde seçilmelidir. Döşeme diyaframının sürekliliği, merdiven ve çekirdek bağlantıları ile düşey taşıyıcı elemanların temele aktarımı birlikte kontrol edilmelidir. Analiz sonuçları mühendislik kontrolleriyle doğrulanmalıdır."
        ]
      },
      {
        heading: "Temel, uygulama ve disiplin koordinasyonu",
        paragraphs: [
          "Temel sistemi, zemin etüdü ve üst yapı yükleri dikkate alınarak belirlenir. Laboratuvar, arşiv, çok amaçlı salon veya teknik hacimlerden gelen farklı yükler temel reaksiyonlarını etkileyebilir. Toplam ve farklı oturma, temel-zemin etkileşimi ve komşu yapı koşulları tasarım kapsamında değerlendirilmelidir.",
          "Mimari, mekanik, elektrik, akustik ve yangın projeleriyle koordinasyon; şaft, kanal, ekipman kaidesi, asma tavan ve döşeme boşluklarının taşıyıcı sisteme etkisini önceden çözmeyi sağlar. Uygulama paftalarında kalıp, donatı, merdiven, temel ve özel açıklık detayları açıkça gösterilmelidir."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-deprem-tasarimi", "betonarme-tasiyici-sistemler", "betonarme-dosme-sistemleri"]
  },
  {
    slug: "betonarme-saglik-yapisi-statik-projesi",
    title: "Betonarme Sağlık Yapısı Statik Projesi: Hastane ve Klinik Tasarımı",
    description: "Betonarme hastane ve klinik projelerinde ağır cihaz yükleri, tesisat yoğunluğu, esnek plan, titreşim, yedek sistemler ve taşıyıcı sistem koordinasyonunu inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme sağlık yapısı statik projesi; poliklinik, klinik, laboratuvar, görüntüleme, yataklı servis ve teknik hacimlerin farklı yapısal gereksinimlerini birlikte ele alır. Sağlık yapılarında ağır cihazlar, yoğun mekanik ve elektrik tesisatı, değişebilen bölüm düzenleri ve işletmenin kesintisiz sürmesi ihtiyacı taşıyıcı sistem kararlarını etkiler. Proje, ilgili kullanım senaryoları ve ekipman verileri netleştirilerek disiplinler arası koordinasyonla hazırlanmalıdır.",
    sections: [
      {
        heading: "Fonksiyon şeması ve teknik ekipman yükleri",
        paragraphs: [
          "Sağlık yapılarında görüntüleme odaları, laboratuvarlar, ameliyathaneler, yataklı servisler ve teknik hacimler farklı yük ve tesisat koşullarına sahiptir. Ağır tıbbi cihazların ağırlıkları, mesnet reaksiyonları, kurulum alanları ve üretici tarafından belirtilen titreşim koşulları proje girdisi olarak alınmalıdır. Cihazların yerleşimi belirlenmeden döşeme ve kiriş tasarımının tamamlanması uygun değildir.",
          "Teknik hacimlerde jeneratör, klima santrali, su depoları ve diğer mekanik ekipmanlar yoğun yükler oluşturabilir. Bu yüklerin döşeme, kiriş, kolon ve temel sistemine aktarımı kontrol edilmeli; ekipman kaideleri ve ankraj detayları ilgili disiplinlerle koordine edilmelidir."
        ]
      },
      {
        heading: "Esnek plan ve tesisat sürekliliği",
        paragraphs: [
          "Sağlık yapılarında bölüm ihtiyaçları zaman içinde değişebilir. Muayene odaları, servis alanları veya laboratuvarların yeniden düzenlenmesi ihtimali, taşıyıcı sistemin ve tesisat şaftlarının planlanmasında dikkate alınmalıdır. Bununla birlikte esnek kullanım, taşıyıcı elemanların gelişigüzel kaldırılabileceği veya kesilebileceği anlamına gelmez; değişiklik sınırları proje dokümantasyonunda tanımlanmalıdır.",
          "Mekanik ve elektrik tesisatının yoğunluğu nedeniyle döşeme boşlukları, şaftlar, kanal geçişleri ve asma tavan kotları erken aşamada belirlenmelidir. Büyük tesisat geçişleri kiriş ve döşeme donatısını etkileyebileceğinden taşıyıcı elemanlarda sonradan delik açılmasını önleyecek koordinasyon yapılmalıdır."
        ]
      },
      {
        heading: "Titreşim ve servis verilebilirlik",
        paragraphs: [
          "Hassas görüntüleme ve laboratuvar cihazları, çevredeki titreşimlerden etkilenebilir. Bu tür alanlarda cihaz üreticisinin belirttiği titreşim sınırları, cihazın çalışma koşulları ve komşu mekanik ekipmanların etkileri incelenmelidir. Gerekli görülen durumlarda döşeme rijitliği, açıklıklar, mesnet düzeni ve ekipman temelleri özel olarak değerlendirilir.",
          "Döşeme sehimleri ve titreşimleri yalnızca taşıma gücü açısından değil, cihazların doğru çalışması ve mekânın kullanım koşulları açısından da önemlidir. Tasarım kabulleri cihaz verileri ve işletme gereksinimleriyle birlikte doğrulanmalıdır."
        ]
      },
      {
        heading: "Deprem performansı ve yapısal süreklilik",
        paragraphs: [
          "Sağlık yapılarında taşıyıcı sistemin deprem etkisindeki dayanım ve deformasyon davranışı, yapının işlevi ve kullanım hedefleriyle birlikte değerlendirilmelidir. Kütle ve rijitlik dağılımı, burulma, kat ötelemeleri, düşey süreksizlikler ve ikinci mertebe etkileri analiz kapsamında kontrol edilmelidir. Büyük teknik boşluklar ve farklı işlevdeki katlar sistem davranışına etkileri bakımından incelenmelidir.",
          "Perde ve çerçeve sistemlerinin yerleşimi, yatay yüklerin temele güvenli aktarımını sağlayacak biçimde düzenlenmelidir. Döşeme diyaframları, çekirdekler, merdivenler ve düşey taşıyıcı elemanların bağlantıları bir bütün olarak ele alınmalıdır. Model sonuçları, yük yolu ve deformasyon davranışı açısından mühendislik kontrollerinden geçirilmelidir."
        ]
      },
      {
        heading: "Temel, teknik hacimler ve uygulama dokümantasyonu",
        paragraphs: [
          "Temel tasarımı, zemin etüdü ile üst yapıdan ve ağır ekipmanlardan gelen yükler dikkate alınarak yapılmalıdır. Jeneratör, su deposu ve benzeri ekipmanların temele etkileri; titreşim, oturma ve bakım koşullarıyla birlikte değerlendirilir. Yer altı teknik hacimleri varsa zemin itkisi, yeraltı suyu ve su yalıtımı detayları da projeye dahil edilmelidir.",
          "Statik paftalar, mimari ve tesisat projeleriyle uyumlu olmalı; cihaz kaideleri, ankrajlar, döşeme boşlukları, şaftlar ve rezervasyonlar açıkça gösterilmelidir. Uygulama sırasında ekipman değişikliği veya bölüm düzeni revizyonu olduğunda taşıyıcı sisteme etkisi kontrol edilmeden sahada değişiklik yapılmamalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-analiz-modeli", "betonarme-deprem-tasarimi", "betonarme-dosme-sistemleri"]
  },
  {
    slug: "betonarme-spor-sosyal-yapi-statik-projesi",
    title: "Betonarme Spor ve Sosyal Tesis Statik Projesi: Salon, Tribün ve Ortak Alanlar",
    description: "Betonarme spor ve sosyal tesislerde geniş açıklık, tribün yükleri, kalabalık kullanımı, titreşim, havuz ve çatı taşıyıcı sistem kararlarını inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme spor ve sosyal tesis statik projesi; spor salonu, tribün, çok amaçlı salon, yüzme havuzu ve ortak kullanım alanlarının farklı taşıyıcı sistem gereksinimlerini kapsar. Geniş açıklıklar, yoğun kullanıcı yükleri, hareketli ekipmanlar, tribün düzeni ve yüksek hacimli mekânlar statik tasarımın temel girdileridir. Yapı geometrisi, kullanım senaryosu ve işletme koşulları birlikte değerlendirilerek güvenli ve uygulanabilir bir sistem kurulmalıdır.",
    sections: [
      {
        heading: "Spor ve sosyal kullanım senaryolarının belirlenmesi",
        paragraphs: [
          "Tesisin kapalı spor salonu, fitness alanı, çok amaçlı etkinlik mekânı, tribünlü salon veya sosyal merkez olarak kullanılması taşıyıcı sistem kararlarını değiştirir. Kullanıcı yoğunluğu, hareketli ekipmanlar, sahne veya platform düzeni ve depolama alanları proje başlangıcında tanımlanmalıdır. Birden fazla işlevin aynı yapıda bulunması halinde her alanın yük ve açıklık gereksinimleri ayrı değerlendirilmelidir.",
          "Spor alanlarında zeminin düz ve engelsiz olması istenebilir; bu durum kolon yerleşimi ve açıklıkların büyümesine yol açabilir. Taşıyıcı sistem alternatifleri, kiriş yüksekliği, döşeme davranışı, çatı açıklığı ve mimari hacim gereksinimleriyle birlikte karşılaştırılmalıdır."
        ]
      },
      {
        heading: "Geniş açıklıklar ve çatı taşıyıcı sistemi",
        paragraphs: [
          "Spor salonları ve çok amaçlı hacimlerde iç mekânı kolonsuz geçmek için geniş açıklıklı çatı çözümleri gerekebilir. Betonarme kiriş, plak veya karma taşıyıcı seçenekler; açıklık, yapı yüksekliği, yükler, deformasyon ve imalat koşullarına göre değerlendirilir. Çatı kaplaması, yalıtım, kar ve rüzgâr etkileri ile bakım yükleri ilgili tasarım esaslarına göre tanımlanmalıdır.",
          "Aydınlatma, skor tabelası, ses sistemi, havalandırma ve hareketli spor ekipmanlarının asılı yükleri çatı sistemine aktarılabilir. Bu ekipmanların ağırlıkları, mesnet noktaları ve bakım koşulları proje aşamasında belirlenmelidir. Sonradan eklenen askı ve platformların ana taşıyıcı sisteme etkisi ayrıca kontrol edilmelidir."
        ]
      },
      {
        heading: "Tribünler, kalabalık yükleri ve titreşim",
        paragraphs: [
          "Tribünlü yapılarda oturma düzeni, basamak geometrisi, dolaşım alanları ve kullanıcı yoğunluğu taşıyıcı sistem tasarımını etkiler. Tribün elemanları ve bunların mesnetleri, ilgili hareketli yükler ve yatay etkiler altında değerlendirilmelidir. Tribünlerin ana taşıyıcı sisteme bağlantısı ve yüklerin kolon, perde ve temele aktarımı açık biçimde tanımlanmalıdır.",
          "Ritmik hareket, toplu kullanım veya etkinlik kaynaklı dinamik etkiler bazı salonlarda titreşim ve servis verilebilirlik kontrollerini önemli hale getirebilir. Döşeme açıklıkları, rijitlik, doğal titreşim özellikleri ve kullanım koşulları birlikte değerlendirilmelidir. Gerekli tasarım kabulleri ilgili standart ve proje verilerine dayandırılmalıdır."
        ]
      },
      {
        heading: "Havuz ve ıslak hacimlerin özel tasarımı",
        paragraphs: [
          "Yüzme havuzu, su deposu, duş ve ıslak hacimler yapıya önemli su yükleri ve sızdırmazlık gereksinimleri getirir. Havuz tabanı ve çevre duvarları dolu ve boş durumlar, su basıncı, zemin itkisi ve olası kaldırma etkileri bakımından değerlendirilmelidir. Betonarme kesitlerin çatlak kontrolü ve su yalıtımı detayları birlikte tasarlanmalıdır.",
          "Havuz makine dairesi, filtre ekipmanları ve su tesisatı için ayrılan teknik alanların yükleri ve döşeme boşlukları proje başında belirlenmelidir. Su kaçaklarının taşıyıcı elemanlara ve komşu mekânlara etkisini azaltacak derz, kaplama ve drenaj detayları mimari ve mekanik projelerle koordine edilmelidir."
        ]
      },
      {
        heading: "Deprem tasarımı ve uygulama detayları",
        paragraphs: [
          "Spor ve sosyal tesislerde yüksek hacimli salonlar, tribünler, asma katlar ve farklı kat yükseklikleri taşıyıcı sistemin kütle ve rijitlik dağılımını etkileyebilir. Perde ve çerçeve düzeni, burulma, kat ötelemeleri, diyafram davranışı ve ikinci mertebe etkileri analiz kapsamında kontrol edilmelidir. Büyük açıklıklı bölümlerin ana taşıyıcı sisteme bağlantısı doğru modellenmelidir.",
          "Uygulama paftalarında tribün kesitleri, çatı mesnetleri, ekipman ankrajları, havuz detayları, merdivenler ve temel bağlantıları açıkça gösterilmelidir. Mimari, mekanik, elektrik ve akustik gereksinimlerin taşıyıcı sistemle çakışmaması için koordinasyon ve revizyon takibi birlikte yürütülmelidir."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-tasiyici-sistemler", "betonarme-deprem-tasarimi", "betonarme-temel-sistemleri"]
  },
  {
    slug: "betonarme-kamu-hizmet-yapisi-statik-projesi",
    title: "Betonarme Kamu Hizmet Yapısı Statik Projesi: İdari ve Toplum Kullanım Binaları",
    description: "Betonarme kamu yapılarında idari birimler, arşivler, toplantı salonları, yoğun kullanıcı alanları ve değişken işlevlerin statik projeye etkisini inceleyin.",
    category: "Yapı Türüne Göre Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Betonarme kamu hizmet yapısı statik projesi; idari binalar, belediye hizmet yapıları, toplum merkezleri ve farklı kamusal işlevlere sahip yapıların taşıyıcı sistem tasarımını kapsar. Bu yapılarda ofis alanları, arşivler, toplantı salonları, vatandaş hizmet birimleri ve ortak kullanım hacimleri farklı yük ve açıklık gereksinimleri oluşturabilir. Tasarım, yapının mevcut işlevini ve öngörülen kullanım değişikliklerini dikkate alan bütüncül bir mühendislik yaklaşımıyla yürütülmelidir.",
    sections: [
      {
        heading: "Kamu yapısının işlevsel bölümlenmesi",
        paragraphs: [
          "İdari ofisler, arşivler, toplantı salonları, bekleme alanları ve hizmet bankoları farklı kullanım yoğunluklarına ve mekânsal gereksinimlere sahiptir. Arşiv ve depolama alanlarında raf ve dosya yükleri, toplantı veya çok amaçlı salonlarda ise daha geniş açıklıklar ve yoğun kullanıcı yükleri gündeme gelebilir. Bu işlevler proje başlangıcında belirlenmeli ve yük kabulleri buna göre tanımlanmalıdır.",
          "Kamu yapılarında zaman içinde birimlerin taşınması veya kullanım biçiminin değişmesi olasıdır. Taşıyıcı sistemin esnekliği ve tesisat şaftlarının düzeni bu ihtiyaca cevap verecek şekilde planlanabilir; ancak kullanım esnekliği taşıyıcı elemanların kaldırılabileceği anlamına gelmez. Projede izin verilen kullanım koşulları açıkça belirtilmelidir."
        ]
      },
      {
        heading: "Açık ofis, toplantı salonu ve arşiv alanları",
        paragraphs: [
          "Açık ofis düzenleri bölme duvarlarının değişmesine imkân tanırken döşeme yükleri, asma tavanlar ve tesisat güzergâhları bakımından koordinasyon gerektirir. Toplantı ve çok amaçlı salonlarda kolonların azaltılması için büyük açıklıklar istenebilir. Kiriş ve döşeme çözümleri sehim, titreşim ve mimari net yükseklik koşullarıyla birlikte değerlendirilmelidir.",
          "Arşiv alanlarında sabit veya hareketli raf sistemleri yoğun ve belirli bölgelere etkiyen yükler oluşturabilir. Raf üreticisinin verdiği reaksiyonlar ve kullanım senaryosu dikkate alınmalı; döşeme, kiriş ve temel sisteminin bu yükleri taşıyabildiği kontrol edilmelidir. Arşiv yerleşimindeki değişiklikler mevcut kapasite sınırlarını aşmamalıdır."
        ]
      },
      {
        heading: "Taşıyıcı sistem ve deprem davranışı",
        paragraphs: [
          "Kamu binalarında farklı kat işlevleri, büyük salonlar, açık giriş holleri ve cephe düzenleri kütle ve rijitlik dağılımını değiştirebilir. Kolon ve perdelerin iki ana doğrultuda dengeli yerleşimi, düşey süreklilik, burulma ve kat ötelemeleri analiz kapsamında incelenmelidir. Transfer gerektiren bölgeler ve büyük döşeme boşlukları sistem davranışına etkileriyle birlikte modellenmelidir.",
          "Deprem tasarımında taşıyıcı sistemin dayanım ve süneklik koşulları ilgili mevzuata göre kontrol edilir. Döşeme diyaframlarının yatay kuvvetleri düşey taşıyıcılara aktarabilmesi, merdiven ve çekirdek bağlantıları ile temel reaksiyonları birlikte değerlendirilmelidir. Analiz sonuçları yük yolu, deformasyon şekli ve eleman kapasiteleri bakımından doğrulanmalıdır."
        ]
      },
      {
        heading: "Temel ve teknik hacimlerin tasarımı",
        paragraphs: [
          "Temel sistemi, geoteknik etüt raporu ve üst yapı yükleri dikkate alınarak belirlenir. Arşiv, toplantı salonu, teknik hacim ve ağır ekipman alanlarından gelen farklı yükler temel tabanındaki gerilme dağılımını etkileyebilir. Taşıma gücü, toplam ve farklı oturma, yeraltı suyu ve komşu yapı koşulları birlikte incelenmelidir.",
          "Jeneratör, su deposu, elektrik odası ve mekanik ekipman alanları için kaide ve ankraj ihtiyaçları proje girdisi olmalıdır. Bodrum kat bulunuyorsa çevre perdeleri, zemin itkisi, su yalıtımı ve kazı koşulları ana yapı temel tasarımıyla koordine edilmelidir."
        ]
      },
      {
        heading: "Uygulama paftaları ve disiplin koordinasyonu",
        paragraphs: [
          "Kamu yapısı statik projesinde kalıp ve donatı paftaları, kolon-perde aplikasyonları, merdivenler, temel detayları, büyük açıklıklar ve ekipman kaideleri açık biçimde gösterilmelidir. Mimari, mekanik, elektrik, yangın ve erişilebilirlik düzenlemeleriyle taşıyıcı sistem arasında koordinasyon sağlanmalıdır.",
          "İhale, uygulama ve işletme aşamalarında oluşabilecek revizyonlar kontrollü olarak projeye işlenmelidir. Taşıyıcı elemanlarda kesme, delme veya kesit değişikliği gibi müdahaleler, yetkin mühendislik değerlendirmesi ve gerekli proje revizyonu olmadan uygulanmamalıdır."
        ]
      }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-tasiyici-sistemler", "betonarme-deprem-tasarimi", "betonarme-temel-sistemleri"]
  },
,

  {
    slug: "bursa-nilufer-betonarme-statik-proje",
    title: "Nilüfer Betonarme Statik Proje: Konut, Ticari Yapı ve Sanayi Tesisleri",
    description: "Nilüfer'de betonarme statik proje ve taşıyıcı sistem tasarımı; konut, ticari yapı, fabrika, atölye ve mevcut bina değerlendirme süreçleri.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Nilüfer, Bursa'nın konut, ticaret ve sanayi kullanımlarının bir arada bulunduğu ilçelerinden biridir. İlçede Bursa Organize Sanayi Bölgesi, Nilüfer Organize Sanayi Bölgesi, Hasanağa Organize Sanayi Bölgesi, Kayapa Organize Sanayi Bölgesi ve Bursa Deri İhtisas ve Karma Organize Sanayi Bölgesi gibi farklı üretim alanları bulunur. Bu çeşitlilik, betonarme statik proje çalışmalarında tek tip bir çözüm yerine yapının kullanımına, açıklıklarına, ekipman yüklerine, zemin verilerine ve mimari gereksinimlerine göre tasarım yapılmasını gerektirir.",
    sections: [
      {
        heading: "Nilüfer'de betonarme proje ihtiyacının yapı türüne göre değerlendirilmesi",
        paragraphs: [
          "Nilüfer'de konut, apartman, villa, ofis, mağaza, showroom, depo ve üretim yapıları farklı taşıyıcı sistem ihtiyaçları doğurur. Konut projelerinde kat planı, otopark veya ticari zemin kat, merdiven-asansör çekirdeği ve tesisat boşlukları öne çıkarken; ticari yapılarda açık plan, geniş vitrin açıklıkları ve değişebilen kullanım düzenleri belirleyici olabilir. Statik proje, yapının yalnızca mevcut mimari çizimine göre değil, öngörülen kullanım senaryosu ve yük aktarım düzenine göre hazırlanmalıdır.",
          "Yeni yapı tasarımında ilk adım, mimari ve geoteknik verilerin birlikte incelenmesidir. Aks düzeni, kat yükseklikleri, açıklıklar, malzeme kabulleri, zemin etüt raporu ve deprem tasarım girdileri netleştirilmeden taşıyıcı sistem kararı kesinleştirilmemelidir. Her parselin plan koşulları ve zemin özellikleri kendi verileri üzerinden değerlendirilmelidir; ilçe genelindeki bilgiler belirli bir parselin zemin veya imar koşulunu tek başına tanımlamaz."
        ]
      },
      {
        heading: "Sanayi alanlarında fabrika, atölye ve üretim tesisi tasarımı",
        paragraphs: [
          "Nilüfer'deki organize sanayi alanlarında otomotiv, makine, metal, kimya ve farklı imalat kollarına yönelik tesisler bulunur. Bu yapılarda üretim hattı yerleşimi, makine mesnet reaksiyonları, ağır hizmet döşemeleri, ekipman platformları, servis kanalları ve varsa kaldırma sistemleri statik proje girdileri arasında yer alır. Bursa OSB ve Nilüfer OSB gibi alanlarda üretim yapısının sektörü kadar makine parkının gerçek yükleri ve işletme düzeni de tasarımı belirler.",
          "Fabrika ve atölyelerde geniş açıklık ihtiyacı, kolon akslarını ve kiriş düzenini etkiler. Ağır makineler veya tekrarlı dinamik etkiler söz konusuysa yalnızca genel bina yükleriyle yetinilmemeli; üretici verileri, çalışma koşulları ve mesnet kuvvetleri incelenmelidir. Makine temelleri, zemin döşemeleri ve ana taşıyıcı sistem arasındaki etkileşim proje özelinde çözülmelidir."
        ]
      },
      {
        heading: "Konut, villa ve ticari yapılarda taşıyıcı sistem kararları",
        paragraphs: [
          "Konut ve villa projelerinde mimari esneklik, geniş salon açıklıkları, balkon ve konsollar, bodrum katlar, teraslar ve farklı kat kotları taşıyıcı sistem düzenini etkileyebilir. Kolon ve perde yerleşimi, döşeme sistemi ve temel çözümü birlikte değerlendirilmelidir. Özellikle açık zemin kat, büyük cephe boşlukları veya katlar arasında değişen planlar varsa düşey süreklilik ve rijitlik dağılımı analiz aşamasında kontrol edilmelidir.",
          "Ofis, mağaza ve showroom gibi ticari yapılarda açık plan ihtiyacı, vitrin açıklıkları, asma katlar, bölme duvarları ve tesisat yoğunluğu öne çıkar. Kiriş ve döşeme tasarımında dayanımın yanında sehim, çatlak ve titreşim koşulları da dikkate alınmalıdır. Sonradan değişebilecek kiracı düzeni için kullanım yükleri ve taşıyıcı sisteme müdahale sınırları proje dokümantasyonunda açıkça belirtilmelidir."
        ]
      },
      {
        heading: "Mevcut betonarme binalarda inceleme ve performans değerlendirmesi",
        paragraphs: [
          "Nilüfer'deki mevcut konut, ticari veya sanayi yapılarında kullanım değişikliği, ilave kat talebi, hasar gözlemi, tadilat veya güçlendirme ihtiyacı ortaya çıkabilir. Bu tür çalışmalarda önce yapının mevcut durumu belirlenmeli; mevcut projeler, rölöve, malzeme bilgileri, donatı tespiti, hasarlar ve geçmiş müdahaleler birlikte değerlendirilmelidir. Yeni yapı tasarımında kullanılan varsayımlar mevcut binaya doğrudan aktarılmamalıdır.",
          "Performans analizi, yapının mevcut verileri ve hedeflenen değerlendirme yöntemi üzerinden yürütülür. Analiz sonuçlarına göre güçlendirme gereksinimi oluşursa kolon veya kiriş mantolama, perde ilavesi, çelik veya FRP gibi müdahaleler bütün taşıyıcı sistem üzerindeki etkileriyle incelenmelidir. Yalnızca tek bir elemanın güçlendirilmesi, yapı genelinde yeterli performans sağlandığını tek başına göstermez."
        ]
      },
      {
        heading: "Nilüfer'de statik proje için gerekli teknik veriler",
        paragraphs: [
          "Proje başlangıcında güncel mimari çizimler, yapı kullanım amacı, kat ve kesit bilgileri, açıklıklar, malzeme kabulleri ve varsa mevcut taşıyıcı sisteme ait belgeler temin edilmelidir. Yeni yapılarda geoteknik etüt raporu, parsel ve plan bilgileri, kotlar ve çevre yapı koşulları tasarım girdileri arasındadır. Sanayi tesislerinde makine listesi, ekipman yükleri, üretim yerleşimi, vinç veya kaldırma sistemi verileri ayrıca istenir.",
          "İmar durumu, plan notları, ruhsat koşulları ve parsel bazındaki resmi bilgiler ilgili yetkili kurumlardan doğrulanmalıdır. Bu sayfa ilçe ölçeğinde genel mühendislik çerçevesi sunar; belirli bir parsel için zemin sınıfı, temel tipi, yapılaşma hakkı veya izin koşulu belirlemez. Tasarım kararları proje özelindeki belgeler ve yürürlükteki mevzuatla oluşturulur."
        ]
      },
      {
        heading: "MKA Statik Proje Ofisi ile Nilüfer'de mühendislik çalışmaları",
        paragraphs: [
          "MKA Statik Proje Ofisi, Nilüfer ve Bursa genelinde betonarme yapıların statik proje ve taşıyıcı sistem tasarımı, mevcut bina performans analizi ve güçlendirme değerlendirmesi kapsamında mühendislik çalışmaları yürütür. Proje kapsamı; yapının kullanımına, mimari ve geoteknik verilerine, mevcut durumuna ve işverenin teknik ihtiyaçlarına göre belirlenir.",
          "İlk değerlendirme için mimari proje veya mevcut yapı belgeleri, yapı türü ve planlanan çalışma kapsamı paylaşılabilir. Teknik inceleme sonrasında gerekli proje girdileri ve izlenecek mühendislik adımları netleştirilir."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – Bursa Organize Sanayi Bölgeleri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" },
      { label: "Nilüfer Belediyesi – İlçedeki sanayi bölgelerine ilişkin bilgilendirme", url: "https://www.nilufer.bel.tr/haber/baskan-sadi-ozdemir-sanayicilerle-ortak-akil-toplantisinda-bulustu" }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-konut-statik-projesi", "betonarme-villa-statik-projesi", "betonarme-ticari-yapi-statik-projesi", "betonarme-fabrika-statik-projesi", "mevcut-betonarme-bina-performans-analizi"]
  },
,

  {
    slug: "bursa-osmangazi-betonarme-statik-proje",
    title: "Osmangazi Betonarme Statik Proje: Konut, Ticari Yapı ve Demirtaş Sanayi Bölgesi",
    description: "Osmangazi'de betonarme statik proje; konut, ticari yapı, Demirtaş sanayi tesisleri, tekstil yapıları ve mevcut bina performans değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Osmangazi, Bursa'nın yoğun kentsel kullanımları ile üretim ve ticaret alanlarının bir arada bulunduğu ilçelerindendir. Demirtaş Organize Sanayi Bölgesi ve tekstil odaklı TOSAB gibi sanayi alanları, ilçedeki yapı ihtiyaçlarının yalnızca konut ve ticari binalarla sınırlı olmadığını gösterir. Betonarme statik proje çalışmaları; yapının işlevine, mevcut veya planlanan taşıyıcı sistemine, kullanım yüklerine ve parsel bazındaki teknik verilere göre ele alınmalıdır.",
    sections: [
      {
        heading: "Osmangazi'de yapı türüne göre statik proje ihtiyaçları",
        paragraphs: [
          "İlçede konut, apartman, ticari birim, ofis, depo ve üretim tesisi gibi farklı yapı türleri için taşıyıcı sistem tasarımı gerekebilir. Konut yapılarında kat düzeni, otopark, zemin kat kullanımı ve düşey taşıyıcı sürekliliği öne çıkarken; ticari yapılarda açık plan, vitrin boşlukları, asma katlar ve değişken kullanım yükleri önem kazanır. Her yapı türü için aynı kolon-perde düzeninin kullanılması doğru bir yaklaşım değildir.",
          "Yeni proje hazırlığında mimari planlar, yapı kullanım amacı, kat yükseklikleri, açıklıklar, geoteknik etüt raporu ve ilgili resmi plan verileri birlikte incelenmelidir. Parsel bazında zemin koşulları veya imar hükümleri ilçe genellemesiyle belirlenemez; ilgili belgeler proje başlangıcında doğrulanmalıdır."
        ]
      },
      {
        heading: "Demirtaş sanayi çevresinde fabrika ve üretim yapıları",
        paragraphs: [
          "Demirtaş Organize Sanayi Bölgesi, Osmangazi'de yer alan önemli üretim alanlarından biridir. Bursa Yatırım Destek Ofisi kayıtlarında bölgede tekstil, makine ve metal sektörlerinin yoğunlaştığı belirtilir. Bu tür tesislerde üretim makineleri, ekipman platformları, ağır hizmet döşemeleri, malzeme depolama ve varsa kaldırma sistemleri statik proje girdilerini oluşturur.",
          "Makine yükleri yalnızca toplam ağırlık olarak değerlendirilmemelidir. Mesnet reaksiyonları, çalışma sırasında oluşan dinamik etkiler, ankrajlar ve bakım alanları üretici verileri üzerinden incelenmelidir. Geniş açıklık ve yüksek net iç hacim ihtiyacı kolon akslarını etkiler; taşıyıcı sistem alternatifleri açıklık, rijitlik, deformasyon ve imalat koşullarıyla birlikte karşılaştırılmalıdır."
        ]
      },
      {
        heading: "Tekstil ve ticari yapılarda döşeme ve tesisat koordinasyonu",
        paragraphs: [
          "Tekstil ve benzeri üretim yapılarında makine yerleşimi, proses hatları, depolama ve tesisat güzergâhları döşeme ve kiriş düzenini etkileyebilir. Boyahane veya kimyasal işlem içeren alanlarda ekipman yükleri, sıvı tutucu bölümler, drenaj ve malzeme dayanıklılığı proje özelinde değerlendirilmelidir. Çevresel etki sınıfı ve koruma önlemleri gerçek maruz kalma koşullarına göre belirlenmelidir.",
          "Ticari ve ofis yapılarında ise bölme duvarlarının değişebilirliği, mekanik cihazlar, asma tavanlar ve döşeme boşlukları taşıyıcı sistemle koordine edilmelidir. Tesisat geçişleri için kiriş veya döşemede sonradan kesme ve delme ihtiyacı doğmaması amacıyla mimari, mekanik ve elektrik projeleri birlikte incelenmelidir."
        ]
      },
      {
        heading: "Mevcut betonarme yapıların performans analizi",
        paragraphs: [
          "Mevcut binalarda kullanım değişikliği, tadilat, ilave yük, hasar gözlemi veya güçlendirme ihtiyacı ortaya çıkabilir. Bu çalışmalarda mevcut projeler, rölöve, malzeme özellikleri, donatı tespiti, hasar durumu ve geçmiş müdahaleler bir arada değerlendirilmelidir. Yapının fiili durumu belirlenmeden yalnızca eski proje paftalarına dayanarak performans sonucu çıkarılmamalıdır.",
          "Performans analizi sonucunda güçlendirme gerekirse mantolama, perde ilavesi, çelik veya FRP çözümleri bütün taşıyıcı sistem üzerindeki etkileriyle değerlendirilir. Müdahalenin temel, birleşim ve komşu elemanlara etkisi de kontrol edilmelidir."
        ]
      },
      {
        heading: "Osmangazi'de proje hazırlığı ve gerekli belgeler",
        paragraphs: [
          "Yeni yapılar için güncel mimari proje, geoteknik etüt raporu, yapı kullanım amacı, kat ve kesit bilgileri, malzeme kabulleri ve parselin resmi plan verileri gerekir. Sanayi yapılarında bunlara ek olarak makine listesi, ekipman reaksiyonları, proses yerleşimi ve varsa vinç veya kaldırma sistemi bilgileri temin edilmelidir.",
          "MKA Statik Proje Ofisi, Bursa genelinde betonarme statik proje, taşıyıcı sistem tasarımı, mevcut yapı performans analizi ve güçlendirme değerlendirmesi kapsamında mühendislik çalışmaları yürütür. Proje kapsamı, yapı türü ve teknik belgeler incelendikten sonra belirlenir."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – Organize Sanayi Bölgeleri ve sektör bilgileri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-fabrika-statik-projesi", "betonarme-ticari-yapi-statik-projesi", "mevcut-betonarme-bina-performans-analizi"]
  },
  {
    slug: "bursa-yildirim-betonarme-statik-proje",
    title: "Yıldırım Betonarme Statik Proje: Atölye, Tekstil ve Kentsel Yapılar",
    description: "Yıldırım'da betonarme statik proje; küçük sanayi, oto atölyeleri, tekstil ve hazır giyim üretimi, ticari yapılar ve konut binaları için mühendislik yaklaşımı.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Yıldırım ilçesinde konut ve ticari yapıların yanında oto sanatkârları, makine ve parça üretimi, tekstil, mobilya ve hazır giyim faaliyetleri de bulunur. Bu çeşitlilik, betonarme statik proje çalışmalarında atölye, küçük üretim tesisi, depo, mağaza ve çok katlı konut gibi farklı yapı türlerinin ayrı ihtiyaçlarla değerlendirilmesini gerektirir. Taşıyıcı sistem tasarımı, yapının gerçek kullanımına ve proje verilerine göre oluşturulmalıdır.",
    sections: [
      {
        heading: "Yıldırım'da küçük sanayi ve atölye yapılarının tasarımı",
        paragraphs: [
          "Yıldırım Belediyesi tarafından yayımlanan ilçe ekonomisi bilgilerinde Oto Sanatkarları Küçük Sanayi Sitesi, karoser, otomobil ve makine parçası üretimi ile mobilya ve tekstil faaliyetleri öne çıkarılır. Bu tür çalışma alanlarında araç girişleri, servis çukurları, tezgâh ve makine yükleri, depolama düzeni ve kaldırma ekipmanları statik proje girdileri arasında yer alır.",
          "Atölye yapılarında kolon aralıkları ve net çalışma yüksekliği, üretim akışını engellemeyecek şekilde planlanırken taşıyıcı sistem rijitliği ve düşey yük yolu korunmalıdır. Makine mesnet reaksiyonları ve dinamik etkiler üretici verileriyle belirlenmeli; ağır ekipmanlar için döşeme veya ayrı makine temeli seçenekleri değerlendirilmelidir."
        ]
      },
      {
        heading: "Tekstil, hazır giyim ve mobilya üretim alanları",
        paragraphs: [
          "Tekstil ve hazır giyim üretiminde kesim, dikim, paketleme, depolama ve sevkiyat alanları farklı kullanım düzenlerine sahip olabilir. Üretim makineleri, raflar, ara katlar ve tesisat sistemleri döşeme yüklerini ve boşluk yerleşimini etkiler. Mobilya ve ahşap işleme alanlarında ise malzeme stokları, makineler ve taşıma güzergâhları tasarım girdisi olarak dikkate alınmalıdır.",
          "Üretim alanlarının sonradan büyütülmesi veya farklı makine yerleşimine geçilmesi planlanıyorsa esas alınan yükler ve kullanım sınırları proje dokümantasyonunda belirtilmelidir. Taşıyıcı elemanlarda sonradan boşluk açılması veya kolon-kiriş kesitlerine müdahale edilmesi, mühendislik değerlendirmesi olmadan uygulanmamalıdır."
        ]
      },
      {
        heading: "Konut ve ticari binalarda taşıyıcı sistem düzeni",
        paragraphs: [
          "Konut ve ticari yapılarda mimari plan, kat adedi, zemin kat işlevi, otopark, merdiven-asansör çekirdeği ve cephe açıklıkları kolon-perde düzenini etkiler. Özellikle farklı işlevlere sahip zemin katlar, üst katlardan farklı rijitlik oluşturabileceğinden düşey süreklilik ve deprem davranışı analiz kapsamında incelenmelidir.",
          "Döşeme sistemi, açıklıklar ve kullanım yükleri üzerinden seçilmeli; sehim, çatlak, titreşim ve zımbalama kontrolleri yapılmalıdır. Mimari ve tesisat projelerindeki şaftlar, kanallar ve boşluklar taşıyıcı sistemle önceden koordine edilmelidir."
        ]
      },
      {
        heading: "Mevcut binalarda inceleme ve güçlendirme",
        paragraphs: [
          "Mevcut yapıların tadilat, kullanım değişikliği veya güçlendirme ihtiyacında ilk olarak fiili durum belirlenmelidir. Rölöve, mevcut proje, beton ve donatı bilgileri, hasarlar ve geçmiş müdahaleler birlikte incelenmeden taşıyıcı sistem kapasitesi hakkında kesin karar verilmemelidir.",
          "Performans analizi sonrasında gerekli görülürse eleman mantolama, yeni perde, çelik veya FRP müdahaleleri proje özelinde karşılaştırılır. Güçlendirme çözümü, yapının tamamındaki rijitlik ve yük dağılımını değiştirebileceğinden bütün sistem yeniden değerlendirilmelidir."
        ]
      },
      {
        heading: "Yıldırım'da statik proje için teknik girdiler",
        paragraphs: [
          "Proje başlangıcında mimari çizimler, kullanım amacı, kat ve kesit bilgileri, geoteknik etüt raporu, ekipman yükleri ve parselin resmi plan belgeleri toplanmalıdır. Atölye ve üretim yapılarında makine yerleşimi, kaldırma ekipmanları ve servis boşlukları ayrıca tanımlanmalıdır.",
          "İlçe genelindeki faaliyet profili belirli bir parselin zemin, imar veya ruhsat koşulunu göstermez. Bu veriler yetkili kurumlardan ve proje özelindeki belgelerden doğrulanmalı; statik tasarım güncel mevzuat ve mühendislik hesaplarıyla oluşturulmalıdır."
        ]
      }
    ],
    sources: [
      { label: "Yıldırım Belediyesi – Ekonomi ve ilçedeki üretim faaliyetleri", url: "https://www.yildirim.bel.tr/sayfa/ekonomi.html" }
    ],
    related: ["betonarme-statik-proje-sureci", "betonarme-atolye-statik-projesi", "betonarme-fabrika-statik-projesi", "betonarme-konut-statik-projesi"]
  },
  {
    slug: "bursa-gursu-betonarme-statik-proje",
    title: "Gürsu Betonarme Statik Proje: Meyve İşleme, Depolama ve Sanayi Yapıları",
    description: "Gürsu'da betonarme statik proje; gıda ve meyve işleme, soğuk depo, tekstil üretimi, tarımsal tesisler ve konut yapıları için tasarım yaklaşımı.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Gürsu'nun ekonomik yapısında tarımsal üretim ile sanayi faaliyetleri birlikte yer alır. Gürsu Kaymakamlığı bilgileri, ilçede meyve üretimi ve tarımsal depolama faaliyetlerinin yanında Uludağ Organize Sanayi Bölgesi'nde gıda, meyve depolama ve nakliye, tekstil ve farklı imalat kollarının bulunduğunu belirtir. Bu yapı profili, betonarme statik proje çalışmalarında soğuk depo, işleme tesisi, atölye, fabrika ve tarımsal yapıların kendine özgü yüklerinin dikkate alınmasını gerektirir.",
    sections: [
      {
        heading: "Tarımsal üretim ve gıda depolama yapıları",
        paragraphs: [
          "Meyve depolama, sınıflandırma, paketleme ve sevkiyat tesislerinde ürün istifleri, raf sistemleri, soğutma ekipmanları ve forklift trafiği döşeme tasarımını etkiler. Raf ayak reaksiyonları, makine mesnetleri ve zemin üzerindeki tekerlek yükleri ayrı ayrı tanımlanmalıdır. Soğuk oda panelleri, kapı açıklıkları ve tesisat geçişleri de taşıyıcı sistemle koordineli çözülmelidir.",
          "Gıda işleme alanlarında yıkama, drenaj ve nem koşulları betonarme elemanların dayanıklılık detaylarını etkileyebilir. Döşeme eğimleri, kanallar, sıvı tutucu bölümler, derzler ve su yalıtımı mimari ve mekanik projelerle birlikte tasarlanmalıdır. Maruz kalma koşulları proje özelinde belirlenmeli; genel kabuller doğrudan her tesise uygulanmamalıdır."
        ]
      },
      {
        heading: "GÜSAB çevresinde üretim tesisi ve fabrika tasarımı",
        paragraphs: [
          "Gürsu Organize Sanayi Bölgesi'nde meyve suyu, meyve depolama ve nakliye, kumaş ve boya, tekstil, oto yedek parça ve farklı imalat faaliyetleri bulunduğu resmi ilçe kaynaklarında yer alır. Bu üretim çeşitliliği; makine temelleri, ağır hizmet döşemeleri, ekipman platformları, depolama alanları ve tesisat boşluklarının proje özelinde değerlendirilmesini gerektirir.",
          "Üretim tesislerinde taşıyıcı sistem seçimi, net iç yükseklik ve açıklık ihtiyacı ile deprem davranışı birlikte ele alınmalıdır. Makine yükleri, dinamik etkiler, varsa vinç veya kaldırma sistemi reaksiyonları ve gelecekteki hat değişiklikleri proje girdileri olarak tanımlanmalıdır."
        ]
      },
      {
        heading: "Depo, lojistik ve yükleme alanları",
        paragraphs: [
          "Tarımsal ürünlerin ve sanayi girdilerinin depolandığı yapılarda raf düzeni, istif yüksekliği, forklift güzergâhları ve yükleme kapıları döşeme ve kolon yerleşimini etkiler. Depo döşemelerinde yerel tekerlek yükleri, raf ayak reaksiyonları, derz düzeni ve zemin altı tabakalarının özellikleri birlikte incelenmelidir.",
          "Yükleme rampaları ve sevkiyat alanlarında araç yükleri, kot farklılıkları ve drenaj çözümleri taşıyıcı sistemle koordine edilmelidir. Kapı genişletme veya yeni yükleme alanı ekleme gibi değişiklikler kolon, perde ve kiriş düzenini etkileyebileceğinden proje revizyonuyla ele alınmalıdır."
        ]
      },
      {
        heading: "Konut yapıları ve mevcut bina değerlendirmesi",
        paragraphs: [
          "Gürsu'daki konut ve ticari yapı projelerinde mimari plan, kat adedi, zemin kat kullanımı, otopark ve geoteknik veriler taşıyıcı sistem kararlarını belirler. Kolon ve perde yerleşimi, döşeme açıklıkları ve temel sistemi proje özelinde seçilmeli; deprem etkisindeki rijitlik ve deformasyon kontrolleri yapılmalıdır.",
          "Mevcut binalarda tadilat, kullanım değişikliği veya güçlendirme ihtiyacı varsa mevcut taşıyıcı sistemin rölövesi, malzeme özellikleri, donatı bilgileri ve hasar durumu incelenmelidir. Performans analizi sonuçları üzerinden gerekli müdahaleler bütün yapı davranışı dikkate alınarak tasarlanmalıdır."
        ]
      },
      {
        heading: "Gürsu'da statik proje için gerekli girdiler",
        paragraphs: [
          "Yeni yapı projelerinde mimari çizimler, geoteknik etüt raporu, kullanım amacı, kat yükseklikleri, açıklıklar ve resmi parsel bilgileri gerekir. Gıda ve tarımsal tesislerde soğuk oda düzeni, raf yükleri, makine listesi, yıkama alanları ve ürün depolama senaryosu ayrıca temin edilmelidir.",
          "Gürsu genelindeki tarımsal veya sanayi profili, tek bir parselin zemin koşullarını veya yapılaşma haklarını tanımlamaz. İmar planı, plan notları ve zemin verileri ilgili resmi belgelerden doğrulanarak taşıyıcı sistem tasarımına dahil edilmelidir."
        ]
      }
    ],
    sources: [
      { label: "Gürsu Kaymakamlığı – Ekonomi, sanayi ve tarımsal üretim bilgileri", url: "https://www.gursu.gov.tr/ekonomi" },
      { label: "Bursa Yatırım Destek Ofisi – Organize Sanayi Bölgeleri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" }
    ],
    related: ["betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-fabrika-statik-projesi", "betonarme-tarimsal-yapi-statik-projesi", "betonarme-statik-proje-sureci"]
  },
  {
    slug: "bursa-kestel-betonarme-statik-proje",
    title: "Kestel Betonarme Statik Proje: Tekstil, Metal ve Üretim Tesisleri",
    description: "Kestel'de betonarme statik proje; Kestel ve Barakfakih sanayi alanları, tekstil ve metal üretimi, fabrika, atölye ve depo yapıları için mühendislik.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Kestel ilçesinde Kestel Organize Sanayi Bölgesi ve Barakfakih Organize Sanayi Bölgesi gibi üretim alanları bulunur. Bursa Yatırım Destek Ofisi kayıtlarında Kestel OSB için tekstil; Barakfakih OSB için tekstil ve metal sektörleri öne çıkarılır. Bu üretim profili, betonarme statik proje çalışmalarında fabrika, atölye, depo ve yardımcı tesislerin kullanım yükleri ile ekipman gereksinimlerinin doğru tanımlanmasını önemli hale getirir.",
    sections: [
      {
        heading: "Kestel sanayi alanlarında yapı türüne göre proje yaklaşımı",
        paragraphs: [
          "Tekstil ve metal üretim tesislerinde üretim hattı, makine yerleşimi, hammadde depolama, sevkiyat ve bakım alanları taşıyıcı sistem düzenini etkiler. Kolon aksları, net iç yükseklik, geniş kapı açıklıkları ve döşeme yükleri üretim akışına göre planlanmalıdır. Yapının yalnızca mevcut makine düzenine değil, işveren tarafından öngörülen kapasite ve kullanım senaryosuna göre tasarlanması gerekir.",
          "Atölye ve küçük üretim yapılarında servis çukurları, tezgâh kaideleri, ara platformlar ve kaldırma ekipmanları bulunabilir. Bu elemanların ana taşıyıcı sisteme aktardığı kuvvetler, ankraj ve bağlantı detaylarıyla birlikte değerlendirilmelidir."
        ]
      },
      {
        heading: "Tekstil ve metal tesislerinde özel yükler",
        paragraphs: [
          "Tekstil tesislerinde makineler, kumaş depolama, boya veya yıkama prosesleri, havalandırma ve tesisat sistemleri döşeme ve kiriş tasarımını etkileyebilir. Metal üretiminde ise ağır tezgâhlar, presler, malzeme stokları ve taşıma ekipmanları belirli bölgelerde yüksek reaksiyonlar oluşturabilir. Yüklerin konumu ve çalışma biçimi, genel yayılı yük kabullerinden ayrı incelenmelidir.",
          "Dönen veya darbeli makineler için üretici verileri üzerinden dinamik etkiler ve titreşim koşulları değerlendirilmelidir. Makine temeli, zemin döşemesi ve ana bina temeli arasındaki etkileşim, ekipmanın hassasiyeti ve çalışma koşullarına göre çözümlenmelidir."
        ]
      },
      {
        heading: "Depo, yükleme ve lojistik alanları",
        paragraphs: [
          "Üretim tesislerinde hammadde ve mamul depoları, raf sistemleri, forklift yolları ve yükleme rampaları farklı döşeme yükleri oluşturur. Raf ayak reaksiyonları, tekerlek yükleri ve noktasal ekipman etkileri döşeme tasarımında dikkate alınmalıdır. Derzler, drenaj kanalları ve kapı eşikleri yük aktarımını zayıflatmayacak şekilde düzenlenmelidir.",
          "Yükleme alanlarında araç manevrası ve rampa kotları kolon, perde ve temel düzeniyle koordine edilmelidir. Sonradan açılan kapılar veya büyütülen boşluklar taşıyıcı elemanların kapasitesini etkileyebileceğinden değişiklikler proje üzerinden kontrol edilmelidir."
        ]
      },
      {
        heading: "Deprem tasarımı ve taşıyıcı sistem sürekliliği",
        paragraphs: [
          "Sanayi yapılarında tek katlı yüksek hacimler, ara katlar, ağır ekipmanlar ve farklı rijitlikte bölümler bulunabilir. Kütle ve rijitlik dağılımı, burulma, yatay deplasmanlar ve ikinci mertebe etkileri analiz kapsamında incelenmelidir. Üretim ekipmanlarının bina taşıyıcısına bağlanma biçimi ve deprem sırasında oluşturabileceği etkiler proje girdileri arasında tanımlanmalıdır.",
          "Perde ve çerçeve düzeni, iki ana doğrultuda yeterli dayanım ve rijitlik sağlayacak şekilde seçilmelidir. Döşeme diyaframı, çatı düzlemi, kolon ve perdelerin temele bağlantısı birlikte kontrol edilmeli; analiz modeli gerçek mesnet ve bağlantı koşullarını temsil etmelidir."
        ]
      },
      {
        heading: "Kestel'de statik proje için gerekli teknik belgeler",
        paragraphs: [
          "Mimari proje, geoteknik etüt raporu, yapı kullanım amacı, makine listesi, ekipman reaksiyonları, raf yerleşimi ve varsa kaldırma sistemi bilgileri tasarımın temel girdileridir. Mevcut tesislerde eski statik proje, tadilat kayıtları, saha ölçümleri ve hasar bilgileri de incelenmelidir.",
          "Sanayi bölgesi veya mahalle adı, parselin zemin ve imar koşullarını tek başına belirlemez. Plan notları, ruhsat koşulları ve geoteknik veriler ilgili resmi belgeler üzerinden doğrulanmalı; statik tasarım bu verilerle hazırlanmalıdır."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – Kestel ve Barakfakih OSB sektör bilgileri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" },
      { label: "Barakfakih OSB – Firma rehberi", url: "https://bosab.org.tr/firma-rehberi" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-statik-proje-sureci"]
  },
  {
    slug: "bursa-gemlik-betonarme-statik-proje",
    title: "Gemlik Betonarme Statik Proje: Liman, Lojistik ve Endüstriyel Tesisler",
    description: "Gemlik'te betonarme statik proje; liman ve lojistik tesisleri, sanayi yapıları, depolar, üretim tesisleri, konut ve mevcut bina değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Gemlik, liman faaliyetleri, sanayi tesisleri, depolama ve tarımsal üretimin bir arada bulunduğu bir ilçedir. Gemlik Bölge Liman Başkanlığı kayıtlarında Gemport, Borusan, BP, MKS ve Roda gibi liman tesisleri listelenir; ilçenin sanayi ve ticaret yapısı liman bağlantılı lojistik faaliyetlerle birlikte şekillenir. Bu nedenle Gemlik'te betonarme statik proje çalışmaları, konut ve ticari yapılardan ağır hizmet depolarına ve endüstriyel tesislere kadar farklı mühendislik ihtiyaçlarını kapsar.",
    sections: [
      {
        heading: "Liman ve lojistik tesislerinin taşıyıcı sistem ihtiyaçları",
        paragraphs: [
          "Liman bağlantılı depolama ve lojistik yapılarında geniş açıklıklar, yüksek iç hacim, yükleme alanları, araç dolaşımı ve raf sistemleri öne çıkar. Depo döşemelerinde forklift ve raf ayak reaksiyonları, yükleme rampalarında araç yükleri, üst örtü ve ekipmanlarda ise bakım ve işletme yükleri dikkate alınmalıdır. Taşıyıcı sistem, lojistik operasyonun akışını engellemeyecek şekilde planlanırken dayanım ve rijitlik koşulları korunmalıdır.",
          "Liman sahasına hizmet veren kapalı depolar, antrepolar ve yardımcı yapılar farklı yük ve kullanım senaryolarına sahip olabilir. Depolanan ürün, raf düzeni, istif yüksekliği, ekipman ve araç hareketleri proje başlangıcında tanımlanmalıdır. Kullanım değişikliği veya kapasite artışı planlanıyorsa tasarım yükleri ve sınırları açıkça belirlenmelidir."
        ]
      },
      {
        heading: "Endüstriyel tesisler ve özel ekipman temelleri",
        paragraphs: [
          "Gemlik'te liman faaliyetlerinin yanında kimya, gübre, demir-çelik, boru, metal ve gıda üretimi gibi sanayi kolları da bulunur. Bu tür tesislerde makine temelleri, tank ve ekipman kaideleri, boru hatları, platformlar, ağır hizmet döşemeleri ve bakım alanları taşıyıcı sistem tasarımını etkiler. Ekipman üreticilerinin verdiği reaksiyonlar ve işletme koşulları statik proje girdisi olarak temin edilmelidir.",
          "Tank, silo ve benzeri depolama yapılarında dolu-boş durumlar, sıvı veya malzeme basıncı, ankraj ve temel bağlantıları ayrı değerlendirilmelidir. Dinamik çalışan makinelerde titreşim etkileri, temel kütlesi ve zemin etkileşimi proje özelinde incelenmelidir. Kimyasal veya nemli ortamlarda betonarme elemanların dayanıklılık koşulları gerçek maruz kalma verileriyle belirlenmelidir."
        ]
      },
      {
        heading: "Konut, ticari yapı ve mevcut bina değerlendirmesi",
        paragraphs: [
          "Gemlik'te konut, ticari yapı, ofis, küçük üretim ve hizmet yapıları için taşıyıcı sistem tasarımı yapılırken mimari plan, kat adedi, açıklıklar, kullanım yükleri ve zemin etüt raporu birlikte incelenmelidir. Kıyı ilçesi olması, her parsel için aynı zemin veya çevresel etki koşullarının geçerli olduğu anlamına gelmez; parsel verileri ve yapı çevresi ayrıca değerlendirilmelidir.",
          "Mevcut yapılarda performans analizi, tadilat veya güçlendirme ihtiyacı varsa rölöve, malzeme ve donatı bilgileri, hasar durumu ve geçmiş müdahaleler belirlenmelidir. Güçlendirme yöntemi, yalnızca tekil eleman kapasitesine göre değil, tüm taşıyıcı sistemin davranışı ve temel bağlantıları üzerinden seçilmelidir."
        ]
      },
      {
        heading: "Deprem, zemin ve dayanıklılık kontrolleri",
        paragraphs: [
          "Gemlik'teki her yeni yapı için deprem tasarım girdileri ve zemin koşulları ilgili resmi ve teknik belgeler üzerinden belirlenmelidir. Taşıyıcı sistemin kütle ve rijitlik dağılımı, burulma, kat ötelemeleri, ikinci mertebe etkileri ve temel reaksiyonları analiz kapsamında kontrol edilmelidir. Sanayi ve liman tesislerinde ağır ekipmanların deprem sırasında oluşturabileceği etkiler de tasarım kabullerine dahil edilmelidir.",
          "Deniz ve liman çevresindeki yapılarda betonarme dayanıklılığı; gerçek atmosferik maruziyet, su teması, kimyasal etki, işletme koşulları ve bakım stratejisi dikkate alınarak değerlendirilmelidir. Pas payı, beton özellikleri, çatlak kontrolü, yüzey koruması ve su yalıtımı detayları proje koşullarına göre belirlenmelidir."
        ]
      },
      {
        heading: "Gemlik'te statik proje için gerekli teknik veriler",
        paragraphs: [
          "Yeni yapılarda mimari proje, geoteknik etüt raporu, kullanım amacı, kat ve kesit bilgileri, parselin resmi plan verileri ve çevre yapı koşulları gerekir. Liman ve sanayi tesislerinde bunlara ek olarak ekipman listeleri, tank veya makine yükleri, raf ve depolama düzeni, vinç veya kaldırma sistemi reaksiyonları ve lojistik akış bilgileri temin edilmelidir.",
          "MKA Statik Proje Ofisi, Gemlik ve Bursa genelinde betonarme statik proje, taşıyıcı sistem tasarımı, endüstriyel yapı değerlendirmesi ve mevcut bina performans analizi kapsamında mühendislik çalışmaları yürütür. Proje kapsamı, teknik belgeler ve yapının kullanım senaryosu incelendikten sonra belirlenir."
        ]
      }
    ],
    sources: [
      { label: "Gemlik Bölge Liman Başkanlığı – Liman tesisleri", url: "https://gemlikliman.uab.gov.tr/" },
      { label: "Gemlik Belediyesi – 2025–2029 Stratejik Plan, ekonomik durum", url: "https://gemlik.bel.tr/Dosyalar/Raporlar/Stratejik%20Plan%202025-2029.pdf" },
      { label: "Bursa Yatırım Destek Ofisi – Gemlik Özel Endüstri Bölgesi", url: "https://bursainvest.gov.tr/investment-areas/industrial-zones/" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-temel-sistemleri", "betonarme-statik-proje-sureci"]
  },
,

  {
    slug: "bursa-inegol-betonarme-statik-proje",
    title: "İnegöl Betonarme Statik Proje: Mobilya, Ağaç İşleri ve Üretim Tesisleri",
    description: "İnegöl'de betonarme statik proje; mobilya ve ağaç işleri tesisleri, üretim alanları, depolar, showroomlar ve mevcut yapı değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "İnegöl, Bursa'nın mobilya ve ağaç işleri üretiminde öne çıkan ilçelerindendir. İlçede İnegöl Organize Sanayi Bölgesi, İnegöl Mobilya ve Ağaç İşleri İhtisas ve Karma OSB ile Yenice OSB gibi üretim alanları bulunur. Mobilya imalatı, ahşap işleme, makine, metal ve tamamlayıcı üretim faaliyetleri; fabrika, atölye, depo ve showroom yapılarında farklı taşıyıcı sistem ve döşeme gereksinimleri doğurur.",
    sections: [
      {
        heading: "Mobilya üretim tesislerinde statik proje girdileri",
        paragraphs: [
          "Mobilya ve ağaç işleri tesislerinde kesim, işleme, montaj, yüzey hazırlama, paketleme ve depolama alanları farklı ekipman ve yük düzenlerine sahiptir. CNC makineleri, presler, kesim tezgâhları, toz toplama sistemleri, kompresörler ve malzeme stokları proje girdisi olarak tanımlanmalıdır. Makine ağırlıkları, mesnet reaksiyonları ve çalışma sırasında oluşabilecek dinamik etkiler üretici verileriyle değerlendirilmelidir.",
          "Üretim hattının zaman içinde değişmesi veya yeni makine eklenmesi bekleniyorsa tasarımda esas alınan kullanım senaryosu açıkça belirtilmelidir. Ağır makinelerin belirli noktalara aktardığı yükler, genel döşeme yükü kabulü içinde kaybolmamalı; döşeme, kiriş ve temel sistemi bu reaksiyonlar üzerinden ayrıca kontrol edilmelidir."
        ]
      },
      {
        heading: "Geniş açıklık, kolon düzeni ve üretim akışı",
        paragraphs: [
          "Mobilya üretiminde uzun malzeme ve ürünlerin taşınması, geniş kapı açıklıkları ve kesintisiz çalışma alanları kolon yerleşimini etkiler. Kolon aksları üretim akışına göre düzenlenirken taşıyıcı sistemin yatay rijitliği ve düşey yük aktarım sürekliliği korunmalıdır. Daha büyük açıklıklar için kiriş ve döşeme alternatifleri sehim, titreşim, kesit yüksekliği ve imalat koşulları açısından karşılaştırılmalıdır.",
          "Toz toplama kanalları, havalandırma hatları, yangın tesisatı, elektrik tavaları ve makine bağlantıları taşıyıcı elemanlarla çakışmayacak biçimde koordine edilmelidir. Büyük kanal veya kapı boşluklarının sonradan açılması kiriş, perde veya döşeme kapasitesini etkileyebilir; bu nedenle rezervasyonlar proje aşamasında belirlenmelidir."
        ]
      },
      {
        heading: "Depolama, sevkiyat ve showroom yapıları",
        paragraphs: [
          "Mobilya depolarında ürün istifleri, raf sistemleri, forklift trafiği ve sevkiyat alanları zemin döşemesi tasarımını etkiler. Raf ayak reaksiyonları ve tekerlek yükleri yerel etkiler oluşturabilir. Döşeme kalınlığı, donatı düzeni, derz yerleri, zemin altı tabakaları ve yükleme rampaları birlikte değerlendirilmelidir.",
          "Showroom ve satış alanlarında geniş vitrinler, açık plan ve değişebilen iç mekân düzenleri öne çıkar. Cephe açıklıklarının çevresindeki kiriş ve kolonlar, döşeme sehimleri ve asma kat bağlantıları mimari tasarımla uyumlu olmalıdır. Depo ve showroom işlevleri aynı yapıda bulunuyorsa farklı kullanım yükleri alan bazında tanımlanmalıdır."
        ]
      },
      {
        heading: "Deprem tasarımı, temel ve uygulama detayları",
        paragraphs: [
          "Sanayi yapılarında yüksek iç hacim, ara katlar, makine kütleleri ve geniş açıklıklar kütle ve rijitlik dağılımını etkileyebilir. Taşıyıcı sistemin iki ana doğrultudaki davranışı, burulma, kat ötelemeleri, ikinci mertebe etkileri ve temel reaksiyonları analiz kapsamında kontrol edilmelidir. Makine ve platformların deprem sırasında ana yapıya aktardığı etkiler de değerlendirmeye dahil edilmelidir.",
          "Temel sistemi geoteknik etüt raporu ve üst yapı yüklerine göre seçilir. Makine temelleri, ankrajlar, gömülü plakalar ve ekipman kaideleri üretici verileriyle koordine edilmelidir. Uygulama paftalarında temel, kolon, kiriş, döşeme, platform ve özel bağlantı detayları imalata elverişli biçimde gösterilmelidir."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – İnegöl OSB ve mobilya üretim alanları", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" },
      { label: "Bursa Yatırım Destek Ofisi – Mobilya ve Ağaç İşleri sektörü", url: "https://bursainvest.gov.tr/tr/anahtar-sektorler/mobilya-ve-agac-isleri/" },
      { label: "İMOSAB – İnegöl Mobilya ve Ağaç İşleri İhtisas ve Karma OSB", url: "https://www.imosab.org.tr/" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-ticari-yapi-statik-projesi"]
  },
  {
    slug: "bursa-karacabey-betonarme-statik-proje",
    title: "Karacabey Betonarme Statik Proje: TEKNOSAB, Üretim ve Tarımsal Tesisler",
    description: "Karacabey'de betonarme statik proje; TEKNOSAB çevresindeki sanayi yapıları, üretim tesisleri, depolar, tarımsal yapılar ve mevcut bina değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Karacabey'de sanayi ve tarımsal üretim faaliyetleri birlikte değerlendirilmelidir. Bursa Teknoloji Organize Sanayi Bölgesi (TEKNOSAB), Bursa Yatırım Destek Ofisi kayıtlarında Karacabey sınırlarında yer alan ve otomotiv, makine ve metal sektörlerinin yoğunlaştığı bir üretim alanı olarak tanımlanır. İlçede yapılacak betonarme statik proje çalışmaları; fabrika, depo, lojistik yapı ve tarımsal tesislerin kullanımına göre farklı mühendislik girdileri gerektirir.",
    sections: [
      {
        heading: "TEKNOSAB ve endüstriyel yapı projeleri",
        paragraphs: [
          "Teknoloji ve üretim odaklı sanayi yapılarında üretim hattı yerleşimi, makine yükleri, ekipman platformları, bakım alanları ve lojistik dolaşım taşıyıcı sistem tasarımını etkiler. Otomotiv, makine ve metal üretimine yönelik yapılarda ağır ekipmanların mesnet reaksiyonları, zemin döşemesi yükleri ve varsa kaldırma sistemlerinin kuvvetleri proje başlangıcında temin edilmelidir.",
          "Geniş açıklık ve yüksek net iç hacim ihtiyacı kolon akslarını ve kiriş düzenini belirler. Taşıyıcı sistem seçimi, üretim alanındaki kolon kısıtları kadar yatay rijitlik, deprem davranışı, temel koşulları ve imalat uygulanabilirliğiyle birlikte değerlendirilmelidir."
        ]
      },
      {
        heading: "Tarımsal üretim, işleme ve depolama yapıları",
        paragraphs: [
          "Karacabey'de tarımsal faaliyetlere hizmet eden depo, ürün işleme, paketleme ve soğuk muhafaza yapılarında ürün istifleri, raf sistemleri, forklift trafiği ve soğutma ekipmanları tasarım girdisidir. Zemin döşemesi, yükleme rampaları ve depo içi dolaşım alanları bu yüklerin aktarımına uygun biçimde tasarlanmalıdır.",
          "Gıda ve tarımsal ürün işleme alanlarında yıkama, drenaj, nem ve sıcaklık koşulları betonarme elemanların dayanıklılık detaylarını etkileyebilir. Döşeme eğimleri, kanallar, derzler, su yalıtımı ve ekipman kaideleri mimari ve mekanik projelerle koordineli çözülmelidir."
        ]
      },
      {
        heading: "Depo ve lojistik yapılarında döşeme ve temel",
        paragraphs: [
          "Depo yapılarında raf ayak reaksiyonları ve forklift tekerlek yükleri belirli noktalarda yoğunlaşabilir. Tasarımda toplam yayılı yük kadar yerel yük etkileri, derz düzeni, alt temel tabakalarının özellikleri ve olası oturmalar da incelenmelidir. Yükleme kapıları ve rampalar, araçların manevra ve yanaşma koşullarına göre planlanmalıdır.",
          "Temel sistemi, geoteknik etüt raporu ile üst yapı ve ekipman yüklerinin birlikte değerlendirilmesiyle seçilir. Ağır makineler veya depolama ekipmanları için ayrı temel gerekip gerekmediği, zemin koşulları ve titreşim gereksinimleri üzerinden belirlenmelidir."
        ]
      },
      {
        heading: "Deprem tasarımı ve parsel bazında teknik inceleme",
        paragraphs: [
          "Sanayi yapılarında kütle dağılımı, yüksek hacimli bölümler, ara katlar ve ağır ekipmanlar deprem davranışını etkileyebilir. Taşıyıcı sistemin yatay yük aktarımı, burulma, kat ötelemeleri, ikinci mertebe etkileri ve eleman dayanımları analiz kapsamında kontrol edilmelidir. Makine ve raf sistemlerinin ana yapıya bağlantısı tasarım kabullerinde açıkça tanımlanmalıdır.",
          "Karacabey'de bir parselin zemin koşulları, tarımsal niteliği veya yapılaşma hakkı ilçe geneli üzerinden varsayılamaz. Geoteknik rapor, yürürlükteki imar planı, plan notları ve ilgili kurum kararları parsel özelinde doğrulanmalıdır. Statik proje bu resmi ve teknik girdiler esas alınarak hazırlanmalıdır."
        ]
      },
      {
        heading: "Proje belgeleri ve mühendislik hizmeti",
        paragraphs: [
          "Yeni yapı için mimari proje, geoteknik etüt raporu, kullanım amacı, kat ve kesit bilgileri, makine listesi, ekipman yükleri ve lojistik yerleşim planı gerekir. Mevcut tesislerde ise eski projeler, saha ölçümleri, malzeme ve donatı bilgileri, hasar ve tadilat kayıtları incelenmelidir.",
          "MKA Statik Proje Ofisi, Karacabey ve Bursa genelinde betonarme statik proje, endüstriyel yapı taşıyıcı sistem tasarımı ve mevcut bina performans değerlendirmesi kapsamında proje bazlı mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – TEKNOSAB ve Bursa OSB bilgileri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" },
      { label: "OSBÜK – Bursa Teknoloji OSB kayıtları", url: "https://www.osbuk.org.tr/view/osb/osbliste.php" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-tarimsal-yapi-statik-projesi", "betonarme-statik-proje-sureci"]
  },
  {
    slug: "bursa-mustafakemalpasa-betonarme-statik-proje",
    title: "Mustafakemalpaşa Betonarme Statik Proje: Gıda, Kimya ve Mermer Tesisleri",
    description: "Mustafakemalpaşa'da betonarme statik proje; gıda ve kimya üretimi, mermer-doğaltaş tesisleri, depolar, atölyeler ve tarımsal yapılar.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Mustafakemalpaşa'da sanayi faaliyetleri içinde gıda, kimya ve mermer-doğaltaş üretimi öne çıkar. İlçede Mustafakemalpaşa Organize Sanayi Bölgesi ile Mustafakemalpaşa Mermerciler OSB gibi farklı üretim alanları bulunur. Bu yapı profili, betonarme statik proje çalışmalarında fabrika, işleme tesisi, ağır hizmet döşemesi, depo ve yardımcı yapıların kullanım yüklerinin ayrı ayrı tanımlanmasını gerektirir.",
    sections: [
      {
        heading: "Gıda ve kimya üretim tesislerinde proje girdileri",
        paragraphs: [
          "Gıda üretim yapılarında proses hatları, soğuk depolar, yıkama alanları, ürün stokları ve mekanik ekipmanlar taşıyıcı sistem tasarımını etkiler. Makine ağırlıkları, kaide reaksiyonları, sıvı depolama bölümleri ve tesisat boşlukları proje başlangıcında belirlenmelidir. Döşeme eğimleri, drenaj kanalları ve su yalıtımı taşıyıcı sistemle birlikte koordine edilmelidir.",
          "Kimyasal üretim veya depolama alanlarında tank, boru hattı, ekipman platformu ve bakım erişimi gibi özel girdiler bulunabilir. Dolu-boş yük durumları, sıvı basıncı, ankrajlar ve olası çevresel etkiler proje özelinde incelenmelidir. Betonarme dayanıklılık koşulları, gerçek maruz kalma sınıfı ve işletme bilgileri üzerinden belirlenmelidir."
        ]
      },
      {
        heading: "Mermer ve doğaltaş işleme yapılarında ağır yükler",
        paragraphs: [
          "Mermer ve doğaltaş tesislerinde blok ve plaka stokları, kesim makineleri, vinç sistemleri ve ağır taşıma ekipmanları yüksek ve yerel yükler oluşturabilir. Depolama düzeni, blok istif yüksekliği, makine mesnet reaksiyonları ve taşıma güzergâhları tasarım girdisi olarak tanımlanmalıdır. Döşeme ve temel sistemleri bu yüklerin konumuna göre kontrol edilmelidir.",
          "Kesim ve işleme makinelerinde titreşim ve dinamik etkiler oluşabileceğinden üretici verileri incelenmelidir. Makine temeli ile ana bina döşemesi arasındaki etkileşim, ekipmanın çalışma biçimine göre değerlendirilmelidir. Geniş açıklıklar ve kaldırma ekipmanları kolon, kiriş ve bağlantı detaylarını etkiler."
        ]
      },
      {
        heading: "Depo, atölye ve tarımsal yapılar",
        paragraphs: [
          "İlçedeki depo ve atölye yapılarında raf sistemleri, forklift trafiği, malzeme istifleri, servis çukurları ve üretim ekipmanları döşeme tasarımının temel girdileridir. Yükleme rampaları ve araç dolaşım alanları, araç yükleri ve kot farkları dikkate alınarak projelendirilmelidir.",
          "Tarımsal üretime hizmet eden depo ve işleme yapılarında ürün yükleri, nem, yıkama ve drenaj koşulları tasarıma dahil edilmelidir. Zemin döşemesi, alt temel tabakaları ve temel sistemi geoteknik raporla uyumlu olmalıdır."
        ]
      },
      {
        heading: "Deprem davranışı, temel ve uygulama",
        paragraphs: [
          "Endüstriyel yapılarda ağır ekipman, yüksek hacim, ara platformlar ve değişken rijitlik taşıyıcı sistemin deprem davranışını etkileyebilir. İki ana doğrultudaki rijitlik ve dayanım, burulma, deplasmanlar ve ikinci mertebe etkileri analiz kapsamında kontrol edilmelidir. Makine ve ekipmanların deprem sırasında ana yapıya aktardığı kuvvetler de tasarımda dikkate alınmalıdır.",
          "Temel sistemi geoteknik etüt ve üst yapı yükleriyle birlikte belirlenir. Ağır makineler, tanklar ve depolama sistemleri için temel reaksiyonları ve oturma koşulları ayrıca incelenmelidir. Uygulama paftalarında ekipman kaideleri, ankrajlar, gömülü plakalar, derzler ve özel döşeme detayları açıkça gösterilmelidir."
        ]
      },
      {
        heading: "Mustafakemalpaşa'da proje için gerekli belgeler",
        paragraphs: [
          "Mimari proje, geoteknik rapor, kullanım amacı, üretim akışı, makine ve ekipman listeleri, depolama düzeni ve varsa kaldırma sistemi verileri tasarım öncesinde temin edilmelidir. Mevcut yapılarda eski statik proje, saha rölövesi, malzeme ve donatı bilgileri ile hasar kayıtları değerlendirilmelidir.",
          "OSB veya mahalle adı parselin zemin ve imar koşullarını tek başına tanımlamaz. Resmi plan belgeleri, plan notları ve geoteknik veriler ilgili kurum kayıtlarından doğrulanarak statik proje sürecine dahil edilmelidir."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – Mustafakemalpaşa OSB ve Mermerciler OSB", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" },
      { label: "Bursa Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü – Mustafakemalpaşa plan raporu", url: "https://webdosya.csb.gov.tr/db/bursa/duyurular/uip-rapor-20240509091721.pdf" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-tarimsal-yapi-statik-projesi", "betonarme-temel-sistemleri"]
  },
  {
    slug: "bursa-orhangazi-betonarme-statik-proje",
    title: "Orhangazi Betonarme Statik Proje: Çelik, Döküm ve Endüstriyel Tesisler",
    description: "Orhangazi'de betonarme statik proje; çelik ve döküm sanayi tesisleri, makine temelleri, ağır hizmet döşemeleri, depolar ve mevcut yapılar.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Orhangazi'de otomotiv, makine imalatı ve enerji sektörlerine ürün sağlayan çelik ve döküm üretim tesisleri bulunur. Bursa Yatırım Destek Ofisi, ilçedeki Asilçelik ve Döktaş özel endüstri bölgelerini sanayi üretimi kapsamında tanımlar. Bu üretim profili, betonarme statik proje çalışmalarında ağır makine temelleri, ekipman kaideleri, üretim platformları, depolama ve lojistik alanlarının proje özelinde değerlendirilmesini gerektirir.",
    sections: [
      {
        heading: "Çelik ve döküm sanayisine hizmet veren yapıların tasarımı",
        paragraphs: [
          "Çelik ürünleri, döküm parçaları ve makine imalatına yönelik tesislerde üretim ekipmanları, stok alanları, kaldırma sistemleri ve bakım platformları taşıyıcı sistem üzerinde önemli etkiler oluşturabilir. Makine ağırlıkları, mesnet reaksiyonları, sıcak proses ekipmanları ve üretim hattının çalışma koşulları proje girdisi olarak toplanmalıdır.",
          "Geniş açıklık ve yüksek net iç hacim ihtiyacı kolon düzenini belirler. Betonarme çerçeve, perde veya karma sistem alternatifleri; ekipman yerleşimi, yatay rijitlik, deprem davranışı ve imalat gereksinimleriyle birlikte değerlendirilmelidir. Taşıyıcı sistem, üretim hattının gelecekteki değişiklikleri için belirlenen kapasite sınırlarını da dikkate almalıdır."
        ]
      },
      {
        heading: "Makine temelleri, döküm ekipmanları ve titreşim",
        paragraphs: [
          "Döküm ve ağır makine tesislerinde ekipmanların statik ağırlıklarına ek olarak çalışma sırasında oluşan dinamik kuvvetler bulunabilir. Üretici verileri, çalışma frekansları, mesnet kuvvetleri ve ankraj detayları temin edilmelidir. Makine temeli, ortak temel veya döşeme ile bütünleşik çözüm seçenekleri zemin ve titreşim koşullarına göre karşılaştırılmalıdır.",
          "Ağır ekipmanların temel ve zemin üzerindeki etkileri, oturma ve titreşim sınırlarıyla birlikte incelenmelidir. Temel kütlesi, ankraj, grout ve bağlantı detayları ekipman dokümanlarıyla uyumlu olmalıdır. Ana bina temeliyle makine temeli arasındaki etkileşim proje özelinde değerlendirilmelidir."
        ]
      },
      {
        heading: "Depo, platform ve lojistik alanlarının taşıyıcı sistemi",
        paragraphs: [
          "Endüstriyel tesislerde mamul ve hammadde depoları, raf sistemleri, forklift güzergâhları ve yükleme alanları döşeme tasarımını etkiler. Yerel tekerlek yükleri, raf ayak reaksiyonları ve ağır istif yükleri ayrı olarak tanımlanmalıdır. Derzler, drenaj kanalları, kapı eşikleri ve yükleme rampaları döşeme sürekliliğiyle birlikte çözülmelidir.",
          "Bakım platformları, boru ve ekipman taşıyıcıları, servis köprüleri ve ara katlar ana taşıyıcı sisteme ek kuvvet aktarabilir. Bağlantılar ve mesnetler, mevcut kolon ve kiriş kapasiteleriyle uyumlu olmalıdır. Sonradan eklenen platform veya ekipmanlar mevcut yapıda mühendislik incelemesi yapılmadan uygulanmamalıdır."
        ]
      },
      {
        heading: "Deprem tasarımı ve dayanıklılık",
        paragraphs: [
          "Sanayi yapılarında yüksek kütleli ekipmanlar, asimetrik yerleşimler, geniş açıklıklar ve farklı rijitlikte bölümler deprem davranışını etkileyebilir. Taşıyıcı sistemin yatay yük aktarımı, burulma, kat ötelemeleri, ikinci mertebe etkileri ve eleman kapasiteleri analiz kapsamında kontrol edilmelidir. Ekipmanların ana yapıya bağlantısı ve deprem sırasında oluşturabileceği etkiler de değerlendirmeye dahil edilmelidir.",
          "Endüstriyel ortamlarda betonarme dayanıklılığı; nem, kimyasal maddeler, sıcaklık, su teması ve bakım koşullarına göre belirlenmelidir. Pas payı, beton özellikleri, çatlak kontrolü, yüzey koruması ve derz detayları gerçek maruz kalma koşullarına uygun tasarlanmalıdır."
        ]
      },
      {
        heading: "Orhangazi'de statik proje için teknik veriler",
        paragraphs: [
          "Yeni yapı projelerinde mimari çizimler, geoteknik rapor, üretim prosesi, makine ve ekipman listeleri, mesnet reaksiyonları, kaldırma sistemi verileri ve depolama düzeni temin edilmelidir. Mevcut tesislerde eski proje, saha ölçümleri, malzeme ve donatı bilgileri, hasar ve tadilat kayıtları incelenmelidir.",
          "Özel endüstri bölgesi sınırları veya sanayi faaliyetleri belirli bir parselin imar ve zemin koşullarını tek başına açıklamaz. Parsel bazındaki resmi plan belgeleri ve geoteknik veriler doğrulanmalı; taşıyıcı sistem tasarımı bu girdilere göre hazırlanmalıdır."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – Asilçelik ve Döktaş Özel Endüstri Bölgeleri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/endustri-bolgeleri/" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-temel-sistemleri", "betonarme-analiz-modeli"]
  },
  {
    slug: "bursa-yenisehir-betonarme-statik-proje",
    title: "Yenişehir Betonarme Statik Proje: Gıda, Cam ve Tarımsal Tesisler",
    description: "Yenişehir'de betonarme statik proje; gıda ve cam sanayi, tarımsal depolar, üretim tesisleri, lojistik yapılar ve konut projeleri.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Yenişehir'de sanayi ve tarımsal üretim ihtiyaçları birlikte ele alınmalıdır. Bursa Yatırım Destek Ofisi kayıtlarında Yenişehir Organize Sanayi Bölgesi'nde cam ve gıda sektörlerinin öne çıktığı belirtilir. Bu yapı profili; üretim tesisi, ürün işleme ve depolama yapıları, lojistik alanlar ve tarımsal işletmeler için betonarme statik proje çalışmalarında farklı yük ve dayanıklılık koşullarının değerlendirilmesini gerektirir.",
    sections: [
      {
        heading: "Gıda ve cam üretim yapılarında taşıyıcı sistem",
        paragraphs: [
          "Gıda üretim tesislerinde proses hatları, soğuk depolar, yıkama alanları, ürün stokları ve mekanik ekipmanlar statik proje girdileridir. Cam üretimi veya işleme tesislerinde ise ağır makineler, fırın ve ekipman kaideleri, geniş açıklıklar ve bakım platformları gündeme gelebilir. Ekipman ağırlıkları ve mesnet reaksiyonları üretici verileri üzerinden belirlenmelidir.",
          "Yüksek sıcaklık, nem, yıkama veya kimyasal maruziyet bulunan alanlarda betonarme dayanıklılık koşulları gerçek işletme verilerine göre değerlendirilmelidir. Döşeme eğimleri, drenaj, derzler, ekipman kaideleri ve su yalıtımı ilgili disiplinlerle koordine edilmelidir."
        ]
      },
      {
        heading: "Tarımsal depolama ve lojistik tesisleri",
        paragraphs: [
          "Tarımsal ürün depolarında ürün istifleri, raf sistemleri, forklift trafiği ve yükleme alanları döşeme tasarımını etkiler. Raf ayak reaksiyonları, tekerlek yükleri ve yoğun istif etkileri ayrı ayrı incelenmelidir. Soğuk oda veya kontrollü atmosfer bölümleri varsa panel, kapı, ekipman ve tesisat yükleri proje girdisi olarak alınmalıdır.",
          "Yükleme rampaları ve araç dolaşım alanlarında kot farkları, araç yükleri ve drenaj düzeni taşıyıcı sistemle birlikte çözülmelidir. Depo kullanımının ileride değişmesi bekleniyorsa tasarım yükleri ve kullanım sınırları proje dokümantasyonunda açıkça belirtilmelidir."
        ]
      },
      {
        heading: "Temel ve zemin koşullarının proje özelinde belirlenmesi",
        paragraphs: [
          "Yeni sanayi ve tarımsal yapı projelerinde geoteknik etüt raporu, temel sistemi seçiminde temel girdidir. Zemin tabakaları, yeraltı suyu, taşıma gücü ve oturma koşulları üst yapı yükleriyle birlikte değerlendirilmelidir. Ağır makineler veya depolama sistemleri için yerel temel reaksiyonları ve farklı oturma etkileri ayrıca kontrol edilmelidir.",
          "İlçe ölçeğindeki genel bilgiler belirli bir parselin zemin sınıfını, taşıma gücünü veya temel tipini göstermez. Parsel bazındaki zemin raporu ve resmi plan belgeleri temin edilmeden temel sistemi veya yapılaşma koşulları hakkında varsayım yapılmamalıdır."
        ]
      },
      {
        heading: "Deprem tasarımı ve uygulama koordinasyonu",
        paragraphs: [
          "Üretim tesislerinde makine kütleleri, yüksek hacimler, ara katlar ve farklı rijitlikte bölümler deprem davranışını etkileyebilir. Kütle ve rijitlik dağılımı, burulma, kat ötelemeleri, ikinci mertebe etkileri ve eleman dayanımları analiz kapsamında incelenmelidir. Ekipmanların ana taşıyıcı sisteme bağlantısı proje kabullerine göre tanımlanmalıdır.",
          "Mimari, geoteknik, mekanik ve elektrik projeleriyle koordinasyon; döşeme boşlukları, kanal geçişleri, ekipman kaideleri, ankrajlar ve servis alanlarının önceden çözülmesini sağlar. Uygulama paftalarında özel yük bölgeleri ve bağlantı detayları açıkça gösterilmelidir."
        ]
      },
      {
        heading: "Yenişehir'de statik proje için gerekli belgeler",
        paragraphs: [
          "Mimari proje, geoteknik rapor, yapı kullanım amacı, üretim veya depolama senaryosu, makine ve ekipman listeleri, raf düzeni ve lojistik yerleşim planı tasarım girdileri arasındadır. Mevcut yapılarda eski proje, saha rölövesi, malzeme ve donatı bilgileri ile hasar kayıtları incelenmelidir.",
          "MKA Statik Proje Ofisi, Yenişehir ve Bursa genelinde betonarme statik proje, taşıyıcı sistem tasarımı ve mevcut bina değerlendirmesi kapsamında proje özelinde mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "Bursa Yatırım Destek Ofisi – Yenişehir OSB sektör bilgileri", url: "https://bursainvest.gov.tr/tr/yatirim-bolgeleri/organize-sanayi-bolgeleri/" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-tarimsal-yapi-statik-projesi", "betonarme-statik-proje-sureci"]
  },
  {
    slug: "bursa-mudanya-betonarme-statik-proje",
    title: "Mudanya Betonarme Statik Proje: Konut, Turizm ve Kıyı Yapıları",
    description: "Mudanya'da betonarme statik proje; konut, turizm ve sosyal yapılar, mevcut bina incelemesi, kıyı çevresi dayanıklılık ve parsel bazlı zemin değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Mudanya'da konut, turizm, sosyal kullanım ve kıyı ile ilişkili yapı ihtiyaçları birlikte değerlendirilir. İlçenin turizm ve kıyı kimliğine yönelik belediye çalışmaları, konaklama, ticari kullanım ve ortak alan yapılarında mimari gereksinimlerin önemini ortaya koyar. Betonarme statik proje hazırlanırken yapı işlevi kadar mevcut yapı durumu, parselin geoteknik verileri, resmi plan koşulları ve çevresel maruziyet de proje özelinde incelenmelidir.",
    sections: [
      {
        heading: "Konut ve turizm yapılarında taşıyıcı sistem kararları",
        paragraphs: [
          "Konut, apartman, villa, butik konaklama ve turizm amaçlı ticari yapılarda mimari plan, kat adedi, açıklıklar, balkon ve teraslar, ortak alanlar ve otopark düzeni taşıyıcı sistemi etkiler. Büyük cephe açıklıkları, geri çekilmeler ve farklı kat kotları kolon-perde yerleşimi ile döşeme sisteminin birlikte değerlendirilmesini gerektirir.",
          "Turizm yapılarında ortak kullanım alanları, restoran, toplantı veya sosyal mekânlar daha geniş açıklıklar ve farklı hareketli yükler oluşturabilir. Bu alanların yükleri, asma katlar, tesisat ekipmanları ve cephe sistemleri proje girdisi olarak tanımlanmalı; sehim ve titreşim koşulları kullanım gereksinimleriyle birlikte kontrol edilmelidir."
        ]
      },
      {
        heading: "Kıyı çevresinde betonarme dayanıklılık",
        paragraphs: [
          "Kıyı çevresindeki yapılarda betonarme dayanıklılığı, yapının deniz suyu, tuz içeren atmosfer, rüzgârla taşınan nem, su sıçraması ve bakım koşullarına gerçek maruziyetine göre değerlendirilmelidir. Her parselin ve her yapı elemanının maruz kalma koşulu aynı değildir; tasarımda çevresel etki sınıfı proje verileri üzerinden belirlenmelidir.",
          "Pas payı, beton özellikleri, çatlak kontrolü, su yalıtımı, derzler ve yüzey koruması detayları taşıyıcı sistem tasarımıyla birlikte ele alınmalıdır. Balkon, teras, parapet, bodrum çevre duvarı ve temel birleşimlerinde suyun birikmesini veya yapı elemanlarına kontrolsüz ulaşmasını önleyen detaylar önemlidir."
        ]
      },
      {
        heading: "Eğimli parseller, bodrum ve temel tasarımı",
        paragraphs: [
          "Mudanya'daki her parselin topoğrafyası ve zemin profili farklı olabilir. Eğimli arazilerde kademeli temel, bodrum çevre duvarı, istinat etkileri ve kazı güvenliği proje özelinde incelenmelidir. Zemin itkisi, yeraltı suyu, komşu yapı temelleri ve kazı aşamasındaki geçici durumlar geoteknik raporla birlikte değerlendirilmelidir.",
          "Temel sistemi; üst yapı yükleri, zemin taşıma gücü, toplam ve farklı oturma ile çevre koşulları dikkate alınarak seçilmelidir. İlçe genelindeki topoğrafya veya kıyı konumu, belirli bir parsel için temel tipi ya da zemin sınıfı belirlemek için yeterli değildir."
        ]
      },
      {
        heading: "Mevcut yapıların incelenmesi ve güçlendirme",
        paragraphs: [
          "Mevcut konut ve turizm yapılarında tadilat, kullanım değişikliği, cephe yenilemesi, ilave yük veya hasar gözlemi nedeniyle statik inceleme gerekebilir. Bu çalışmalarda mevcut proje, rölöve, malzeme özellikleri, donatı tespiti, hasar durumu ve geçmiş müdahaleler birlikte değerlendirilmelidir.",
          "Performans analizi veya güçlendirme ihtiyacı, yapının fiili durumu ve ilgili mevzuat esas alınarak belirlenir. Mantolama, perde ilavesi, çelik veya FRP gibi müdahaleler bütün taşıyıcı sistemin rijitlik ve dayanım dağılımına etkileriyle incelenmelidir."
        ]
      },
      {
        heading: "Mudanya'da statik proje için gerekli teknik girdiler",
        paragraphs: [
          "Proje başlangıcında mimari çizimler, yapı kullanım amacı, kat ve kesit bilgileri, geoteknik etüt raporu, parselin resmi plan belgeleri ve çevre yapı koşulları temin edilmelidir. Turizm veya sosyal yapılarda ortak alanların kullanım yoğunluğu, ekipman yükleri, teras ve çatı kullanımları ayrıca tanımlanmalıdır.",
          "MKA Statik Proje Ofisi, Mudanya ve Bursa genelinde betonarme statik proje, taşıyıcı sistem tasarımı, mevcut bina performans analizi ve güçlendirme değerlendirmesi kapsamında proje bazlı mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "Mudanya Belediyesi – 2025–2029 Stratejik Plan", url: "https://mudanya.bel.tr/stratejik-plan" },
      { label: "Mudanya Belediyesi – Turizm Çalıştayı ve ilçe turizm yaklaşımı", url: "https://mudanya.bel.tr/index.php/tr/haberler/mudanya-turizm-calistayi-tamamlandi" }
    ],
    related: ["betonarme-konut-statik-projesi", "betonarme-villa-statik-projesi", "betonarme-ticari-yapi-statik-projesi", "mevcut-betonarme-bina-performans-analizi"]
  },
,

  {
    slug: "bursa-iznik-betonarme-statik-proje",
    title: "İznik Betonarme Statik Proje: Tarımsal İşleme, Depolama ve Turizm Yapıları",
    description: "İznik'te betonarme statik proje; zeytin ve gıda işleme tesisleri, tarımsal depolar, turizm yapıları, konut ve mevcut bina değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "İznik'te tarımsal üretim, zeytincilik, gıda işleme ve turizm faaliyetleri yapı ihtiyaçlarını şekillendirir. İznik Kaymakamlığı kaynaklarında zeytinin ilçe ekonomisindeki yeri ve zeytinyağı işleme tesisleri belirtilirken, tarımsal ürün çeşitliliği ve göl çevresindeki turizm potansiyeli de öne çıkar. Bu yapı profili; işleme tesisi, depo, soğuk muhafaza, ticari yapı, konaklama ve konut projelerinde farklı statik tasarım girdileri gerektirir.",
    sections: [
      {
        heading: "Zeytin ve tarımsal ürün işleme tesisleri",
        paragraphs: [
          "Zeytin ve zeytinyağı üretimine hizmet eden tesislerde ürün kabul, yıkama, işleme, depolama ve sevkiyat bölümleri farklı ekipman ve kullanım yükleri oluşturur. Pres ve işleme makinelerinin ağırlıkları, tanklar, boru hatları, platformlar ve bakım alanları proje girdisi olarak belirlenmelidir. Tank ve depolama ekipmanlarının dolu-boş durumları ile mesnet reaksiyonları tasarımda dikkate alınmalıdır.",
          "Yıkama ve sıvı kullanılan bölümlerde döşeme eğimleri, drenaj kanalları, derzler ve su yalıtımı taşıyıcı sistemle birlikte çözülmelidir. Betonarme elemanların dayanıklılık koşulları gerçek nem, su ve kimyasal maruziyet bilgilerine göre belirlenmeli; tesisin işletme ve temizlik düzeni proje aşamasında netleştirilmelidir."
        ]
      },
      {
        heading: "Tarımsal depo ve lojistik yapılar",
        paragraphs: [
          "Tarımsal ürün depolarında ürün istifleri, raf sistemleri, forklift trafiği ve yükleme alanları zemin döşemesi tasarımını etkiler. Raf ayak reaksiyonları ve tekerlek yükleri yerel gerilme oluşturabileceğinden yalnızca genel yayılı yük kabulüyle yetinilmemelidir. Döşeme, alt temel tabakaları, derzler ve yükleme rampaları birlikte değerlendirilmelidir.",
          "Soğuk depo veya kontrollü muhafaza alanlarında panel sistemleri, kapı açıklıkları, soğutma ekipmanları ve tesisat geçişleri mimari ve mekanik projelerle koordine edilmelidir. Depolama kapasitesinin artırılması veya raf düzeninin değiştirilmesi mevcut döşeme kapasitesini etkileyebileceğinden kullanım sınırları açıkça belirtilmelidir."
        ]
      },
      {
        heading: "Turizm, konaklama ve konut yapılarında tasarım",
        paragraphs: [
          "Turizm amaçlı konaklama, restoran, sosyal tesis ve ticari yapılarda ortak kullanım alanları, teraslar, balkonlar ve geniş cephe açıklıkları taşıyıcı sistem kararlarını etkileyebilir. Açıklıklar, kat yükseklikleri, hareketli yükler ve tesisat düzeni birlikte incelenmeli; sehim ve titreşim koşulları kullanım amacına göre kontrol edilmelidir.",
          "Konut ve villa projelerinde parselin topoğrafyası, mimari plan, bodrum ihtiyacı ve çevre yapı koşulları taşıyıcı sistem ve temel tasarımını belirler. İznik geneli için tek bir zemin veya temel çözümü varsayılamaz; geoteknik etüt raporu ve parselin resmi plan verileri proje özelinde doğrulanmalıdır."
        ]
      },
      {
        heading: "Mevcut yapılar, tarihi çevre ve güçlendirme",
        paragraphs: [
          "Mevcut yapılarda tadilat, kullanım değişikliği veya güçlendirme ihtiyacı varsa öncelikle yapının fiili durumu belirlenmelidir. Mevcut proje, rölöve, malzeme özellikleri, donatı bilgileri, hasar gözlemleri ve geçmiş müdahaleler birlikte değerlendirilmelidir. Eski yapıların mimari ve çevresel kısıtları, uygulanabilecek müdahale seçeneklerini etkileyebilir.",
          "Performans analizi sonucunda güçlendirme gerekiyorsa mantolama, perde ilavesi, çelik veya FRP çözümleri yapı bütününde değerlendirilmelidir. Tarihi veya koruma statüsü bulunan yapılarda ilgili kurum kararları ve koruma koşulları ayrıca doğrulanmalı; taşıyıcı sisteme müdahale ilgili uzmanlık ve izin süreçleriyle yürütülmelidir."
        ]
      },
      {
        heading: "İznik'te statik proje için gerekli teknik veriler",
        paragraphs: [
          "Yeni yapılarda mimari proje, geoteknik etüt raporu, kullanım amacı, kat ve kesit bilgileri, ekipman ve depolama yükleri ile parselin resmi plan belgeleri gerekir. Tarımsal işleme tesislerinde makine listeleri, tank hacimleri, ürün akışı ve yıkama koşulları; turizm yapılarında ortak alan ve teras kullanımları ayrıca tanımlanmalıdır.",
          "MKA Statik Proje Ofisi, İznik ve Bursa genelinde betonarme statik proje, taşıyıcı sistem tasarımı ve mevcut yapı performans değerlendirmesi kapsamında proje özelinde mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "İznik Kaymakamlığı – Zeytincilik ve zeytinyağı üretimi", url: "https://www.iznik.gov.tr/zeytincilik" },
      { label: "İznik Kaymakamlığı – Coğrafi yapı ve tarımsal faaliyetler", url: "https://www.iznik.gov.tr/iznik-cografi-yapi" }
    ],
    related: ["betonarme-tarimsal-yapi-statik-projesi", "betonarme-depo-lojistik-yapi-statik-projesi", "betonarme-ticari-yapi-statik-projesi", "mevcut-betonarme-bina-performans-analizi"]
  },
  {
    slug: "bursa-orhaneli-betonarme-statik-proje",
    title: "Orhaneli Betonarme Statik Proje: Madencilik, Enerji ve Tarımsal Tesisler",
    description: "Orhaneli'de betonarme statik proje; maden ve işleme tesisleri, enerji yapıları, tarımsal işletmeler, depolar ve mevcut yapı değerlendirmesi.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Orhaneli ilçesinin ekonomik faaliyetleri tarım ve hayvancılığın yanında madencilik ve buna bağlı işleme tesislerini de kapsar. Orhaneli Kaymakamlığı kaynaklarında linyit, krom, olivin, mermer ve granit faaliyetleri belirtilir. Bu çeşitlilik, betonarme statik proje çalışmalarında maden işleme yapıları, ekipman temelleri, depo ve atölyeler ile tarımsal işletme yapılarının ayrı kullanım koşullarına göre tasarlanmasını gerektirir.",
    sections: [
      {
        heading: "Madencilik ve işleme tesislerinde taşıyıcı sistem",
        paragraphs: [
          "Maden ve mineral işleme tesislerinde kırma-eleme ekipmanları, konveyör hatları, bunkerler, silolar, bakım platformları ve ağır makine temelleri bulunabilir. Bu ekipmanların ağırlıkları, mesnet reaksiyonları, dinamik etkileri ve bakım gereksinimleri üretici verileri üzerinden tanımlanmalıdır. Yüklerin döşeme, kiriş, kolon ve temel sistemine aktarımı ayrı ayrı incelenmelidir.",
          "Konveyör ayakları, bunker mesnetleri ve ekipman platformları ana yapıya ek kuvvet aktarabilir. Bu elemanların bağlantıları, titreşim ve tekrarlı yük etkileri ile birlikte değerlendirilmelidir. Üretim hattında ileride yapılabilecek değişiklikler tasarım senaryosunda belirtilmeli; kapasite sınırları açıkça tarif edilmelidir."
        ]
      },
      {
        heading: "Enerji ve yardımcı tesis yapıları",
        paragraphs: [
          "Enerji üretimi veya maden işletmesine hizmet eden yardımcı yapılarda jeneratör, pompa, trafo, kompresör ve su depoları gibi ekipmanlar yoğun yükler oluşturabilir. Ekipman kaideleri, ankrajlar, titreşim ve bakım alanları statik proje girdisi olarak alınmalıdır. Gerektiğinde makine temeli ile ana bina temelinin birlikte veya ayrı çözülmesi zemin ve işletme koşullarına göre değerlendirilmelidir.",
          "Kablo kanalları, boru geçişleri, teknik galeriler ve ekipman rezervasyonları mimari ve mekanik projelerle koordine edilmelidir. Taşıyıcı elemanlarda sonradan delik açılması veya kesit değiştirilmesi gerekmeyecek şekilde uygulama detayları önceden hazırlanmalıdır."
        ]
      },
      {
        heading: "Tarımsal işletme ve kırsal yapı ihtiyaçları",
        paragraphs: [
          "Orhaneli'nde tarım ve hayvancılık faaliyetlerine hizmet eden ahır, yem deposu, ürün depolama ve küçük işleme yapıları için de betonarme tasarım gerekebilir. Hayvan barınaklarında bölme düzeni, yem depolama, yıkama ve drenaj koşulları; tarımsal depolarda ise ürün istifleri, ekipman ve araç yükleri dikkate alınmalıdır.",
          "İlçe kaynaklarında dağlık ve dalgalı arazi yapısı ile orman ve tarım alanları belirtilir. Bu nedenle parsel topoğrafyası, kazı miktarı, kademeli temel ve istinat ihtiyacı proje özelinde incelenmelidir. İlçe genelindeki arazi bilgisi belirli bir parselin zemin sınıfı veya temel çözümünü belirlemez."
        ]
      },
      {
        heading: "Temel, zemin ve deprem tasarımı",
        paragraphs: [
          "Madencilik ve enerji tesislerinde ekipmanlardan gelen yoğun reaksiyonlar, titreşim ve yerel yükler temel tasarımını etkiler. Geoteknik etüt raporu, zemin tabakaları, yeraltı suyu, taşıma gücü ve oturma koşullarını ortaya koymalıdır. Temel sistemi, üst yapı ve ekipman yükleriyle birlikte değerlendirilmelidir.",
          "Taşıyıcı sistemin deprem davranışında kütle ve rijitlik dağılımı, burulma, yatay deplasmanlar ve ikinci mertebe etkileri kontrol edilmelidir. Ağır ekipmanların ana yapıya bağlantısı ve deprem sırasında oluşturacağı kuvvetler tasarım kabullerinde tanımlanmalıdır."
        ]
      },
      {
        heading: "Orhaneli'de proje hazırlığı",
        paragraphs: [
          "Mimari proje, geoteknik rapor, üretim prosesi, makine listesi, ekipman reaksiyonları, platform ve konveyör düzeni, yapı kullanım amacı ve parselin resmi plan belgeleri proje başlangıcında temin edilmelidir. Mevcut yapılarda eski projeler, saha ölçümleri, malzeme ve donatı bilgileri ile hasar kayıtları incelenmelidir.",
          "MKA Statik Proje Ofisi, Orhaneli ve Bursa genelinde betonarme statik proje, endüstriyel yapı tasarımı ve mevcut yapı değerlendirmesi kapsamında proje özelinde mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "Orhaneli Kaymakamlığı – Ekonomi, madencilik ve işleme tesisleri", url: "https://www.orhaneli.gov.tr/ekonomi" },
      { label: "Orhaneli Kaymakamlığı – Tarım ve coğrafi yapı", url: "https://www.orhaneli.gov.tr/tarim" }
    ],
    related: ["betonarme-fabrika-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-temel-sistemleri", "betonarme-analiz-modeli"]
  },
  {
    slug: "bursa-keles-betonarme-statik-proje",
    title: "Keles Betonarme Statik Proje: Kırsal Yapılar, Hayvancılık ve Depolama",
    description: "Keles'te betonarme statik proje; hayvancılık yapıları, tarımsal depolar, kırsal konutlar, orman ürünleri tesisleri ve eğimli parsellerde temel tasarımı.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Keles'in ekonomik yapısında tarım, hayvancılık ve orman ürünleri önemli yer tutar. Keles Kaymakamlığı ilçenin dağlık ve engebeli arazi yapısına, tahıl ve baklagil üretimine, küçükbaş ve büyükbaş hayvancılığa ve orman ürünleri faaliyetlerine dikkat çeker. Bu koşullar, betonarme statik proje çalışmalarında kırsal konut, ahır, yem deposu, tarımsal yapı ve eğimli parsellerdeki temel çözümlerinin proje özelinde değerlendirilmesini gerektirir.",
    sections: [
      {
        heading: "Kırsal konut ve küçük ölçekli yapı tasarımı",
        paragraphs: [
          "Kırsal konutlarda mimari plan, kat adedi, çatı düzeni, bodrum ihtiyacı ve parsel topoğrafyası taşıyıcı sistem kararlarını belirler. Eğimli arazilerde farklı temel kotları, kademeli temel, istinat etkileri ve komşu yapı koşulları incelenmelidir. Kolon ve perdelerin sürekliliği, döşeme açıklıkları ve deprem davranışı üç boyutlu taşıyıcı sistem içinde değerlendirilmelidir.",
          "Kırsal yapılarda zaman içinde sundurma, depo, garaj veya ek hacim yapılması söz konusu olabilir. Bu eklerin ana yapıya bağlantısı ve oluşturacağı yükler proje aşamasında değerlendirilmelidir. Taşıyıcı elemanlara sonradan müdahale edilmesi veya temele kontrolsüz ilave yapılması mühendislik incelemesi olmadan uygulanmamalıdır."
        ]
      },
      {
        heading: "Hayvancılık ve tarımsal depolama yapıları",
        paragraphs: [
          "Ahır, ağıl, yem deposu ve tarımsal ürün depolarında hayvan bölmeleri, yem istifleri, su depoları, ekipman ve servis araçları farklı yükler oluşturur. Döşeme, çevre duvarı, drenaj ve temizlik koşulları kullanım amacına göre tasarlanmalıdır. Hayvan barınaklarında yıkama ve nem koşulları betonarme dayanıklılık detaylarıyla birlikte ele alınmalıdır.",
          "Yem ve ürün depolarında raf veya istif yükleri, forklift veya tarım makinelerinin tekerlek yükleri ve yükleme alanları döşeme tasarımında dikkate alınmalıdır. Zemin altı tabakaları ve oturma koşulları geoteknik raporla uyumlu değerlendirilmelidir."
        ]
      },
      {
        heading: "Orman ürünleri ve küçük üretim tesisleri",
        paragraphs: [
          "Orman ürünleri işleme veya depolama faaliyetlerine hizmet eden yapılarda tomruk ve malzeme stokları, kesim ekipmanları, taşıma araçları ve bakım platformları statik proje girdileridir. Depolama alanlarında istif yüksekliği ve yüklerin döşeme üzerindeki dağılımı belirlenmelidir. Makine mesnet reaksiyonları ve dinamik etkiler üretici verileriyle değerlendirilmelidir.",
          "Geniş açıklık ve araç girişleri kolon yerleşimini etkileyebilir. Taşıyıcı sistem seçimi açıklık, iç yükseklik, deprem davranışı, imalat koşulları ve temel verileriyle birlikte yapılmalıdır. Tesisat geçişleri ve makine kaideleri uygulama paftalarında açıkça gösterilmelidir."
        ]
      },
      {
        heading: "Eğimli arazi, temel ve istinat tasarımı",
        paragraphs: [
          "Keles'te arazi eğiminin parsel bazında önemli olabileceği resmi ilçe kaynaklarında belirtilir. Eğimli arazide temel kademeleri, bodrum çevre duvarları, istinat yapıları, kazı güvenliği ve komşu parsellerin korunması birlikte değerlendirilmelidir. Zemin itkisi ve su etkileri geoteknik rapor verileri üzerinden hesaplanmalıdır.",
          "Temel tipi yalnızca ilçe genelindeki topoğrafyaya göre seçilemez. Zemin tabakaları, yeraltı suyu, taşıma gücü, oturma ve üst yapı yükleri parsel özelinde incelenmelidir. Kademeli temellerde farklı oturma ve temel seviyeleri arasındaki etkileşim de kontrol edilmelidir."
        ]
      },
      {
        heading: "Keles'te statik proje için gerekli teknik belgeler",
        paragraphs: [
          "Mimari proje, geoteknik etüt raporu, parsel kotları, yapı kullanım amacı, kat ve kesit bilgileri, tarımsal ekipman ve depolama yükleri tasarım girdileri arasındadır. Mevcut yapılarda eski statik proje, rölöve, malzeme ve donatı bilgileri ile hasar durumu incelenmelidir.",
          "İlçe genelindeki dağlık arazi ve kırsal kullanım profili belirli bir parselin zemin sınıfını veya imar koşullarını tanımlamaz. Resmi plan belgeleri ve zemin verileri doğrulanarak proje özelinde statik tasarım yapılmalıdır."
        ]
      }
    ],
    sources: [
      { label: "Keles Kaymakamlığı – İlçenin ekonomik durumu ve arazi özellikleri", url: "https://www.keles.gov.tr/ilcemizin-tarihi" },
      { label: "Bursa Orman Bölge Müdürlüğü – Keles Orman İşletme Müdürlüğü", url: "https://www.ogm.gov.tr/bursaobm/kurulusumuz/keles-orman-isletme-mudurlugu" }
    ],
    related: ["betonarme-tarimsal-yapi-statik-projesi", "betonarme-temel-sistemleri", "betonarme-konut-statik-projesi", "betonarme-statik-proje-sureci"]
  },
  {
    slug: "bursa-harmancik-betonarme-statik-proje",
    title: "Harmancık Betonarme Statik Proje: Madencilik, Tarım ve Kırsal Yapılar",
    description: "Harmancık'ta betonarme statik proje; madencilik ve işleme yapıları, tarımsal depolar, hayvancılık tesisleri, kırsal konut ve temel tasarımı.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Harmancık'ın ekonomik faaliyetleri madencilik, tarım ve hayvancılık üzerine kuruludur. Harmancık Kaymakamlığı kaynaklarında arpa, buğday, nohut, mısır, çilek ve farklı tarımsal ürünlerin yanında geniş orman ve fundalık alanlardan söz edilir. Bu yerel faaliyetler; maden ve işleme tesisleri, tarımsal depolar, ahır ve ağıl yapıları ile kırsal konutlarda farklı statik proje ihtiyaçları oluşturur.",
    sections: [
      {
        heading: "Madencilik ve yardımcı tesis yapıları",
        paragraphs: [
          "Madencilik faaliyetlerine hizmet eden yapı ve tesislerde ekipman kaideleri, kırma-eleme sistemleri, konveyör mesnetleri, bunkerler, bakım platformları ve depolama alanları taşıyıcı sistem tasarımını etkileyebilir. Makine ağırlıkları, mesnet reaksiyonları, dinamik etkiler ve bakım gereksinimleri üretici verileriyle belirlenmelidir.",
          "Ağır ekipmanların temel ve döşemeye aktardığı kuvvetler yerel gerilme ve oturma kontrolleriyle birlikte incelenmelidir. Titreşim oluşturabilecek makinelerde makine temeli ile ana yapı arasındaki etkileşim, zemin koşulları ve çalışma frekansları dikkate alınarak değerlendirilmelidir."
        ]
      },
      {
        heading: "Tarım ve hayvancılık yapılarında tasarım",
        paragraphs: [
          "Ahır, ağıl, yem deposu, ürün deposu ve küçük işleme tesislerinde kullanım düzeni, hayvan bölmeleri, yem ve ürün istifleri, su depoları ve servis araçları yük girdilerini oluşturur. Döşeme, çevre duvarları, drenaj ve yıkama koşulları yapının kullanımına göre tasarlanmalıdır.",
          "Tarım ürünlerinin depolanması veya işlenmesi sırasında nem, su, temizlik ve havalandırma gereksinimleri betonarme elemanların dayanıklılık detaylarını etkileyebilir. Drenaj kanalları, derzler, su yalıtımı ve ekipman kaideleri mimari ve mekanik projelerle koordine edilmelidir."
        ]
      },
      {
        heading: "Kırsal konut ve eğimli parseller",
        paragraphs: [
          "Kırsal konut ve yardımcı yapılarda parsel kotları, arazi eğimi, bodrum ihtiyacı ve komşu yapı koşulları taşıyıcı sistem ve temel kararlarını etkiler. Kademeli temel, istinat duvarı ve kazı güvenliği ihtiyaçları geoteknik veriler üzerinden değerlendirilmelidir. Kolon ve perde sürekliliği ile deprem davranışı taşıyıcı sistemin bütünü içinde kontrol edilmelidir.",
          "İlçe genelinde dağlık veya ormanlık alanların bulunması, belirli bir parselin zemin özelliklerini göstermez. Geoteknik etüt raporu, parsel kotları ve resmi plan belgeleri temin edilmeden temel tipi veya yapılaşma koşulları hakkında varsayım yapılmamalıdır."
        ]
      },
      {
        heading: "Deprem, temel ve uygulama kontrolleri",
        paragraphs: [
          "Yapı türü ne olursa olsun taşıyıcı sistemin düşey ve yatay yükleri temele kesintisiz aktarabilmesi gerekir. Kütle ve rijitlik dağılımı, burulma, deplasmanlar, ikinci mertebe etkileri ve eleman kapasiteleri ilgili mevzuat kapsamında kontrol edilmelidir. Ağır ekipman ve platformlar ana yapıya aktardıkları etkilerle birlikte analiz edilmelidir.",
          "Uygulama paftalarında temel, kolon, kiriş, döşeme, istinat ve ekipman bağlantı detayları açıkça gösterilmelidir. Saha koşulları geoteknik rapordan farklı çıkarsa tasarım ekibi bilgilendirilmeli ve gerekli mühendislik değerlendirmesi yapılmalıdır."
        ]
      },
      {
        heading: "Harmancık'ta proje için gerekli teknik veriler",
        paragraphs: [
          "Mimari proje, geoteknik rapor, parsel kotları, yapı kullanım amacı, tarımsal veya endüstriyel ekipman listesi, depolama düzeni ve varsa makine reaksiyonları proje girdileri arasındadır. Mevcut yapılarda rölöve, eski proje, malzeme ve donatı bilgileri ile hasar durumu incelenmelidir.",
          "MKA Statik Proje Ofisi, Harmancık ve Bursa genelinde betonarme statik proje, kırsal ve endüstriyel yapı tasarımı ile mevcut yapı değerlendirmesi kapsamında proje özelinde mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "Harmancık Kaymakamlığı – Tarım ve ekonomi", url: "https://harmancik.gov.tr/tarim-ekonomi" },
      { label: "Bursa İl Tarım ve Orman Müdürlüğü – İlçe müdürlükleri", url: "https://bursa.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=5b9d2d0c-d808-4878-b5dd-c1e31d874677&TermSetId=fd637a8b-77fd-4102-823a-4a88a7156368&TermStoreId=368e785b-af33-487d-a98c-d11d5495130b&UrlSuffix=43%2FIlce-Mudurleri" }
    ],
    related: ["betonarme-tarimsal-yapi-statik-projesi", "betonarme-atolye-statik-projesi", "betonarme-temel-sistemleri", "betonarme-konut-statik-projesi"]
  },
  {
    slug: "bursa-buyukorhan-betonarme-statik-proje",
    title: "Büyükorhan Betonarme Statik Proje: Tarımsal İşletme ve Kırsal Yapılar",
    description: "Büyükorhan'da betonarme statik proje; tarımsal depolar, hayvancılık yapıları, kırsal konutlar, küçük üretim tesisleri ve temel tasarımı.",
    category: "Bursa ve İlçelerinde Statik Proje",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    intro: "Büyükorhan'da tarım ve hayvancılık temel ekonomik faaliyetler arasında yer alır; orman ürünleri ve yerel ölçekteki üretim faaliyetleri de kırsal yapı ihtiyaçlarını etkiler. Büyükorhan Kaymakamlığı kaynaklarında buğday, arpa, patates ve çilek üretimi ile hayvancılık ve orman kaynaklarına dayalı faaliyetler belirtilir. Betonarme statik proje çalışmaları; kırsal konut, ahır, yem deposu, ürün depolama ve küçük üretim yapılarının kullanım koşullarına göre ele alınmalıdır.",
    sections: [
      {
        heading: "Tarımsal depolar ve ürün işleme alanları",
        paragraphs: [
          "Tarımsal depolarda ürün istifleri, raf düzeni, yükleme ve boşaltma ekipmanları ile servis araçları döşeme yüklerini belirler. Depolama yüksekliği ve ürün yoğunluğu proje girdisi olarak tanımlanmalı; yerel tekerlek yükleri ve raf ayak reaksiyonları ayrıca incelenmelidir. Döşeme kalınlığı, donatı düzeni, derzler ve zemin altı tabakaları birlikte değerlendirilmelidir.",
          "Ürün ayıklama, paketleme veya küçük ölçekli işleme alanlarında makine ve ekipman yükleri, tesisat boşlukları ve drenaj gereksinimleri dikkate alınmalıdır. Nemli veya yıkanan bölümlerde su yalıtımı, derz ve beton dayanıklılığı detayları kullanım koşullarına göre belirlenmelidir."
        ]
      },
      {
        heading: "Ahır, ağıl ve hayvancılık tesisleri",
        paragraphs: [
          "Hayvancılık yapılarında hayvan bölmeleri, yem depolama, su tesisatı, yıkama ve gübre yönetimi alanları farklı döşeme ve çevre duvarı koşulları oluşturur. Yapının kullanım şekli, hayvan kapasitesi, ekipman ve servis araçları proje girdileri arasında yer almalıdır. Döşeme eğimleri ve drenaj, kullanım ve temizlik gereksinimlerine uygun tasarlanmalıdır.",
          "Yem depoları ve su tankları gibi yardımcı yapıların yükleri ana yapıdan bağımsız veya birlikte çözülebilir. Tank ve depo temelleri, dolu-boş durumlar, zemin koşulları ve olası oturma etkileri üzerinden değerlendirilmelidir."
        ]
      },
      {
        heading: "Kırsal konut ve yardımcı yapıların taşıyıcı sistemi",
        paragraphs: [
          "Kırsal konut, garaj, sundurma ve depo gibi yapılarda mimari plan, kat adedi, çatı düzeni ve parsel kotları taşıyıcı sistem kararlarını belirler. Ek yapıların mevcut binaya bağlanması veya farklı temel seviyelerinde yapılması halinde yük aktarımı ve farklı oturma koşulları incelenmelidir.",
          "Zaman içinde yapılan ilaveler, kapatılan balkonlar veya yeni depo hacimleri mevcut taşıyıcı sisteme ek yük getirebilir. Bu tür değişiklikler mühendislik değerlendirmesi yapılmadan uygulanmamalı; mevcut yapı gerekirse rölöve ve performans incelemesine tabi tutulmalıdır."
        ]
      },
      {
        heading: "Temel ve zemin koşullarının proje özelinde incelenmesi",
        paragraphs: [
          "Kırsal yapıların bulunduğu parsellerde zemin tabakaları, eğim, yeraltı suyu, taşıma gücü ve oturma koşulları birbirinden farklı olabilir. Temel tipi, üst yapı yükleri ve geoteknik etüt raporu birlikte değerlendirilerek belirlenmelidir. Kademeli temel veya istinat ihtiyacı oluşuyorsa kazı ve komşu yapı koşulları da tasarıma dahil edilmelidir.",
          "İlçe genelindeki tarımsal ve ormanlık alan bilgileri belirli bir parselin zemin sınıfını veya yapılaşma hakkını göstermez. Resmi plan belgeleri ve parsel bazındaki geoteknik veriler doğrulanmadan temel çözümü veya izin koşulu hakkında kesin karar verilmemelidir."
        ]
      },
      {
        heading: "Büyükorhan'da statik proje için gerekli belgeler",
        paragraphs: [
          "Mimari proje, geoteknik rapor, parsel kotları, yapı kullanım amacı, tarımsal ekipman ve depolama yükleri tasarım öncesinde temin edilmelidir. Mevcut yapılarda eski proje, saha rölövesi, malzeme ve donatı bilgileri ile hasar ve tadilat kayıtları incelenmelidir.",
          "MKA Statik Proje Ofisi, Büyükorhan ve Bursa genelinde betonarme statik proje, kırsal yapı tasarımı ve mevcut bina değerlendirmesi kapsamında proje özelinde mühendislik çalışmaları yürütür."
        ]
      }
    ],
    sources: [
      { label: "Büyükorhan Kaymakamlığı – İlçe ekonomisi", url: "https://www.buyukorhan.gov.tr/ekonomik" },
      { label: "Büyükorhan Kaymakamlığı – İlçe Tarım ve Orman Müdürlüğü", url: "https://www.buyukorhan.gov.tr/buyukorhan-ilce-tarim-ve-orman-mudurlugu" }
    ],
    related: ["betonarme-tarimsal-yapi-statik-projesi", "betonarme-konut-statik-projesi", "betonarme-temel-sistemleri", "betonarme-statik-proje-sureci"]
  },

];
