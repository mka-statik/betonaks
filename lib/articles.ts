export type Article = { slug:string; title:string; description:string; category:string; datePublished:string; dateModified:string; intro:string; sections:{heading:string; paragraphs:string[]}[]; related:string[]; sources?:{label:string;url:string}[] };
export const articles: Article[] = [
{
slug:'betonarme-yapi-nedir',
title:'Betonarme Statik Proje Nedir? Taşıyıcı Sistem ve Tasarımın Temel İlkeleri',
description:'Betonarme statik projenin yapı güvenliğindeki rolünü; beton, donatı, yük yolu ve taşıyıcı sistem bileşenleri üzerinden inceleyin.',
category:'Betonarme Yapı Mühendisliğine Giriş',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik proje, bir yapının düşey ve yatay etkiler altında güvenli davranmasını sağlayacak taşıyıcı sistemin mühendislik esaslarıyla tasarlanmasını kapsar. Beton ve donatının birlikte çalışması, yüklerin döşemelerden düşey taşıyıcılara, temellere ve zemine aktarılması bu tasarımın temelini oluşturur. Proje kararları yalnızca eleman dayanımına değil, sistem bütünlüğüne, rijitliğe, sünekliğe ve uygulama detaylarına dayanır.',
sections:[
{
heading:'Beton ve donatı neden birlikte kullanılır?',
paragraphs:
['Beton, basınç gerilmelerini taşımada elverişli; çekme gerilmelerinde ise çatlama davranışı belirgin olan bir yapı malzemesidir. Betonarme çeliğin çekme kuvvetlerinin karşılanmasına katkı verir. Birlikte çalışma, aderans ve uygun detaylandırma sayesinde gerçekleşir.','Bu birliktelik kendiliğinden kusursuz değildir. Donatı konumu, pas payı, kenetlenme, bindirme, beton kalitesi ve uygulama toleransları tasarım varsayımlarının sahada sağlanmasını etkiler.']
},
{
heading:'Betonarme taşıyıcı sistemin temel bileşenleri',
paragraphs:
['Döşemeler düşey yükleri kirişlere, doğrudan kolonlara veya perde duvarlara aktarabilir. Kirişler yükleri kolon ve perdelere iletir. Kolonlar ve perdeler düşey taşıyıcı sistemin ana bileşenleridir; temeller ise yapıdan gelen etkileri zemine aktarır. Gerçek yük yolu seçilen taşıyıcı sistem düzenine göre değişir.','Deprem etkisinde yatay yüklerin temelden üst yapıya ve üst yapıdan tekrar temele aktarılması için döşeme diyaframı, düşey taşıyıcı elemanlar, birleşimler ve temel sistemi birlikte değerlendirilmelidir.']
},
{
heading:'Yük yolu ve sistem bütünlüğü',
paragraphs:
['Mühendislikte yük yolu, bir yükün uygulandığı noktadan başlayarak taşıyıcı elemanlar üzerinden mesnetlere ve zemine ulaşmasına kadar izlediği aktarım zinciridir. Süreklilik, rijitlik dağılımı, burulma davranışı ve eleman birleşimleri bu zincirin güvenilirliğini belirler.','Bir elemanın tek başına yeterli kesit kapasitesine sahip olması, bütün yapının güvenli olduğu anlamına gelmez. Taşıyıcı sistemin global davranışı, ikinci mertebe etkileri, göreli kat ötelemeleri ve temel-zemin etkileşimi de tasarım kapsamında ele alınır.']
},
{
heading:'Tasarımda hangi veriler gerekir?',
paragraphs:
['Yapının kullanım amacı, geometrisi, kat adedi, açıklıkları, malzeme sınıfları, zemin ve temel koşulları, deprem tasarım parametreleri ve mimari kısıtlar tasarım girdilerinin başlıcalarıdır. Bu veriler proje özelinde doğrulanmalı; varsayımlar açıkça kaydedilmelidir.','Türkiye\'de betonarme tasarımında TBDY 2018, TS 500 ve ilgili diğer standartlar birlikte değerlendirilir. Yönetmeliklerin yürürlük ve değişiklik durumu, proje başlangıcında resmi kaynaklardan kontrol edilmelidir.']
}
],
related:['betonarme-yapi-elemanlari','betonarme-tasiyici-sistemler','betonarme-statik-proje-sureci']
},
{
slug:'betonarme-yapi-elemanlari',
title:'Betonarme Yapı Elemanları ve Statik Projede Görevleri: Döşeme, Kiriş, Kolon, Perde ve Temel',
description:'Betonarme statik projede döşeme, kiriş, kolon, perde ve temellerin görevlerini, yük aktarımını ve birlikte çalışma koşullarını öğrenin.',
category:'Taşıyıcı Sistem Elemanları',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik projede döşeme, kiriş, kolon, perde ve temel elemanları birbirinden bağımsız parçalar olarak değil, kesintisiz bir yük aktarım sisteminin bileşenleri olarak tasarlanır. Her elemanın taşıdığı iç kuvvetler, rijitliği ve diğer elemanlarla bağlantısı yapı davranışını etkiler. Bu nedenle eleman boyutlandırması, taşıyıcı sistemin bütünü ve mimari düzenle birlikte değerlendirilmelidir.',
sections:[
{
heading:'Döşemeler',
paragraphs:
['Döşemeler kullanım yüklerini ve kendi ağırlıklarını taşıyarak kirişlere, perdelere veya kolonlara aktarır. Tek doğrultuda ya da iki doğrultuda çalışan döşemeler, kirişli veya kirişsiz sistemler ve plak davranışı proje geometrisine göre değerlendirilir.','Sehim, çatlak kontrolü, titreşim, zımbalama ve yangın dayanımı gibi koşullar döşeme tasarımının yalnızca eğilme dayanımından ibaret olmadığını gösterir.']
},
{
heading:'Kirişler',
paragraphs:
['Kirişler çoğunlukla döşemelerden gelen düşey yükleri kolon ve perdelere aktarır. Eğilme momenti ve kesme kuvveti temel tasarım etkileridir; deprem etkisinde süneklik, kapasite tasarımı ve birleşim bölgesi detayları önem kazanır.']
},
{
heading:'Kolonlar ve perdeler',
paragraphs:
['Kolonlar eksenel kuvvet ve iki eksenli eğilme etkileri altında çalışabilir. Kesme güvenliği, narinlik, ikinci mertebe etkileri ve birleşim davranışı birlikte incelenir.','Perdeler yatay rijitlik ve dayanım sağlayarak deprem etkilerinin karşılanmasında önemli rol oynar. Perde yerleşimi, burulma düzensizliği, boşluklar, bağ kirişleri ve temel bağlantısı sistem davranışını etkiler.']
},
{
heading:'Temeller',
paragraphs:
['Temeller üst yapıdan gelen kuvvetleri zemin ortamına aktarır. Tekil, sürekli, radye ve kazıklı temel seçenekleri zemin profili, yük düzeyi, oturma koşulları ve komşu yapı kısıtlarına göre değerlendirilir. Taşıma gücü kadar toplam ve farklı oturma da önemlidir.']
}
],
related:['betonarme-yapi-nedir','betonarme-tasiyici-sistemler','betonarme-temel-sistemleri']
},
{
slug:'betonarme-statik-proje-sureci',
title:'Betonarme Statik Proje Hazırlama Süreci: Verilerden Uygulama Paftalarına',
description:'Betonarme statik proje aşamalarını; proje girdileri, taşıyıcı sistem seçimi, analiz, boyutlandırma, detaylandırma ve disiplin koordinasyonuyla inceleyin.',
category:'Statik Proje ve Dokümantasyon',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik proje hazırlığı, mimari ve geoteknik verilerin incelenmesiyle başlar; taşıyıcı sistem kararları, hesap modeli, analiz, eleman tasarımı ve uygulama paftalarıyla ilerler. Sürecin her aşamasında yük aktarımının sürekliliği, yönetmelik koşulları, yapım uygulanabilirliği ve diğer proje disiplinleriyle uyum kontrol edilir. Analiz yazılımı bu sürecin bir aracıdır; mühendislik kararlarının ve model doğrulamasının yerini tutmaz.',
sections:[
{
heading:'Proje girdilerinin doğrulanması',
paragraphs:
['Mimari planlar, kesitler, kat yükseklikleri, kullanım sınıfları, hareketli yükler, malzeme kabulleri ve geoteknik rapor proje başlangıcında incelenir. Eksik veya çelişkili veriler analiz öncesinde netleştirilmelidir.']
},
{
heading:'Taşıyıcı sistemin seçimi',
paragraphs:
['Kolon ve perde aksları, açıklıklar, döşeme sistemi, düşey süreklilik ve temel çözümü mimari gereksinimlerle birlikte değerlendirilir. Rijitlik ve kütle dağılımı, burulma davranışı ve yapım uygulanabilirliği sistem kararlarını etkiler.']
},
{
heading:'Analiz, boyutlandırma ve kontrol',
paragraphs:
['Üç boyutlu analiz modeli; eleman kesitleri, malzeme özellikleri, yükler, birleşimler ve mesnet koşullarını temsil etmelidir. Model sonuçları mühendislik muhakemesiyle kontrol edilir; denge, deformasyon, iç kuvvet dağılımı ve yönetmelik koşulları birlikte değerlendirilir.','Kesit tasarımında dayanım kontrollerinin yanında süneklik, stabilite, sehim, çatlak, zımbalama ve detaylandırma koşulları ele alınır. Yazılımın verdiği sonuçlar doğru model ve doğru kabullerle sınırlıdır.']
},
{
heading:'Detaylandırma ve uygulama paftaları',
paragraphs:
['Donatı açılımları, kesitler, birleşim ve kenetlenme detayları, temel planları, aplikasyon bilgileri ve genel notlar birbiriyle tutarlı olmalıdır. Paftalar sahada okunabilir, ölçülebilir ve imalata elverişli bilgi sunmalıdır.']
},
{
heading:'Disiplinler arası koordinasyon',
paragraphs:
['Statik proje; mimari, mekanik, elektrik ve geoteknik projelerle koordineli yürütülür. Şaftlar, tesisat geçişleri, döşeme boşlukları ve temel kotları gibi konuların geç çözülmesi taşıyıcı sisteme müdahale riskini artırır.']
}
],
related:['betonarme-yapi-nedir','betonarme-yapi-elemanlari','betonarme-tasiyici-sistemler']
},
{
slug:'betonarme-tasiyici-sistemler',
title:'Betonarme Taşıyıcı Sistem Tasarımı: Çerçeve, Perde ve Karma Sistem Kararları',
description:'Betonarme statik projede çerçeve, perde ve karma sistemlerin rijitlik, dayanım, süneklik, yük aktarımı ve mimari uyum açısından seçimini değerlendirin.',
category:'Taşıyıcı Sistem Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme taşıyıcı sistem tasarımı, yapının düşey yüklerini ve deprem gibi yatay etkileri güvenli biçimde temele aktaracak sistemin belirlenmesidir. Çerçeve, perde ve karma sistem seçenekleri; yapı geometrisi, kat adedi, açıklıklar, rijitlik dağılımı, burulma davranışı ve mimari gereksinimler birlikte ele alınarak karşılaştırılır. Doğru sistem kararı, analiz sonuçlarından önce verilen temel statik proje kararlarından biridir.',
sections:[
{
heading:'Taşıyıcı sistem neyi ifade eder?',
paragraphs:
['Taşıyıcı sistem, yapıya etkiyen tüm düşey ve yatay yükleri karşılayarak bu yükleri güvenli biçimde zemine ileten elemanların oluşturduğu bütünlüktür. Döşemeler, kirişler, kolonlar, perdeler ve temeller bu sistemin temel bileşenleridir. Yük aktarım yolu, döşemeden kirişlere, kirişlerden kolon ve perdeye, oralardan temele ve temelden zemine kadar kesintisiz olmalıdır.','Bir sistem tasarımında yalnızca eleman dayanımı değil, yük yolunun sürekliliği de kritik öneme sahiptir. Herhangi bir birleşim noktasında kuvvet aktarımının kesintiye uğraması, sistem genelinde beklenmeyen davranışlara ve kapasite kaybına yol açabilir. Taşıyıcı sistem, mimari düzen, mekanik tesisat ve cephe sistemiyle koordineli olarak ele alınmalıdır.']
},
{
heading:'Moment aktaran çerçeveler',
paragraphs:
['Moment aktaran çerçeve sistemlerde yatay yükler, kolon ve kiriş birleşimlerinde oluşan momentler aracılığıyla karşılanır. Bu sistemlerde kiriş-kolon birleşimlerinin moment aktarımı için gerekli rijitlik ve dayanıma sahip olması, birleşim bölgesinde yeterli donatı detaylandırmasının yapılması zorunludur.','Çerçeve sistemlerde kat başına oluşturulan göçmeler, özellikle yüksek katlarda belirgin hale gelebilir. Göçme kontrolü, onlye dayanımından ayrı olarak ele alınmalıdır. Deprem etkisinde çerçeve elemanlarının sünek davranış sergilemesi için plastik mafsal bölgelerinin doğru detaylandırılması, etriye sıklığının uygun sağlanması ve beton örtmesinin korunması gereklidir.']
},
{
heading:'Perdeli sistemler',
paragraphs:
['Perde duvarlar, yatay yükleri kendilerine aktarma konusunda çerçeve sistemlere göre significantly daha yüksek rijitlik ve dayanım sağlar. Perde yerleşimi, yapının plan düzenine ve yük dağılımına göre belirlenmelidir. Asimetrik yerleşim, burulma düzensizliğine ve beklenmeyen burulma davranışına yol açabilir.','Perdelerde boşluk açılması gerektiğinde, bu boşlukları çevreleyen bağ kirişleri ve donatı detayları ile kuvvet aktarımı güvenilir biçimde sağlanmalıdır. Perde tabanındaki eğilme momentleri ve kesme kuvvetleri, temel tasarımı üzerinde doğrudan etki yaratır. Perde ile çerçeve arasındaki rijitlik uyumu, sistem genelindeki davranışı belirler.']
},
{
heading:'Birleşik sistemler',
paragraphs:
['Birleşik sistemlerde çerçeve ve perde elemanları birlikte çalışarak yatay yüklerin karşılanmasını sağlar. Bu sistemlerde çerçeve ve perde arasındaki rijitlik uyumu, kuvvet paylaşımı ve süneklik davranışı birlikte değerlendirilmelidir. Perde, çoğunlukla yatay yükleri taşırken; çerçeve, düşey yüklerin aktarımına ve mimari düzenin sağlanmasına katkı verir.','Birleşik sistem tasarımında, çerçeve ve perde elemanlarının birleşim noktalarındaki davranış uyumu kritik öneme sahiptir. Rijitlik farkının oluşturacağı kuvvet konsantrasyonları, birleşim bölgesindeki elemanların kapasitesini etkiler. Sistem, deprem altında öngörülen sünek mekanizmayı sergilemeli ve beklenmeyen kırılma modallarından kaçınılmalıdır.']
},
{
heading:'Sistem seçiminde karar ölçütleri',
paragraphs:
['Taşıyıcı sistem seçimi; mimari plan düzeni, yapı yüksekliği, kat alanı, zemin koşulları, deprem tasarım sınıfı, süneklik talebi ve uygulama kapasitesi gibi birçok değişkeni birlikte değerlendirir. Her proje kendine özgü koşullara sahiptir ve mevcut sistem çözümleri bu koşullar içinde en uygun olanı olmak zorundadır.','Sistem kararının proje sürecinin erken aşamalarında alınması, sonraki tasarımda oluşacak maliyet ve zaman kayıplarını azaltır. Taşıyıcı sistem seçimi, deneyimli yapı mühendisleri tarafından proje özelinde değerlendirilmeli ve güncel yönetmelik koşullarına uygunluk doğrulanmalıdır.']
}
],
related:['betonarme-yapi-nedir','betonarme-yapi-elemanlari','betonarme-deprem-tasarimi']
},
{
slug:'betonarme-temel-sistemleri',
title:'Betonarme Temel Sistemi Tasarımı: Zemin Verileri, Radye ve Tekil Temeller',
description:'Betonarme statik projede temel seçimini zemin etüdü, taşıma gücü, oturma, üst yapı yükleri ve temel-zemin etkileşimiyle birlikte ele alın.',
category:'Geoteknik ve Temel Sistemleri',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme temel sistemi tasarımı, üst yapıdan gelen kuvvetlerin zemin ortamına güvenli ve kabul edilebilir deformasyonlarla aktarılmasını amaçlar. Tekil, sürekli, radye veya kazıklı temel seçenekleri; geoteknik rapor, yük düzeni, yeraltı suyu, oturma koşulları ve komşu yapı etkileri birlikte değerlendirilerek belirlenir. Temel hesabı, üst yapı analizinden bağımsız düşünülemez; taşıyıcı sistem ve zemin koşulları arasında tutarlı bir tasarım yaklaşımı gerekir.',
sections:[
{
heading:'Temel tasarımının girdileri',
paragraphs:
['Temel tasarımına geçilmeden önce kapsamlı bir jeolojik ve jeoteknik etüt raporu hazırlanmalıdır. Bu rapor; zemin katmanları, tabakalama düzeni, yeraltı suyu seviyesi, zemin taşıma kapasitesi, sıkıştırma parametreleri ve olası oturma davranışlarını içermelidir.','Üst yapıdan gelen yükler; düşey yükler, hareketli yükler, rüzgar ve deprem etkileri olarak sınıflandırılır. Her bir yük kombinasyonu için temel tabanındaki gerilme dağılımı ve oturma hesapları yapılmalıdır. Komşu yapılar, altyapı hatları ve kazı koşulları da temel derinliği ve sistemi etkileyen önemli faktörlerdir.']
},
{
heading:'Tekil ve sürekli temeller',
paragraphs:
['Tekil temeller, genellikle tek bir kolon veya perde altındaki yükleri taşımak için kullanılan yaygın bir temel çözümüdür. Yük merkezkaçlığı, zemin taşıma kapasitesi ve oturma koşulları dikkate alınarak temel boyutlandırılır. Sürekli temeller ise iki veya daha fazla kolonun altında ortak bir temel tabanı oluşturarak yükleri daha geniş bir alana dağıtır.','Sürekli temel tasarımında, kolonlar arasındaki bağlantıyı sağlayan bağlantı kirişleri veya kalas elemanları önem taşır. Bu elemanlar, farklı kolonlar arasındaki farklı oturmaları kontrol altına almaya ve yükleri dengeli biçimde paylaşmaya yardımcı olur. Komşu tekil temellerin birbiriyle etkileşimi, zeminde örtüşen gerilme alanları oluşturabilir ve bu durum oturma hesabında dikkate alınmalıdır.']
},
{
heading:'Radye temel',
paragraphs:
['Radye temel, oldukça geniş bir alan kaplayan ve genellikle tüm yapı altına yerleştirilen kalın bir beton plak olarak tanımlanabilir. Yüksek yükler altında veya zemin taşıma kapasitesinin sınırlı olduğu durumlarda tercih edilir. Radye temelin yük dağıtım mekanizması, plak eğilmesi ve zımbalama davranışı birlikte incelenmelidir.','Radye temelde zımbalama kontrolü, eğilme dayanımı ve oturma davranışı ayrı ayrı değerlendirilmelidir. Plak kalınlığının artırılması, zımbalama dayanımını iyileştirse de maliyeti ve beton hacmini artırır. Radye temel her koşulda otomatik bir çözüm değildir; zemin koşulları, yük düzeni ve yapısal gereksinimler birlikte analiz edilerek karar verilmelidir.']
},
{
heading:'Kazıklı temeller',
paragraphs:
['Yüzeyel zeminin yeterli taşıma kapasitesine sahip olmadığı veya oturma kontrolünün sağlanamadığı durumlarda derin temel çözümüne ihtiyaç duyulur. Kazıklar, yükleri daha derin ve sıkı tabakalara aktararak yapının stabilitesini sağlar. Kazık grubu davranışı, tekil kazık kapasitesi ve zemin-kazık etkileşimi birlikte değerlendirilmelidir.','Kazık grubunda negatif sürtünme, özellikle doldurulmuş alanlar, çamur taşları veya konsolide olmayan dolgu zeminlerde ortaya çıkabilir. Bu durumda kazıkların yatay yük davranışı, eğilme dayanımı ve bağlantı detayları özenle tasarlanmalıdır. Kazık deneyleri, statik yüklemeler ve dinamik yöntemler ile kazık kapasiteleri doğrulanmalıdır.']
},
{
heading:'Temel-zemin etkileşimi ve uygulama',
paragraphs:
['Temel uygulaması aşamasında kazı güvenliği, yeraltı suyu kontrolü, yalıtım ve betonaltı betonu (blinding) gibi ön hazırlıklar eksiksiz tamamlanmalıdır. Donatı yerleşimi, pas payı, kenetlenme ve bindirme detayları proje koşullarına uygun olarak sahada uygulanmalıdır.','Beton dökümü sırasında ayrışma önlenmeli, yeterli işlenebilirlik sağlanmalı ve kür süreci düzgün yönetilmelidir. Temel uygulaması sırasında jeolojik koşulların keşfedilen koşullarla uyumlu olup olmadığı saha denetimiyle kontrol edilmelidir. Komşu yapılar ve altyapı koruma önlemleri, kazı ve kazık çalışmaları sırasında sürekli izlenmelidir.']
}
],
related:['betonarme-yapi-elemanlari','betonarme-statik-proje-sureci','betonarme-tasiyici-sistemler']
},
{
slug:'betonarme-deprem-tasarimi',
title:'Betonarme Statik Projede Deprem Tasarımı: Süneklik, Rijitlik ve Düzensizlikler',
description:'Betonarme statik projede deprem etkilerinin, taşıyıcı sistem davranışının, sünekliğin, kat ötelemelerinin ve yapısal düzensizliklerin tasarıma etkisini öğrenin.',
category:'Deprem Mühendisliği',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik projede deprem tasarımı, yapının yalnızca yatay kuvvetlere karşı dayanımını değil, deprem sırasında göstereceği bütünsel davranışı da kapsar. Kütle ve rijitlik dağılımı, burulma, kat ötelemeleri, ikinci mertebe etkileri ve elemanların çevrimsel davranışı birlikte değerlendirilir. Taşıyıcı sistem düzeni ve detaylandırma kararları, hedeflenen dayanım ve sünekliğin sağlanmasında belirleyicidir.',
sections:[
{
heading:'Deprem etkisi ve atalet kuvvetleri',
paragraphs:
['Deprem, yer kabuğunda biriken enerjinin aniden açığa çıkması sonucu oluşan sismik dalgaların yüzeydeki yapıları etkilemesidir. Yapının kütlesi, zemin hareketiyle birlikte ivmelenir ve bu ivmelenme yapı üzerinde atalet kuvvetleri oluşturur. Bu kuvvetlerin büyüklüğü yapının kütlesine, rijitliğine ve sismik karakteristlerine bağlıdır.','Yapının dinamik davranışı, titreşim periyodu, sönüm oranı ve yer hareketinin frekans içeriği ile ilişkilidir. Yapı, zeminle aynı frekans bandında rezonansa girdiğinde etkiler belirgin şekilde amplifiye olabilir. Bu nedenle yapı tasarımında yalnızca statik eşdeğer yük yaklaşımı değil, dinamik analiz yöntemleri de değerlendirilmelidir.']
},
{
heading:'Dayanım, rijitlik ve süneklik',
paragraphs:
['Dayanım, bir elemanın veya sistemin belirli bir yük altında çökmeden taşıma kapasitesidir. Rijitlik, deformasyona karşı direnci ifade eder. Süneklik ise elemanın veya sistemin büyük deformasyonlara uğradığında ani kırılmaya teslim olmadan enerji absorb etme ve yeniden merkezine dönme yeteneğidir.','Deprem tasarımı, bu üç kavramı dengeli biçimde yönetmeyi gerektirir. Yeterli sünekliğe sahip bir yapı, beklenmedik büyük yer hareketlerinde bile çökme olmadan hasarı kontrol altında tutabilir. Kapasite tasarımı yaklaşımı, narin kırılma modallarının (kesme, birleşim, düğüm) eğilme kırılmasından önce gerçekleşmesini sağlayacak şekilde eleman kapasitelerinin belirlenmesini kapsar.']
},
{
heading:'Düşey ve yatay düzensizlikler',
paragraphs:
['Yapısal düzensizlikler, deprem etkisinde yapının beklenen davranışını olumsuz etkileyen geometrik ve rijitlik özellikleridir. Yatay düzensizlikler arasında rijitlik veya dayanım anomalisi (zemin kat zayıflığı veya yumuşak kat), plan düzensizliği (burulma etkisine yol açan kütle ve rijitlik merkezi uyumsuzluğu) ve döşeme diyafram süreksizliği sayılabilir.','Düşey düzensizlikler arasında geri çekilme (setback), düşey eleman kesit değişimleri ve yumuşak katlar yer alır. TBDY 2018 bu düzensizlikleri sınıflandırır ve her sınıf için farklı tasarım koşulları öngörür. Düzensizliklerin tespiti, yapı geometrisinin ve taşıyıcı sistem düzeninin erken aşamada incelenmesini gerektirir.']
},
{
heading:'Döşeme diyaframı ve yük aktarımı',
paragraphs:
['Deprem etkisinde döşeme diyaframı, yatay kuvvetleri düşey taşıyıcı elemanlara (kolon ve perdeler) aktaran rijit bir eleman görevi görür. Diyaframın yeterince rijit olmaması veya süreksiz olması, kuvvet aktarımında kesintilere ve beklenmeyen yük dağılımlarına yol açabilir.','Kolektörler (toplayıcılar), döşeme düzleminde büyük yüzeylere yayılmış deprem kuvvetlerini belirli düşey elemanlara iletmek için kullanılan özel çekme ve basınç donatımı içeren elemanlardır. Diyafram süreksizliğinin olduğu noktalarda, bu kesintiyi köprüleyecek transfer elemanları veya toplayıcı donatı detayları tasarlanmalıdır.']
},
{
heading:'Analiz ve performans değerlendirmesi',
paragraphs:
['Deprem analizi için kullanılacak yöntem, yapı yüksekliği, düzensizlik düzeyi ve proje gereksinimlerine göre belirlenir. Modal analiz, spektrum analizi ve zaman tanım alanı analizi farklı koşullarda tercih edilen yöntemlerdir. Doğrusal olmayan analiz yöntemleri ise özellikle düzensiz veya özel yapılar için daha gerçekçi davranış tahmini sağlar.','Analiz sonuçları doğrultusunda eleman kesit kontrolleri, kat ötelenme sınırlamaları, burulma düzensizlik kontrol, temel tasarımı ve sistem genelinde denge doğrulaması yapılmalıdır. Model kabulleri, malzeme özellikleri, mesnet koşullar ve yük tanımları analiz raporunda açıkça belgelenmeli ve proje sorumlusu tarafından doğrulanmalıdır.']
}
],
related:['betonarme-tasiyici-sistemler','betonarme-yapi-elemanlari','betonarme-yonetmelikler']
},
{
slug:'betonarme-yonetmelikler',
title:'Betonarme Statik Projede Yönetmelik ve Standartlar: TBDY, TS 500 ve Tasarım Esasları',
description:'Betonarme statik proje hazırlanırken deprem, betonarme tasarım, yükler ve malzeme koşulları için kullanılan temel yönetmelik ve standartları inceleyin.',
category:'Yönetmelikler ve Standartlar',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik proje hazırlanırken tasarım kabulleri, yük tanımları, malzeme özellikleri, analiz yöntemleri ve detaylandırma kuralları yürürlükteki mevzuat çerçevesinde belirlenir. Türkiye\'de deprem etkileri ve taşıyıcı sistem koşulları için TBDY, betonarme elemanların tasarımı için TS 500 ve ilgili diğer standartlar birlikte değerlendirilir. Proje başlangıcında uygulanacak güncel baskıların ve mevzuat değişikliklerinin resmi kaynaklardan doğrulanması gerekir.',
sections:[
{
heading:'TBDY 2018\'in rolü',
paragraphs:
['Türkiye Bina Deprem Yönetmeliği (TBDY 2018), deprem bölgesinde yapılacak yapıların deprem etkileri karşısında güvenli davranışını sağlamayı amaçlayan birincil mevzuattır. Yapının performans hedefini, deprem etkisinin hesaplanmasını, yapısal düzensizlik kurallarını ve taşıyıcı sistem detaylandırma koşullarını belirler.','TBDY 2018, bina anlamındaki yapılar için farklı performans seviyelerini tanımlar ve her seviyeye uygun tasarım kriterlerini belirler. Yönetmelik, düzenli aralıklarla güncellenir; bu nedenle proje başlangıcında ve tasarım sürecinde güncel sürümün kontrol edilmesi zorunludur.']
},
{
heading:'TS 500 ve betonarme tasarımı',
paragraphs:
['TS 500 Betonarme Yapıların Tasarım ve Kuralları, betonarme elemanların dayanım tasarımını, donatı detaylandırmasını, hizmet koşulu kontrollerini ve malzeme uygunluk şartlarını düzenler. Eğilme, kesme, burulma, eksenel yük ve zımbalama gibi temel tasarım durumları için hesap yöntemleri sunar.','TS 500, TBDY 2018 ile birlikte okunmalıdır. TBDY 2018 deprem etkilerinin belirlenmesi ve yapısal sistem kurallarını düzenlerken; TS 500 eleman kesitlerinin boyutlandırılması ve donatı detaylandırılması için teknik esasları sağlar. Her iki dokümanın birlikte uygulanması, güvenli ve uygun bir betonarme tasarım için gereklidir.']
},
{
heading:'Yükler ve malzeme standartları',
paragraphs:
['Betonarme tasarımında yüklerin tanımlanması için TS 498 Yapılar için Etkiler ve Yükler Standardı ve ilgili deprem yönetmeliği hükümleri kullanılır. Binaya etkiyen düşey yükler, kar yükleri, sıcaklık etkileri ve diğer özellik yükler bu standart çerçevesinde belirlenir.','Beton ve çelik malzeme özellikleri için TS 708 Beton Atölye Uygulamaları, TS EN 206 Beton standardı ve çelik donatı için ilgili TS standartları referans alınır. Malzeme sınıfları, dayanım kontrolleri ve üretim uygunluk belgeleri proje koşullarına göre belirlenir.']
},
{
heading:'Dokümanlar birlikte nasıl kullanılır?',
paragraphs:
['Betonarme proje sürecinde yük tanımlama (TS 498), deprem etkilerinin hesaplanması ve yapısal sistem kuralları (TBDY 2018), eleman boyutlandırma ve donatı detaylandırma (TS 500) ve malzeme uygunluk koşulları (ilgili TS ve EN standartları) birbirini tamamlayan katmanlar oluşturur.','Bu dokümanların birlikte kullanımı, tasarım kararlarının tutarlı olmasını sağlar. Örneğin TBDY 2018\'in öngördüğü deprem detaylandırma koşulları, TS 500\'ün donatı kurallarıyla uyumlu uygulanmalıdır. Benzer şekilde, malzeme seçimleri her iki dokümanın koşullarını da karşılamalıdır.']
},
{
heading:'Güncellik ve proje sorumluluğu',
paragraphs:
['Yönetmelik ve standartların güncel sürümleri, resmi kurumların yayınladığı bültenler ve değişiklik/addendum dokümanları takip edilmelidir. Eski sürümlere dayanan projeler, güncel mevzuat koşullarını karşılamadığı için ek revizyon ve maliyet risklerine yol açabilir.','Proje sorumlusu mühendis, applicable mevzuatın yürürlük tarihlerini, değişiklik durumlarını ve proje onayı sürecinde talep edilen belge gereksinimlerini takip etmekle yükümlüdür. Her projede güncel mevzuat kontrolü yapılmalı ve proje dosyasında kullanılan sürümler belgelenmelidir.']
}
],
related:['betonarme-statik-proje-sureci','betonarme-deprem-tasarimi','betonarme-donati-detaylari']
},
{
slug:'betonarme-donati-detaylari',
title:'Betonarme Statik Projede Donatı Detaylandırması: Kenetlenme, Bindirme ve Pas Payı',
description:'Betonarme statik projede donatı düzeninin aderans, kenetlenme, bindirme, sargılama, pas payı ve sahada uygulanabilirlik açısından önemini inceleyin.',
category:'Uygulama ve Detaylandırma',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik projede hesaplanan kesit kapasitesinin sahada elde edilebilmesi, donatının doğru konumlandırılmasına ve detayların eksiksiz tarif edilmesine bağlıdır. Kenetlenme, bindirme, etriye düzeni, sargılama ve pas payı gibi koşullar kuvvet aktarımını, sünekliği ve dayanıklılığı etkiler. Donatı paftaları yalnızca miktar bilgisi vermemeli; imalat ve uygulama sırasında doğru yerleşimi mümkün kılmalıdır.',
sections:[
{
heading:'Donatı ve aderans ilişkisi',
paragraphs:
['Aderans, beton ile çelik donatı arasındaki kayma direncidir ve betonarme elemanların birlikte çalışmasının temelini oluşturur. Kabartmalı çubuklar, düz çubuklara göre daha iyi aderans sağlar; ancak bu aderansın sürekliliği beton kalitesi, donatı yerleşimi ve kenetlenme koşullarına bağlıdır.','Yeterli aderans sağlanabilmesi için donatının yeterli beton örtüsü ile çevrilmesi, çubuk aralıklarının döküm ve vibrasyon imkanı bırakacak şekilde düzenlenmesi ve kenetlenme boylarının yönetmelik koşullarına uygun sağlanması gerekir. Kısıtlı beton örtüsü veya yoğun donatı, aderans kapasitesini olumsuz etkileyebilir.']
},
{
heading:'Pas payı ve dayanıklılık',
paragraphs:
['Pas payı, donatının yüzeyinden beton dış yüzeyine kadar olan minimal mesafedir ve betonun korozyon etkilerine karşı donatıyı korumak için gereklidir. Pas payı miktarı; yapı ortamının etki sınıfına, beton sınıfına, eleman türüne ve yangın dayanımı gereksinimine göre belirlenir.','Yanıcı ortamlar, deniz kenarı veya yüksek nem koşullarında pas payı artırılmalı veya beton örtüsü kalitesinin sağlanması için ek önlemler alınmalıdır. Uygulama sırasında pas payını korumak için separators kullanılması, pas payı toleranslarının kontrol altında tutulması ve beton döküm öncesi donatı konumlarının doğrulanması gereklidir.']
},
{
heading:'Kenetlenme ve bindirme boyları',
paragraphs:
['Kenetlenme boyu, bir donatı çubuğunun kuvveti beton içerisine güvenli biçimde aktarabilmesi için gereken minimum gömme uzunluğudur. Bu uzunluk; çelik ve beton dayanımlarına, çubuk çapına, aderans koşullarına ve eleman konumuna göre değişir.','Bindirme (splicing), donatı çubuklarının belirli bir uzunlukta üst üste getirilmesiyle kuvvet aktarımının sağlandığı yöntemdir. Bindirme noktalarının maksimum moment veya kesme kuvvetinin en yüksek olduğu bölgelerden uzaklaştırılması, yoğun donatı oluşturacak bölge kaçınması ve bindirme noktalarının farklı katlarda kademeli (staggered) placement yapılması önerilir.']
},
{
heading:'Etriye ve sargılama',
paragraphs:
['Etriye ve sargı donatıları, kolon ve perdelerde kesme dayanımına katkı sağlamanın yanında beton örtüsünün spalling (parçalanma) önlenmesine ve çekirdek betonun sınırlı basınç altında korunmasına yardımcı olur. Deprem yükü altında sünek davranış sergileyebilen elemanlar için etriye detaylandırması kritik öneme sahiptir.','Etriye kanca uçlarının doğru açıyla bükülmesi, çekirdek betonun etkin çapa dahil olması ve etriye aralıklarının plastik mafsal bölgelerinde azaltılması gibi detaylar, deprem detaylandırmasının ayrılmaz parçalarıdır. Etriye yerleşiminin saha kontrolünde, kanca açısı, aralık ve çap yönetmelik koşullarına uygunluğu doğrulanmalıdır.']
},
{
heading:'Pafta okunabilirliği ve saha kontrolü',
paragraphs:
['Uygulama paftaları, çubuk markaları (bar mark), kesitler, donatı çizelgeleri ve aplikasyon bilgileri içermelidir. Paftalar sahada çelik bağlama ekibi tarafından okunabilir, ölçülebilir ve imalata uygun bilgi sunmalıdır. Donatı aplikasyonu sırasında çubuk numaraları, konumları, yönleri ve bağlantı detayları açıkça tanımlanmalıdır.','Saha denetiminde pas payı blokları, çubuk aralıkları, etriye yerleşimi, kenetlenme ve bindirme uzunlukları ile beton örtü kalitesi düzenli olarak kontrol edilmelidir. Revizyon yapılan paftaların sahaya eksiksiz yansıması, eski versiyonların toplanması ve güncel revizyonun çelik ekibe iletilmesi uygulama hatalarını önlemek için gereklidir.']
}
],
related:['betonarme-yapi-elemanlari','betonarme-statik-proje-sureci','betonarme-yonetmelikler']
},
{
slug:'betonarme-dosme-sistemleri',
title:'Betonarme Statik Projede Döşeme Sistemleri: Kirişli, Kirişsiz ve Plak Tasarımı',
description:'Betonarme döşeme sistemlerinin statik proje kapsamında yük aktarımı, çalışma yönü, sehim, zımbalama ve mimari açıklıklarla ilişkisini değerlendirin.',
category:'Betonarme Eleman Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik projede döşeme sistemi seçimi; açıklıklar, kullanım yükleri, mimari düzen, tesisat geçişleri ve düşey taşıyıcıların yerleşimiyle birlikte yapılır. Kirişli, kirişsiz veya farklı plak çözümlerinde yüklerin hangi doğrultuda ve hangi elemanlara aktarıldığı belirlenmelidir. Eğilme dayanımının yanında sehim, çatlak, titreşim ve gerekli durumlarda zımbalama kontrolleri de tasarımın parçasıdır.',
sections:[
{
heading:'Döşeme davranışının temelleri',
paragraphs:
['Betonarme döşeme, genellikle bir plak olarak davranan ve üzerinde uygulanan düşey yükleri mesnetlere aktaran yatay bir elemandır. Plak davranışı, döşemenin kalınlığının açıklığına göre göreli olarak küçük olmasından ve yüklerin iki yöne de aktarılabilmesinden kaynaklanır.','Döşemenin mesnet koşulları ( basit mesnetli, devamlı, ankastre) iç kuvvet dağılımını ve sehim davranışını doğrudan etkiler. Mesnet arası açıklık, döşeme kalınlığı, malzeme özellikleri ve yük büyüklüğü birlikte değerlendirilerek uygun sistem seçimi yapılır.']
},
{
heading:'Tek ve çift doğrultuda çalışan döşemeler',
paragraphs:
['Tek doğrultuda çalışan döşemeler, yüklerin çoğunlukla kısa kenar doğrultusundaki mesnetlere aktarıldığı sistemlerdir. Çift doğrultuda çalışan döşemelerde ise yükler her iki yöndeki mesnetlere paylaşılır. Yük dağılımı, döşeme geometrisi ve mesnet koşullarına bağlı olarak değişir.','Kenar uzunlukları oranı basit bir yükleme paylaşımı kuralı sunabilir; ancak gerçek davranış, döşemenin rijitliği, mesnet koşulları ve yük dağılımının birlikte değerlendirilmesini gerektirir. Aşırı basitleştirilmiş oran kuralları yerine, analiz sonuçları ve mühendislik değerlendirmesiyle karar verilmelidir.']
},
{
heading:'Kirişli ve kirişsiz sistemler',
paragraphs:
['Kirişli döşeme sistemlerinde döşeme plakları kirişler aracılığıyla kolon ve perdeye aktarılır. Kirişler, döşeme yüklerini daha verimli şekilde taşır ve daha zayıf kalınlıklı döşeme plaklarına imkân tanır. Kirişsiz (düz plaka veya düz kalas) sistemlerde ise döşeme doğrudan kolonlara oturur; kolon başına zımbalama kontrolü ve sehim sınırlamaları tasarım kriterleri arasında yer alır.','Kirişsiz sistemler, daha az kalıplama ve yüksek kat yüksekliği esnekliği sunar; ancak zımbalama dayanımı ve sehim kontrolü daha dikkatli ele alınmalıdır. Kirişli sistemler ise daha öngörülebilir davranış ve kolay tesisat geçişi sağlarken, daha fazla kalıp maliyeti ve yapı yüksekliği gereksinimi getirebilir.']
},
{
heading:'Servis verilebilirlik ve dayanıklılık',
paragraphs:
['Döşeme tasarımı yalnızca göçme dayanımı ile sınırlı değildir. Sehim, çatlak genişliği, titreşim ve yangın dayanımı gibi hizmet koşulu kontrolleri, kullanıma elverişlilik ve dayanıklılık açısından kritik öneme sahiptir. Özellikle geniş açıklıklı döşemelerde sehim ve titreşim kontrolleri belirleyici hale gelebilir.','Çatlak kontrolü, donatı çapı ve aralığı, beton örtüsü ve malzeme kalitesi ile ilişkilidir. Yangın dayanımı hesabında beton örtü kalınlığı, donatı konumu ve eleman ısınma davranışı dikkate alınmalıdır. Dayanıklılık tasarımı, çevresel etki sınıfına uygun beton örtü ve malzeme seçimlerini gerektirir.']
},
{
heading:'Boşluklar, tesisat ve uygulama',
paragraphs:
['Döşemelerde açılan boşluklar (boru geçişleri, asansör boşlukları, merdiven boşlukları) yük aktarım yolunu etkiler ve etrafında takviye donatısı gerektirebilir. Boşluk konumu ve büyüklüğü, döşeme tasarımının erken aşamalarında belirlenmeli ve taşıyıcı sistem üzerindeki etkisi değerlendirilmelidir.','Tesisat geçişleri için ayrilan kalas veya ön gerilmeli delikler, döşeme kesitinin zayıflatmadığı şekilde planlanmalıdır. Uygulama sırasında donatı yerleşimi, boşluk takviyeleri ve tesisat koordinasyonu düzenli olarak kontrol edilmeli; saha değişiklikleri proje onay sürecine tabi tutulmalıdır.']
}
],
related:['betonarme-yapi-elemanlari','betonarme-tasiyici-sistemler','betonarme-donati-detaylari']
},
{
slug:'betonarme-kolon-tasarimi',
title:'Betonarme Kolon Tasarımı: Statik Projede Eksenel Kuvvet, Eğilme ve Narinlik',
description:'Betonarme kolonların eksenel kuvvet-moment etkileşimi, iki eksenli eğilme, narinlik, P-Delta etkileri ve deprem detaylandırmasını inceleyin.',
category:'Betonarme Eleman Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme kolon tasarımı, düşey yüklerin temele aktarılmasının yanı sıra yatay etkiler altında taşıyıcı sistemin dayanım ve stabilitesinin korunmasını hedefler. Eksenel kuvvet ile eğilme momentlerinin etkileşimi, iki eksenli davranış, narinlik ve ikinci mertebe etkileri birlikte değerlendirilir. Kolon kesiti ve donatı düzeni belirlenirken katlar boyunca düşey süreklilik, kiriş-kolon birleşimleri ve deprem detaylandırma koşulları da kontrol edilmelidir.',
sections:[
{
heading:'N-M etkileşimi ve eksenel yük düzeyi',
paragraphs:
['Betonarme kolonlar, ideal koşullarda yalnızca eksenel basınç altında değil, aynı zamanda her iki yönde eğilme momenti ile birlikte çalışır. Eksenel yükün azalmasıyla moment kapasitesinin arttığı, eksenel yükün artmasıyla moment kapasitesinin düştüğü bir etkileşim diyagramı tasarımı yönlendirir. Düşük eksenel yük düzeyinde eğilme davranışı baskınken, yüksek eksenel yükte basınç governing hale gelir.','Tasarımda, kolonun her iki ana eksen için taşıması gereken moment kombinasyonları belirlenir. Bu kombinasyonlar, yüklerin yatay yük kayma dağılımından kaynaklanan momentleri ve düşey yüklerin asimetrik dağılımından doğan momentleri içerir. Etkileşim diyagramı üzerinde çalışma noktası, donatı miktarının ve kesit boyutlarının belirlenmesinde kullanılan temel araçtır.']
},
{
heading:'Çift eksenli eğilme ve donatı yerleşimi',
paragraphs:
['Gerçek koşulda kolonlar, iki yönde eşzamanlı moment etkisi altındadır. Tek eksenli eğilme varsayımı, güvenlik açısından yanlı sonuçlar verebilir. Bu nedenle tasarım, çift eksenli eğilme etkileşimi göz önüne alınarak yapılmalıdır. Donatı yerleşimi, köşe çubuklarının her iki yönde de etkin olması ve taraf donatılarının moment etkilerine karşı yeterli kapasite sağlaması ilkesine göre düzenlenir.','Boyuna donatı, kesit köşelerinde yoğunlaştırılır ve etriye ile birbirine bağlanır. Çubuk sayısı ve çapı, hesapla bulunan donatı alanına göre belirlenir; ancak uygulama kolaylığı ve minimum donatı oranı koşulları da gözetilmelidir. Yoğun donatı, beton dökümünü ve vibrasyonu zorlaştırabilir; bu nedenle çubuk aralıkları ve kesit boyutları birbiriyle uyumlu seçilmelidir.']
},
{
heading:'Enine donatı, etriye ve sargılama',
paragraphs:
['Enine donatı (etriye ve sargı), kolonun kesme dayanımına katkı sağlamanın yanında boyuna donatının burulmasını önler ve çekirdek betonun basınç altında korunmasına yardımcı olur. Deprem yükü altında çevrimsel yüklenme sırasında etriye sıklığı ve detaylandırması, kolonun sünek davranışını belirleyen kritik faktörlerdir.','Etriye kanca uçlarının 135 derece ile bükülmesi, çekirdek betonun etkin çapa dahil olması ve plastik mafsal bölgelerinde etriye aralığının azaltılması, deprem detaylandırmasının temel öğeleridir. TS 500 eleman kesit tasarımı ve donatı kurallarını düzenlerken; TBDY 2018 deprem koşullarına özgü detaylandırma ve süneklik taleplerini belirler. Her iki dokümanın koşulları birlikte sağlanmalıdır.']
},
{
heading:'Narinlik, ikinci mertebe etkiler ve P-Delta',
paragraphs:
['Kolonun etkin boyu, mesnet koşulları ve kat yüksekliğine bağlı olarak belirlenir. Narinlik oranının aşırı olması, kolonun eğilme altında ikinci mertebe etkilere (P-Delta ve P-Delta efekti) duyarlı hale gelmesine yol açar. Bu etkiler, ek moment oluşturarak kolonun kapasitesini düşürebilir ve stabilite sorunlarına neden olabilir.','İkinci mertebe analiz, kolonun çatallanma yükü ve göreli yatay ötelenme limitsizliklerini içeren bir kontrol çerçevesidir. Analiz modeli, kolonların eğilme rijitliğini (EI) ve sistemik荷paylaşımını doğru temsil etmelidir. Narinlik kontrolü, yalnızca kolonun kendi boyuna değil, kat yüksekliğine ve komşu elemanların rijitliğine bağlı global bir değerlendirme gerektirir.']
},
{
heading:'Kolon-kiriş birleşimi ve düğüm bölgesi',
paragraphs:
['Kolon-kiriş birleşimleri, moment aktarımının gerçekleştiği ve iç kuvvetlerin yön değiştirdiği kritik bölgelerdir. Deprem etkisinde bu bölgede plastik mafsal oluşabilir; bu nedenle birleşim bölgesinde donatı sürekliliği, kenetlenme boyları ve etriye detayları özel attention gerektirir.','Düğüm bölgesinde kiriş donatılarının kolon içine yeterli uzunlukta kenetlenmesi, kolon boyuna donatılarının kiriş momentlerine karşı katkı sağlaması ve düğüm bölgesinde sıkıştırma etrinin devam etmesi, kuvvet aktarımının güvenilirliğini sağlar. Birleşim bölgesindeki beton kalitesi ve yoğunluk, uygulama sırasında özellikle kontrol edilmelidir.']
},
{
heading:'Saha kontrolü ve uygulama doğrulaması',
paragraphs:
['Kolon donatı aplikasyonu sırasında çubuk sayıları, çaplar, konumlar ve etriye aralıkları proje paftalarıyla karşılaştırılarak doğrulanmalıdır. Pas payı blokları, çubuk bindirme noktaları ve kenetlenme uzunlukları, döküm öncesi kontrol listeleriyle sistematik biçimde denetlenir.','Beton dökümü sırasında kolon kalıbının iç kısmının vibrasyonla doygun hale getirilmesi, segregation (ayrışma) önlenmesi ve kür sürecinin uygun yönetilmesi, betonun sonunda beklenen dayanımı göstermesini sağlar. Saha denetiminde yapılan görsel ve ölçü kontrolleri, tasarım varsayımlarının sahada gerçekleştiğini doğrular.']
}
],
related:['betonarme-yapi-elemanlari','betonarme-donati-detaylari','betonarme-deprem-tasarimi','betonarme-tasiyici-sistemler']
},
{
slug:'betonarme-kiris-tasarimi',
title:'Betonarme Kiriş Tasarımı: Statik Projede Eğilme, Kesme ve Burulma Kontrolleri',
description:'Betonarme kirişlerin yük aktarımı, eğilme, kesme, burulma, sehim, çatlak ve kiriş-kolon birleşim detaylarının tasarımını ele alın.',
category:'Betonarme Eleman Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme kiriş tasarımı, döşeme ve diğer elemanlardan gelen etkilerin kolon ve perdelere güvenli biçimde aktarılmasını sağlar. Eğilme momenti, kesme kuvveti ve gerekli durumlarda burulma etkileri; sehim, çatlak ve donatı detaylandırma koşullarıyla birlikte incelenir. Deprem tasarımında kiriş uç bölgelerinin sünek davranışı ve kiriş-kolon birleşimlerinin kuvvet aktarım kapasitesi ayrıca önem taşır.',
sections:[
{
heading:'Yük aktarımı ve kiriş davranışı',
paragraphs:
['Kiriş, üzerinde taşıdığı döşeme yüklerini mesnetlere ileten ara elemandır. Döşemeden kirişe yük aktarımı, döşemenin çalıştığı doğrultuya (tek veya çift yönlü) ve rijitlik dağılımına bağlı olarak gerçekleşir. Kirişin kendisi de kendi ağırlığını ve üzerine gelen duvar, tesisat ve diğer kalıcı yükleri taşır.','Kirişin mesnet koşulları (basit mesnetli, devamlı, ankastre) iç kuvvet dağılımını ve sehim davranışını doğrudan etkiler. Devamlı kirişlerde mesnet bölgesinde negatif moment, açıklık ortasında pozitif moment oluşur. Bu moment dağılımı, donatı yerleşiminin her iki bölgede farklı olarak tasarlanmasını gerektirir.']
},
{
heading:'Eğilme tasarımı ve boyuna donatı',
paragraphs:
['Eğilme tasarımı, kirişin çekme bölgesinde oluşan gerilmeleri karşılamak için gerekli boyuna donatı miktarının belirlenmesini kapsar. TS 500\'ün sunduğu gerilme bloğu yaklaşımı, betonun basınç dağılımını ve çeliğin çekme kuvvetini dengeye getirerek需要的 donatı alanını hesaplar. Tek donatılı ve çift donatılı kesit tasarımları, basınç bölgesi davranışına ve moment kapasitesine göre seçilir.','Çift donatılı kesit, basınç bölgesinde de donatı bulunmasını öngörür ve özellikle deprem koşullarında süneklik talebini karşılamak için tercih edilir. Basınç donatısı, creep ve shrinkage etkilerine karşı uzun süreli sehim kontrolüne katkı sağlar. TS 500, donatı oranı sınırlarını ve aşırı donatılı kesit oluşmasını önleyen kuralları belirler.']
},
{
heading:'Kesme tasarımı ve enine donatı',
paragraphs:
['Kesme, kirişlerde eğilme kırılmasından önce gerçekleşebilecek narin bir kırılma modudur. Kesme dayanımı, betonun kendi katkısı ve enine donatı (etrive veya eğik çubuk) katkısının birlikte değerlendirilmesiyle hesaplanır. Kesme momentinin yüksek olduğu mesnet bölgelerinde, etriye sıklığı artırılarak kesme kapasitesi güçlendirilir.','Kesme tasarımı, betonun kesme çatlatma kuvveti ve maksimum kesme dayanımı arasındaki sınırların birlikte kontrol edilmesini gerektirir. Etriye çapı, aralığı ve kanca detayları, TS 500\'ün minimum ve maksimum koşullarına uygun belirlenir. Deprem koşullarında TBDY 2018\'in öngördüğü kapasite tasarımı yaklaşımı, kesme donatısının eğilme donatısından önce akmasını önleyecek şekilde detaylandırılmasını talep eder.']
},
{
heading:'Burulma davranışı ve tasarımı',
paragraphs:
['Burulma, kirişin eksenel doğrultuda döndürülme eğilimidir ve genellikle asimetrik yükler, eğik kirişler veya uyumsuz mesnet koşulları sonucu oluşur. Tam burulma (kapasite) ve denge burulması olmak üzere iki temel yaklaşım vardır. Burulma etkileri, eğilme ve kesme ile birlikte değerlendirildiğinde donatı tasarımı karmaşıklaşır.','Burulma donatısı, kapalı etriye ve burulma boyuna çubuklarının birleşimiyle sağlanır. Kapalı etriye uçlarının özel olarak bükülmesi, burulma kuvvetlerinin güvenli aktarımı için gereklidir. Gerçek koşulda pure burulma nadiren görülür; eğilme-burulma etkileşimi ve kesme-burulma birleşimi genellikle birlikte ele alınmalıdır.']
},
{
heading:'Sehim, çatlak kontrolü ve hizmet koşulları',
paragraphs:
['Sehim kontrolü, kirişin kullanım yükleri altında aşırı eğilmemesini güvence altına alır. Aşırı sehim, çatılarda su birikmesine, duvar ve bölme elemanlarında hasara ve estetik sorunlara yol açabilir. Etkin atalet momentii (cracked ve uncracked section), yük süresi (creep) ve mesnet koşulları sehim hesabında dikkate alınmalıdır.','Çatlak genişliği kontrolü, donatı gerilmesi, çubuk çapı ve aralığı, beton örtüsü ve yük seviyesi ile ilişkilidir. Aşırı çatlak, donatı korozyonuna ve dayanıklılık kaybına zemin hazırlar. TS 500, hizmet koşulunda çatlak genişliği ve sehim için kabul edilebilir sınırları belirler; bu kontroller dayanım kontrolünden ayrı olarak yapılmalıdır.']
},
{
heading:'Birleşim detayları ve donatı sürekliliği',
paragraphs:
['Kiriş-kolon ve kiriş-perde birleşimlerinde moment ve kesme kuvvetlerinin güvenli aktarımı, donatı kenetlenme ve bindirme detaylarıyla sağlanır. Birleşim bölgesinde kiriş üst donatılarının kolon içine yeterli uzunlukta taşınması, alt donatıların mesnet üzerinde kesilmemesi veya dikkatli detaylandırılması gerekir.','Deprem koşullarında kiriş uçlarında plastik mafsal oluşabilir; bu bölgelerde etriye sıklığı artırılmalı ve beton örtü korunmalıdır. Kiriş donatılarının sürekliliği, deprem altında beklenen sünek mekanizmanın oluşması için ön koşuldur. Uygulama sırasında donatı konumları, çubuk bağlama ve birleşim detayları düzenli olarak saha denetimine tabi tutulmalıdır.']
}
],
related:['betonarme-yapi-elemanlari','betonarme-dosme-sistemleri','betonarme-donati-detaylari','betonarme-kolon-tasarimi']
},
{
slug:'betonarme-perde-tasarimi',
title:'Betonarme Perde Tasarımı: Statik Projede Yerleşim, Rijitlik ve Kesme Güvenliği',
description:'Betonarme perdelerin taşıyıcı sistem içindeki yerleşimini, rijitlik ve burulma davranışını, gövde donatısını, sınır elemanlarını ve temel bağlantısını inceleyin.',
category:'Taşıyıcı Sistem Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme perde tasarımı, yapının yatay rijitlik ve dayanım gereksinimlerinin karşılanmasında önemli bir statik proje çalışmasıdır. Perde konumu ve sürekliliği, plan düzlemindeki burulma davranışını ve kuvvet dağılımını etkiler. Kesme ve eğilme kontrollerinin yanı sıra gövde donatısı, sınır elemanları, bağ kirişleri ve perde-temel bağlantısı bir bütün olarak tasarlanmalıdır.',
sections:[
{
heading:'Perde yerleşimi ve sistem etkisi',
paragraphs:
['Perdelerin plan üzerinde yerleşimi, yapının rijitlik merkezi ile kütle merkezi arasındaki uyumu doğrudan etkiler. Simetrik veya çift simetrik yerleşim, burulma etkisini azaltırken; asimetrik yerleşim, plan düzensizliğine ve beklenmeyen burulma davranışına yol açabilir. Perde yerleşimi, mimari fonksiyon, açıklık geçişleri ve mekanik tesisat kısıtlarıyla koordineli belirlenmelidir.','Perde sayısı ve yoğunluğu, yapının hedeflenen yer periyodunu, kat ötelenme sınırlarını ve yatay yük taşıma kapasitesini etkiler. Çok sayıda perde, rijitliği artırır ancak zemin ile yapı arasındaki etkileşimi ve temel maliyetini değiştirir. Az sayıda perde ise daha esnek bir sistem oluşturur; ancak burulma ve yerel hasar riski artabilir.']
},
{
heading:'Rijitlik, burulma ve yatay yük davranışı',
paragraphs:
['Perde duvarlar, büyük eksenel rijitlikleri sayesinde yatay yükleri (rüzgar ve deprem) kendilerine çekerek karşılar. Perdego cavisi (shear wall) davranışı, gövdede oluşturduğu moment ve kesme kuvvetiyle karakterizedir. Rijitlik dağılımı, kat başına kayma kuvvetinin perdeler arasında nasıl paylaşıldığını belirler.','Burulma, perdelerin plan üzerindeki asimetrik yerleşimi veya kütle-rijitlik merkezi uyumsuzluğu sonucu oluşur. Burulma düzensizliği, her perdeye farklı miktarda yatay kuvvet binmesine ve beklenmeyen hasar modlarına yol açabilir. TBDY 2018, burulma düzensizliğini tespit etmek için rijitlik merkezi ile kütle merkezi arasındaki eksantriksititeyi değerlendirmeyi öngörür.']
},
{
heading:'Gövde donatısı ve边界 elemanları',
paragraphs:
['Perde gövde donatısı, genellikle iki yönlü (x ve y) boyuna ve enine donatı ağından oluşur. Boyuna donatı, perde gövdesindeki eğilme momentlerini karşılar; enine donatı ise kesme dayanımına katkı sağlar ve boyuna donatının burulmasını önler. Perde gövdesindeki minimum donatı oranı, çatlak kontrolü ve narinlik önleme amacıyla belirlenir.','Uç elemanlar (boundary elements), perde tabanındaki yüksek eğilme momentlerinin oluştuğu bölgelerde özel donatı yoğunlaştırması gerektiren alanlardır. Bu bölgelerde boyuna donatı artırılır ve enine donatı sıklaştırılarak betonun basınç altında korunması sağlanır. Sınır elemanının tanım ve boyutlandırılması, eksenel yük düzeyi ve beton-silah gerilmesine bağlı olarak belirlenir.']
},
{
heading:'Kesme tasarımı ve narinlik kontrolü',
paragraphs:
['Perde duvarların kesme davranışı, gövde oranı (yükseklik/boy) ile ilişkilidir. Belirli bir oran altında eğilme dominant davranış sergilerken, belirli bir oran üstünde kesme dominant davranış gösterir. Kesme dominant perdeler, daha narin bir kırılma modu sergiler ve bu nedenle özellikle dikkatli detaylandırma gerektirir.','Kesme dayanımı, beton katkısı ve yatay (veya eğik) donatı katkısının birlikte değerlendirilmesiyle hesaplanır. Perde gövdesindeki kesme çatlatma önlemi, boyuna donatı miktarı ve kesit boyutlarıyla ilişkilidir. Deprem koşullarında TBDY 2018, perde kesme kapasitesinin eğilme kapasitesinden yüksek olmasını (kapasite tasarımı) öngörerek narin kesme kırılmasını engellemeyi hedefler.']
},
{
heading:'Bağ kirişleri ve boşluk detayları',
paragraphs:
['Perdelerde açılan pencere ve kapı boşlukları, kuvvet akışını kesintiye uğratır ve boşluk köşelerinde gerilme yoğunlaşmasına neden olur. Bu bölgelerde bağ kirişleri (spandrel) ve boşluk etrafındaki takviye donatıları, kesilmiş olan kuvvet yolunu köprüleyerek sürekliliği sağlar.','Bağ kirişleri, perde gövdesinin iki yanını birleştiren yatay elemanlardır ve kendi ekseninde eğilme ve kesme ile çalışır. Bağ kirişlerinin perde gövdesine yeterli uzunlukta kenetlenmesi ve donatı detaylarının doğru uygulanması, kuvvet aktarımının güvenilirliğini belirler. Boşluk üstü ve altındaki bağ kirişleri farklı boyutlarda olabilir; her ikisi de ayrı ayrı tasarlanmalıdır.']
},
{
heading:'Perde-temel bağlantısı ve yük aktarımı',
paragraphs:
['Perde duvarın tabanındaki eğilme momentleri ve kesme kuvvetleri, temele güvenli biçimde aktarılmalıdır. Perde-temel birleşiminde, perde boyuna donatılarının temele yeterli uzunlukta kenetlenmesi ve temel donatısının bu kuvvetleri karşılayacak şekilde tasarlanması gerekir.','Perde tabanındaki yüksek eksenel yük ve moment kombinasyonu, temel boyutlarını ve zemin gerilmelerini doğrudan etkiler. Perde altındaki radye veya taban plakası, eğilme ve zımbalama kontrolleriyle tasarlanırken; perde ile temel arasındaki kayma sürtünmesi ve kot farkı donatılarla güçlendirilmelidir. TBDY 2018, perde temel bağlantısında kuvvet aktarımının sürekliliğini ve temel kapasitesinin yeterliliğini talep eder.']
}
],
related:['betonarme-tasiyici-sistemler','betonarme-yapi-elemanlari','betonarme-deprem-tasarimi','betonarme-temel-sistemleri']
},
{
slug:'betonarme-analiz-modeli',
title:'Betonarme Yapı Analiz Modeli: Statik Projede Modelleme ve Doğrulama',
description:'Betonarme statik proje analiz modelinde geometri, rijitlik, yükler, kütle, mesnetler, diyafram, sonlu eleman ağı ve sonuç doğrulamasını inceleyin.',
category:'Statik Proje ve Dokümantasyon',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme statik proje analiz modeli, gerçek yapının davranışını temsil etmek üzere kurulan matematiksel ve sayısal sistemdir. Eleman idealizasyonları, kesit ve malzeme tanımları, mesnet koşulları, kütle ve yük kabulleri ile diyafram yaklaşımı sonuçları doğrudan etkiler. Modelin güvenilirliği yalnızca yazılım çözümüne değil; denge kontrollerine, deformasyonların ve iç kuvvet dağılımlarının mühendislik açısından doğrulanmasına bağlıdır.',
sections:[
{
heading:'Model idealizasyonu ve sadeleştirme prensipleri',
paragraphs:
['Gerçek yapı, sonsuz sayıda eleman ve bağlantıdan oluşur; ancak analiz modeli bu karmaşıklığın belirli bir kısmını temsil edecek şekilde sadeleştirilir. Idealizasyon, yapıyı oluşturan elemanların (döşeme, kiriş, kolon, perde) hangi boyut elemanlarıyla (çubuk, plak, kabuk) temsil edileceğini ve aralarındaki bağlantıların nasıl tanımlanacağını belirler.','Sadeleştirme kararları, analiz amacına göre değişir. Eleman boyutlandırması için genel bir iç kuvvet dağılımı yeterli olabilirken, yerel gerilme concentrated bölgelerinin incelenmesi daha ince bir mesh ve özel eleman tipleri gerektirir. Aşırı sadeleştirme, gerçek davranışın kaçırılmasına; aşırı detay, ise hesap maliyetinin artmasına ve yorumlanabilirliğin azalmasına neden olabilir.']
},
{
heading:'Geometri, rijitlik ve kesit tanımları',
paragraphs:
['Analiz modelinde kolon ve kirişlerin kesit boyutları, perde kalınlıkları, döşeme kalınlıkları ve açıklık uzunlukları doğru girilmelidir. Geometrik hata, tüm analiz sonuçlarına yayılır. Rijitlik tanımları, elemanların eğilme, eksiyel, kesme ve burulma rijitliklerini içermelidir; cracked section rijitlikleri veya efektif rijitlik çarpanları, analiz yöntemine göre dikkate alınmalıdır.','Betonarme elemanların rijitliği, beton elastisite modülü, kesit atalet momentii ve eleman uzunluğuna bağlıdır. Analiz programının kullandığı rijitlik formülasyonu ve birim sistemi kontrol edilmelidir. Kat yüksekliği, kolon serbest boyu ve mesnet koşullarının doğru girilmemesi, yanlış periyod ve iç kuvvet sonuçlarına yol açabilir.']
},
{
heading:'Kütle, yük ve birleşim tanımları',
paragraphs:
['Deprem analizi için gerekli kütle tanımları, döşeme ağırlığı, kalıcı yükler ve hareketli yüklerin belirli bir kombinasyonunu içermelidir. Kütlelerin doğru atanması, taban kesme kuvveti ve mod periyotlarını doğrudan etkiler. Yük birleşimleri, hangi yüklerin hangi kombinasyonda ve hangi güvenlik katsayılarıyla uygulanacağını tanımlar.','Mesnet ve birleşim koşulları, elemanların birbirine nasıl bağlandığını belirler. Rijit birleşimler moment aktarırken, basit mesnetler aktarmaz. Zemin-yapı etkileşimi, perdelerin ve yer katı kolonlarının tabanındaki mesnet koşullarını etkiler; yay veya spline ile modellenen yay mesnetler, zemin rijitliğini temsil edebilir.']
},
{
heading:'Diyafram, mesh ve FEM stratejileri',
paragraphs:
['Döşeme diyaframı, yatay yüklerin düşey elemanlara aktarılmasında rol oynar. Rijit diyafram varsayımı, aynı kat seviyesindeki tüm düşey elemanların aynı yatay ötelemeyi paylaşması anlamına gelir; esnek diyafram varsayımı ise döşeme içi deformasyonları dikkate alır. Diyafram rijitliğinin gerçekçi modellenmesi, özellikle düzensiz planlı yapılarda önem taşır.','Sonlu elemanlar yöntemiyle (FEM) plak veya kabuk elemanlarla modellenen döşemelerde, mesh boyutu ve eleman tipi sonuçların hassasiyetini etkiler. Çok ince mesh, hesap süresini artırırken; çok kaba mesh, gerilme yoğunlaşmalarını ve moment dağılımını kaçırabilir. Mesh yoğunlaştırma bölgeleri, yük uygulanan noktalar, boşluk kenarları ve mesnet bölgeleri olarak belirlenmelidir.']
},
{
heading:'Model doğrulama ve tutarlılık kontrolleri',
paragraphs:
['Modelin doğrulanması, sonuçların fiziksel gerçeklik ve mühendislik muhakemesiyle karşılaştırılmasını kapsar. Toplam düşey yükün dengesi, taban kesme kuvvetinin el ile hesapla karşılaştırılması, mod periyotlarının tecrübi değerlerle uyumu ve iç kuvvet dağılımının beklenen patterne sahip olması temel kontrol adımlarıdır.','Denge kontrolü, analiz modelinde uygulanan yüklerin toplamının tepki kuvvetleriyle dengeli olup olmadığını gösterir. Rijitlik merkezi ile kütle merkezi arasındaki eksantriksitite, burulma düzensizlik kontrolü ve göreli kat ötelenmeler, sistem davranışının fiziksel tutarlılığını değerlendirir. Doğrulama sürecinde tespit edilen tutarsızlıklar, modelin iyileştirilmesi için geri besleme sağlar.']
},
{
heading:'Analiz raporu ve dokümantasyon',
paragraphs:
['Analiz raporu, kullanılan program ve sürüm, model idealizasyonu, malzeme özellikleri, yük tanımları, mesnet koşulları, analiz yöntemi, sonuçlar ve yorumlamayı içeren kapsamlı bir dokümandır. Rapor, bağımsız bir değerlendirmenin model结果ları doğrulamasına imkân tanımalı ve tüm varsayımları açıkça belgelendirmelidir.','Raporlama sırasında, eleman numarası atamaları, kesit tanımları, yük kombinasyonları ve sonuç grafikleri standart ve okunabilir biçimde sunulmalıdır. Analiz modelinin versiyon kontrolü, revizyonların takibi ve farklı analiz senaryolarının karşılaştırılması, proje dokümantasyonunun ayrılmaz parçalarıdır.']
}
],
related:['betonarme-statik-proje-sureci','betonarme-tasiyici-sistemler','betonarme-deprem-tasarimi','betonarme-yapi-elemanlari']
},
{
slug:'mevcut-betonarme-bina-performans-analizi',
title:'Mevcut Betonarme Bina Performans Analizi ve Statik Değerlendirme Süreci',
description:'Mevcut betonarme binalarda rölöve, malzeme ve donatı tespiti, modelleme, performans analizi, hasar değerlendirmesi ve raporlama aşamalarını öğrenin.',
category:'Mevcut Yapı Değerlendirme',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Mevcut betonarme binaların performans analizi, yeni yapı statik projesinden farklı olarak yapının fiili durumunun ve mevcut malzeme özelliklerinin belirlenmesini gerektirir. Rölöve, hasar gözlemi, beton ve donatı bilgileri, geçmiş müdahaleler ve geoteknik veriler değerlendirme modelinin temel girdileridir. Analiz yöntemi ve performans hedefi ilgili mevzuata göre belirlenir; sonuçlar yapının kullanım ve güçlendirme kararlarına teknik dayanak oluşturur.',
sections:[
{
heading:'Mevcut bina rölövesi ve geometrik veri toplama',
paragraphs:
['Mevcut bina değerlendirmesinin ilk adımı, yapının geometrik verilerinin ölçülerek belgelenmesidir. Kolon ve perde kesitleri, kiriş yükseklikleri, döşeme kalınlıkları, açıklık uzunlukları, kat yükseklikleri ve plan düzeni saha ölçümleriyle tespit edilir. Eksik veya belirsiz geometrik veriler, analiz sonuçlarında significant belirsizliklere yol açar.','Rölöve çalışması, yalnızca ölçüm değil; aynı zamanda yapısal elemanların konumları, düşey süreklilik kontrolü, mevcut hasarların haritalandırılması ve geçmiş onarımların belgelenmesini içermelidir. Fotogrametri, lazer tarama ve dijital ölçüm teknikleri, büyük ölçekli veya erişimi zor projelerde veri toplama verimliliğini artırır.']
},
{
heading:'Bilgi düzeyi, karot ve donatı tespiti',
paragraphs:
['Mevcut yapı için bilgi düzeyi, elde edilen verilerin güvenilirliğini ve kapsamını tanımlar. Temel proje dokümanlarının bulunup bulunmadığı, malzeme test raporlarının durumu, donatı detaylarının belgelenip belgelenmediği ve yapı bakım kayıtlarının mevcutluğu bilgi düzeyini belirler.','Karot alma, betonun gerçek dayanımını laboratuvar koşullarında belirlemek için kullanılan en güvenilir yöntemdir. Karotların alınacağı bölgeler, yapısal elemanların stres durumu ve olası hasar seviyesi dikkate alınarak seçilmelidir. Donatı tespit cihazları (rebar locator, GPR) ile boyuna ve enine donatı konumları, çapları ve beton örtü kalınlıkları ölçülerek mevcut donatı detaylandırması belgelenir.']
},
{
heading:'Malzeme özelliklerinin belirlenmesi',
paragraphs:
['Mevcut betonarme yapılarda beton dayanımı, donatı özelliği ve aderans koşulları, projevarsayımlarından farklı olabilir. Karot dayanım testleri, rebound hammer ve ultrasonik pulse velocity gibi desteksiz testler, donatı kimyasal analizi ve metalurjik incelemeler malzeme özelliklerinin belirlenmesinde kullanılan yöntemlerdir.','Malzeme özelliklerinin belirlenirken, numune sayısı ve dağılımı istatistiksel güvenilirliği etkiler. Yapının farklı bölgelerinden alınan numuneler, beton dayanımındaki değişkenliği temsil etmelidir. Mevcut donatının kaynaklanabilirliği, korozyon durumu ve mekanik özellikleri de analiz parametrelerini etkileyen önemli faktörlerdir.']
},
{
heading:'Analiz modelinin kurulması',
paragraphs:
['Mevcut bina için analiz modeli, tespit edilen geometri, malzeme özellikleri ve donatı bilgileriyle kurulur. Mevcut yapıda düşey elemanların sürekliliği, mesnet koşulları ve diyafram davranışı yeni yapıdan farklılık gösterebilir. Modelde, mevcut hasarlar, kesit kayıpları ve donatı eksiklikleri mümkünse temsil edilmelidir.','Zemin-yapı etkileşimi ve temel koşulları, mevcut yapı için kritik önem taşır. Oturma kaynaklı yüklerin yeniden dağılımı, eğiklik ve farklı oturma etkileri analiz modeline yansıtılmalıdır. Mevcut yapıda farklı kat eklentileri, fonksiyon değişiklikleri ve taşıyıcı sistem müdahaleleri modelin idealizasyonunu etkiler.']
},
{
heading:'Doğrusal ve doğrusal olmayan analiz',
paragraphs:
['Doğrusal analiz, yapısal elemanların elastik davranış varsayımıyla iç kuvvet ve deformasyonları belirler. Mevcut binaların performans değerlendirmesinde, hafif hasar düzeyi ve genel davranış kontrolü için yeterli olabilir. Ancak, güçlü deprem etkisi altında beklenen davranışın tahmini için doğrusal olmayan analiz gerekebilir.','Doğrusal olmayan analiz, betonun çatlama, çeliğin akma ve narin kesme kırılması gibi gerçek malzeme davranışlarını temsil eder. Pushover analizi, zaman tanım alanı analizi ve kapasite spektrumu yöntemi farklı koşullarda tercih edilen tekniklerdir. Analiz yönteminin seçimi, performans hedefi, yapı düzensizlik düzeyi ve elde edilen verilerin güvenilirliğiyle uyumlu olmalıdır.']
},
{
heading:'Hasar değerlendirme ve raporlama',
paragraphs:
['Analiz sonuçları, mevcut hasar durumu ile birleştirilerek yapısal performans değerlendirilir. Hasar ölçütleri, eleman düzeyinde çatlak genişliği, beton parçalanması, donatı korozyonu ve deformasyon limitlerini içerebilir. Yapısal elemanların hasar durumu, performans seviyeleriyle eşleştirilerek genel bina değerlendirmesi yapılır.','Performans değerlendirme raporu, analiz yöntemleri, malzeme parametreleri, model varsayımları, hasar ölçütleri, değerlendirme sonuçları ve önerilen müdahale strategiesını içermelidir. Rapor, bağımsız gözden geçirilebilir ve karar verici mühendisler için anlaşılır biçimde hazırlanmalıdır. Mevcut yapı değerlendirme süreçleri, ilgili yönetmelik ve standartların güncel koşullarına uygun yürütülmelidir.']
}
],
related:['betonarme-statik-proje-sureci','betonarme-deprem-tasarimi','betonarme-analiz-modeli','betonarme-guclendirme-yontemleri']
},
{
slug:'betonarme-guclendirme-yontemleri',
title:'Betonarme Bina Güçlendirme Projesi: Mantolama, Perde İlavesi ve FRP',
description:'Betonarme güçlendirme projesinde performans ihtiyacının belirlenmesini, mantolama, perde, çelik ve FRP çözümlerini ve uygulama kontrollerini inceleyin.',
category:'Güçlendirme ve Onarım',
datePublished:'2026-12-11',
dateModified:'2026-12-12',
intro:'Betonarme bina güçlendirme projesi, mevcut taşıyıcı sistemin belirlenen performans hedefini karşılayabilmesi için gerekli müdahalelerin analiz ve tasarımla tanımlanmasını kapsar. Kolon veya kiriş mantolama, yeni perde eklenmesi, çelik elemanlar ve FRP gibi yöntemler yapının zayıflıkları, mimari kısıtları ve uygulama koşulları dikkate alınarak değerlendirilir. Güçlendirme kararı, mevcut binanın performans analizi ve bütün sistemin yeniden kontrolü üzerine kurulmalıdır.',
sections:[
{
heading:'Güçlendirme ihtiyacının belirlenmesi',
paragraphs:
['Güçlendirme kararı, mevcut yapının performans değerlendirmesinden elde edilen sonuçlarla başlar. Yapısal yetersizlikler, deprem yönetmeliği koşullarının karşılanmaması, fonksiyon değişikliği nedeniyle artan yükler, malzeme ilerlemesi veya mevcut hasarlar güçlendirme ihtiyacını doğurabilir.','Güçlendirme stratejisinin belirlenmesinde, eleman düzeyindeki mi yoksa sistem düzeyindeki mi bir müdahale gerektiği değerlendirilmelidir. Yetersizlik, tek bir elemanın kapasitesinden kaynaklanıyorsa lokal güçlendirme yeterli olabilirken, rijitlik düzensizliği veya burulma gibi sistemsel problemler daha kapsamlı bir müdahale gerektirir.']
},
{
heading:'Kolon ve kiriş mantolama yöntemleri',
paragraphs:
['Kolon mantolama, mevcut kolon kesitinin dışına yeni beton ve donatı eklenerek kesit ve dayanım artırma yöntemidir. Betonarmeli çerçeve mantolama (jacketing), çelik profil mantolama veya FRP ile sargılama gibi farklı teknikler mevcuttur. Her yöntemin avantajları, maliyeti, uygulama kolaylığı ve beklenen kapasite artışı farklıdır.','Betonarmeli mantolamada, mevcut kolon yüzeyinin pürüzleştirilmesi, bağlayıcı ajan uygulanması ve yeni donatı kafesinin mevcut boyuna donatıya kenetlenmesi gereklidir. Çelik mantulamada, profil ve dolgu betonunun birlikte çalışması için kayma bağları ve connection detayları tasarlanır. Mantolamanın yük aktarımı, mevcut kolonun yükünü taşımadığı sürede devralması gerektiğinden, boşluk doldurma ve ankraj detayları kritiktir.']
},
{
heading:'Perde ilavesi ve rijitlik artırma',
paragraphs:
['Yapının yatay rijitliğini artırmak veya burulma düzensizliğini gidermek için yeni perde duvarlar ilave edilebilir. Yeni perdeler, mevcut döşeme ve temel sistemiyle mekanik olarak bağlanmalı ve yükleri güvenli biçimde paylaşmalıdır. Perde ilavesi, yapının dinamik karakteristiğini değiştirir; mevcut çerçeve elemanlarındaki iç kuvvet dağılımını etkiler.','Perde ilavesi sonrası sistem analizi, yeni perde ve mevcut elemanların birlikte çalışmasını temsil etmelidir. Mevcut döşeme diyaframinin yeni perdeye kuvvet aktarabilmesi için kolektör donatısı veya transfer elemanları gerekebilir. Temel kapasitesinin yeni perde yüklerini karşılayıp karşılamadığı değerlendirilmeli; gerekiyorsa temel güçlendirme uygulaması yapılmalıdır.']
},
{
heading:'Çelik ve FRP ile güçlendirme',
paragraphs:
['Çelik plağı yapıştırma (bonded steel plate) ve fiber takviyeli polimer (FRP) sargılama, hızlı uygulama ve minimal kesit artışı sunan güçlendirme teknikleridir. Çelik plaka, epoksi yapıştırıcı ile beton yüzeyine bağlanarak eğilme veya kesme kapasitesini artırır. FRP sargılama ise kolon ve perdelerde konfines basınç sağlayarak sünekliği ve dayanımı artırır.','FRP sistemlerinin tasarımında, laminanın elastisite modülü, kalınlığı, fiber yönü ve beton yüzeyine aderans koşulları dikkate alınır. Uzun süreli yük altında epoksi yapıştırıcının creep davranışı, yüksek veya düşük sıcaklıklarda malzeme performansı ve yangın etkisi gibi çevresel faktörler değerlendirilmelidir. Yüzey hazırlığı, aderansın güvenilirliği için kritik öneme sahiptir.']
},
{
heading:'Temel güçlendirme ve yük aktarımı',
paragraphs:
['Üst yapı güçlendirmesi, temel kapasitesinin yetersiz kalması durumunda ek temel güçlendirmeyi gerektirebilir. Temel plakasının kalınlaştırılması, yeni kazık eklenmesi veya mikro kazık ile temel takviyesi gibi yöntemler kullanılabilir. Temel güçlendirme, mevcut yapının altından erişim, kazı güvenliği ve komşu yapı koruma önlemleri gibi kısıtlarla yapılır.','Güçlendirmede yük aktarımı, en kritik mühendislik sorunlarından biridir. Güçlendirilen elemanın yükü, mevcut sistemden yeni elemana kontrollü biçimde devralması gerekir. Bu, geçici destek sistemleri, yük aktarım donatıları, ankraj ve bağlayıcı detaylar ile sağlanır. Yük aktarımının tamamlanmadan güçlendirme elemanlarının devreye girmemesi, güvenli bir uygulama sırasının ön koşuludur.']
},
{
heading:'Uygulama sırası, doğrulama ve kalite kontrol',
paragraphs:
['Güçlendirme uygulaması, yüzey hazırlığı, existing hasar onarımı, kalıp ve donatı aplikasyonu, beton veya kompozit malzeme uygulaması ve kür süreci gibi aşamaları içerir. Her aşamanın tamamlanma koşulları ve kabul kriterleri önceden belirlenmelidir. Uygulama sırasında yapı kullanıma devam ediyorsa, geçici destek ve güvenlik önlemleri sürekli izlenmelidir.','Doğrulama, güçlendirme sonrası eleman veya sistemin beklenen performansı gösterdiğinin kanıtlanmasını kapsar. Yükleme deneyleri, ultrasonik test, çekme testleri veya görsel muayene gibi yöntemlerle malzeme aderansı, donatı konumu ve beton dolgu kalitesi kontrol edilir. Güçlendirme projesi, uygulama öncesi ve sonrası detaylı dokümantasyon ile tamamlanmalı ve gelecek değerlendirmeler için arşivlenmelidir.']
}
],
related:['mevcut-betonarme-bina-performans-analizi','betonarme-kolon-tasarimi','betonarme-kiris-tasarimi','betonarme-perde-tasarimi','betonarme-temel-sistemleri']
}
];
export function getArticle(slug:string){return articles.find(article=>article.slug===slug)}
