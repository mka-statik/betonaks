export type Article = { slug:string; title:string; description:string; category:string; datePublished:string; dateModified:string; intro:string; sections:{heading:string; paragraphs:string[]}[]; related:string[] };
export const articles: Article[] = [
{
slug:'betonarme-yapi-nedir',
title:'Betonarme Yapı Nedir? Temel İlkeler ve Taşıyıcı Sistem Mantığı',
description:'Betonarme yapıların nasıl çalıştığını, beton ve donatının görevlerini, yük aktarımını ve taşıyıcı sistem bileşenlerini mühendislik yaklaşımıyla öğrenin.',
category:'Betonarme Yapı Mühendisliğine Giriş',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Betonarme yapı, betonun basınç etkisindeki kapasitesi ile çeliğin çekme etkisindeki kapasitesinden birlikte yararlanan kompozit bir taşıyıcı sistemdir. Sistemin güvenilirliği yalnızca eleman dayanımına değil; yüklerin temelden zemine kadar kesintisiz ve kontrollü aktarılmasına bağlıdır.',
sections:[
{
heading:'Beton ve donatı neden birlikte kullanılır?',
paragraphs:[
'Beton, basınç gerilmelerini taşımada elverişli; çekme gerilmelerinde ise çatlama davranışı belirgin olan bir yapı malzemesidir. Betonarme çeliğin çekme kuvvetlerinin karşılanmasına katkı verir. Birlikte çalışma, aderans ve uygun detaylandırma sayesinde gerçekleşir.',
'Bu birliktelik kendiliğinden kusursuz değildir. Donatı konumu, pas payı, kenetlenme, bindirme, beton kalitesi ve uygulama toleransları tasarım varsayımlarının sahada sağlanmasını etkiler.'
]
},
{
heading:'Betonarme taşıyıcı sistemin temel bileşenleri',
paragraphs:[
'Döşemeler düşey yükleri kirişlere, doğrudan kolonlara veya perde duvarlara aktarabilir. Kirişler yükleri kolon ve perdelere iletir. Kolonlar ve perdeler düşey taşıyıcı sistemin ana bileşenleridir; temeller ise yapıdan gelen etkileri zemine aktarır. Gerçek yük yolu seçilen taşıyıcı sistem düzenine göre değişir.',
'Deprem etkisinde yatay yüklerin temelden üst yapıya ve üst yapıdan tekrar temele aktarılması için döşeme diyaframı, düşey taşıyıcı elemanlar, birleşimler ve temel sistemi birlikte değerlendirilmelidir.'
]
},
{
heading:'Yük yolu ve sistem bütünlüğü',
paragraphs:[
'Mühendislikte yük yolu, bir yükün uygulandığı noktadan başlayarak taşıyıcı elemanlar üzerinden mesnetlere ve zemine ulaşmasına kadar izlediği aktarım zinciridir. Süreklilik, rijitlik dağılımı, burulma davranışı ve eleman birleşimleri bu zincirin güvenilirliğini belirler.',
'Bir elemanın tek başına yeterli kesit kapasitesine sahip olması, bütün yapının güvenli olduğu anlamına gelmez. Taşıyıcı sistemin global davranışı, ikinci mertebe etkileri, göreli kat ötelemeleri ve temel-zemin etkileşimi de tasarım kapsamında ele alınır.'
]
},
{
heading:'Tasarımda hangi veriler gerekir?',
paragraphs:[
'Yapının kullanım amacı, geometrisi, kat adedi, açıklıkları, malzeme sınıfları, zemin ve temel koşulları, deprem tasarım parametreleri ve mimari kısıtlar tasarım girdilerinin başlıcalarıdır. Bu veriler proje özelinde doğrulanmalı; varsayımlar açıkça kaydedilmelidir.',
'Türkiye\'de betonarme tasarımında TBDY 2018, TS 500 ve ilgili diğer standartlar birlikte değerlendirilir. Yönetmeliklerin yürürlük ve değişiklik durumu, proje başlangıcında resmi kaynaklardan kontrol edilmelidir.'
]
}
],
related:['betonarme-yapi-elemanlari','betonarme-tasiyici-sistemler','betonarme-statik-proje-sureci']
},
{
slug:'betonarme-yapi-elemanlari',
title:'Betonarme Yapı Elemanları: Döşeme, Kiriş, Kolon, Perde ve Temel',
description:'Betonarme yapılardaki döşeme, kiriş, kolon, perde ve temel elemanlarının görevlerini ve birlikte çalışma prensiplerini açıklayan teknik rehber.',
category:'Taşıyıcı Sistem Elemanları',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Betonarme bir yapının davranışı, tek tek elemanların kapasitesinden çok bu elemanların oluşturduğu sistemin birlikte çalışmasına bağlıdır. Her eleman farklı iç kuvvetleri karşılar ve yük aktarım zincirinde belirli bir rol üstlenir.',
sections:[
{
heading:'Döşemeler',
paragraphs:[
'Döşemeler kullanım yüklerini ve kendi ağırlıklarını taşıyarak kirişlere, perdelere veya kolonlara aktarır. Tek doğrultuda ya da iki doğrultuda çalışan döşemeler, kirişli veya kirişsiz sistemler ve plak davranışı proje geometrisine göre değerlendirilir.',
'Sehim, çatlak kontrolü, titreşim, zımbalama ve yangın dayanımı gibi koşullar döşeme tasarımının yalnızca eğilme dayanımından ibaret olmadığını gösterir.'
]
},
{
heading:'Kirişler',
paragraphs:[
'Kirişler çoğunlukla döşemelerden gelen düşey yükleri kolon ve perdelere aktarır. Eğilme momenti ve kesme kuvveti temel tasarım etkileridir; deprem etkisinde süneklik, kapasite tasarımı ve birleşim bölgesi detayları önem kazanır.'
]
},
{
heading:'Kolonlar ve perdeler',
paragraphs:[
'Kolonlar eksenel kuvvet ve iki eksenli eğilme etkileri altında çalışabilir. Kesme güvenliği, narinlik, ikinci mertebe etkileri ve birleşim davranışı birlikte incelenir.',
'Perdeler yatay rijitlik ve dayanım sağlayarak deprem etkilerinin karşılanmasında önemli rol oynar. Perde yerleşimi, burulma düzensizliği, boşluklar, bağ kirişleri ve temel bağlantısı sistem davranışını etkiler.'
]
},
{
heading:'Temeller',
paragraphs:[
'Temeller üst yapıdan gelen kuvvetleri zemin ortamına aktarır. Tekil, sürekli, radye ve kazıklı temel seçenekleri zemin profili, yük düzeyi, oturma koşulları ve komşu yapı kısıtlarına göre değerlendirilir. Taşıma gücü kadar toplam ve farklı oturma da önemlidir.'
]
}
],
related:['betonarme-yapi-nedir','betonarme-tasiyici-sistemler','betonarme-temel-sistemleri']
},
{
slug:'betonarme-statik-proje-sureci',
title:'Betonarme Statik Proje Süreci: Verilerden Uygulama Paftalarına',
description:'Betonarme statik proje hazırlama aşamalarını; proje girdileri, taşıyıcı sistem seçimi, analiz, boyutlandırma, detaylandırma ve koordinasyon adımlarıyla inceleyin.',
category:'Statik Proje ve Dokümantasyon',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Betonarme statik proje, yalnızca analiz programında model kurup donatı sonuçları almak değildir. Mimari ve geoteknik girdilerin doğrulanmasıyla başlayan; taşıyıcı sistem kararları, hesap, detaylandırma, disiplin koordinasyonu ve uygulama dokümantasyonuyla tamamlanan bütünleşik bir mühendislik sürecidir.',
sections:[
{
heading:'Proje girdilerinin doğrulanması',
paragraphs:[
'Mimari planlar, kesitler, kat yükseklikleri, kullanım sınıfları, hareketli yükler, malzeme kabulleri ve geoteknik rapor proje başlangıcında incelenir. Eksik veya çelişkili veriler analiz öncesinde netleştirilmelidir.'
]
},
{
heading:'Taşıyıcı sistemin seçimi',
paragraphs:[
'Kolon ve perde aksları, açıklıklar, döşeme sistemi, düşey süreklilik ve temel çözümü mimari gereksinimlerle birlikte değerlendirilir. Rijitlik ve kütle dağılımı, burulma davranışı ve yapım uygulanabilirliği sistem kararlarını etkiler.'
]
},
{
heading:'Analiz, boyutlandırma ve kontrol',
paragraphs:[
'Üç boyutlu analiz modeli; eleman kesitleri, malzeme özellikleri, yükler, birleşimler ve mesnet koşullarını temsil etmelidir. Model sonuçları mühendislik muhakemesiyle kontrol edilir; denge, deformasyon, iç kuvvet dağılımı ve yönetmelik koşulları birlikte değerlendirilir.',
'Kesit tasarımında dayanım kontrollerinin yanında süneklik, stabilite, sehim, çatlak, zımbalama ve detaylandırma koşulları ele alınır. Yazılımın verdiği sonuçlar doğru model ve doğru kabullerle sınırlıdır.'
]
},
{
heading:'Detaylandırma ve uygulama paftaları',
paragraphs:[
'Donatı açılımları, kesitler, birleşim ve kenetlenme detayları, temel planları, aplikasyon bilgileri ve genel notlar birbiriyle tutarlı olmalıdır. Paftalar sahada okunabilir, ölçülebilir ve imalata elverişli bilgi sunmalıdır.'
]
},
{
heading:'Disiplinler arası koordinasyon',
paragraphs:[
'Statik proje; mimari, mekanik, elektrik ve geoteknik projelerle koordineli yürütülür. Şaftlar, tesisat geçişleri, döşeme boşlukları ve temel kotları gibi konuların geç çözülmesi taşıyıcı sisteme müdahale riskini artırır.'
]
}
],
related:['betonarme-yapi-nedir','betonarme-yapi-elemanlari','betonarme-tasiyici-sistemler']
},
{
slug:'betonarme-tasiyici-sistemler',
title:'Betonarme Taşıyıcı Sistemler: Çerçeve, Perde ve Karma Sistemler',
description:'Betonarme çerçeve, perde ve birleşik taşıyıcı sistemlerin yük aktarımı, rijitlik, süneklik ve mimari koordinasyon açısından nasıl değerlendirildiğini öğrenin.',
category:'Taşıyıcı Sistem Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Betonarme taşıyıcı sistem seçimi, mimari plan üzerinde kolon ve kiriş yerleştirmekten ibaret değildir. Sistem; düşey ve yatay yükleri güvenli biçimde temele aktarmalı, yeterli dayanım ve rijitlik sağlamalı, deprem etkisinde öngörülen davranışı gösterecek şekilde düzenlenmelidir.',
sections:[
{
heading:'Taşıyıcı sistem neyi ifade eder?',
paragraphs:[
'Taşıyıcı sistem, yapıya etkiyen tüm düşey ve yatay yükleri karşılayarak bu yükleri güvenli biçimde zemine ileten elemanların oluşturduğu bütünlüktür. Döşemeler, kirişler, kolonlar, perdeler ve temeller bu sistemin temel bileşenleridir. Yük aktarım yolu, döşemeden kirişlere, kirişlerden kolon ve perdeye, oralardan temele ve temelden zemine kadar kesintisiz olmalıdır.',
'Bir sistem tasarımında yalnızca eleman dayanımı değil, yük yolunun sürekliliği de kritik öneme sahiptir. Herhangi bir birleşim noktasında kuvvet aktarımının kesintiye uğraması, sistem genelinde beklenmeyen davranışlara ve kapasite kaybına yol açabilir. Taşıyıcı sistem, mimari düzen, mekanik tesisat ve cephe sistemiyle koordineli olarak ele alınmalıdır.'
]
},
{
heading:'Moment aktaran çerçeveler',
paragraphs:[
'Moment aktaran çerçeve sistemlerde yatay yükler, kolon ve kiriş birleşimlerinde oluşan momentler aracılığıyla karşılanır. Bu sistemlerde kiriş-kolon birleşimlerinin moment aktarımı için gerekli rijitlik ve dayanıma sahip olması, birleşim bölgesinde yeterli donatı detaylandırmasının yapılması zorunludur.',
'Çerçeve sistemlerde kat başına oluşturulan göçmeler, özellikle yüksek katlarda belirgin hale gelebilir. Göçme kontrolü, onlye dayanımından ayrı olarak ele alınmalıdır. Deprem etkisinde çerçeve elemanlarının sünek davranış sergilemesi için plastik mafsal bölgelerinin doğru detaylandırılması, etriye sıklığının uygun sağlanması ve beton örtmesinin korunması gereklidir.'
]
},
{
heading:'Perdeli sistemler',
paragraphs:[
'Perde duvarlar, yatay yükleri kendilerine aktarma konusunda çerçeve sistemlere göre significantly daha yüksek rijitlik ve dayanım sağlar. Perde yerleşimi, yapının plan düzenine ve yük dağılımına göre belirlenmelidir. Asimetrik yerleşim, burulma düzensizliğine ve beklenmeyen burulma davranışına yol açabilir.',
'Perdelerde boşluk açılması gerektiğinde, bu boşlukları çevreleyen bağ kirişleri ve donatı detayları ile kuvvet aktarımı güvenilir biçimde sağlanmalıdır. Perde tabanındaki eğilme momentleri ve kesme kuvvetleri, temel tasarımı üzerinde doğrudan etki yaratır. Perde ile çerçeve arasındaki rijitlik uyumu, sistem genelindeki davranışı belirler.'
]
},
{
heading:'Birleşik sistemler',
paragraphs:[
'Birleşik sistemlerde çerçeve ve perde elemanları birlikte çalışarak yatay yüklerin karşılanmasını sağlar. Bu sistemlerde çerçeve ve perde arasındaki rijitlik uyumu, kuvvet paylaşımı ve süneklik davranışı birlikte değerlendirilmelidir. Perde, çoğunlukla yatay yükleri taşırken; çerçeve, düşey yüklerin aktarımına ve mimari düzenin sağlanmasına katkı verir.',
'Birleşik sistem tasarımında, çerçeve ve perde elemanlarının birleşim noktalarındaki davranış uyumu kritik öneme sahiptir. Rijitlik farkının oluşturacağı kuvvet konsantrasyonları, birleşim bölgesindeki elemanların kapasitesini etkiler. Sistem, deprem altında öngörülen sünek mekanizmayı sergilemeli ve beklenmeyen kırılma modallarından kaçınılmalıdır.'
]
},
{
heading:'Sistem seçiminde karar ölçütleri',
paragraphs:[
'Taşıyıcı sistem seçimi; mimari plan düzeni, yapı yüksekliği, kat alanı, zemin koşulları, deprem tasarım sınıfı, süneklik talebi ve uygulama kapasitesi gibi birçok değişkeni birlikte değerlendirir. Her proje kendine özgü koşullara sahiptir ve mevcut sistem çözümleri bu koşullar içinde en uygun olanı olmak zorundadır.',
'Sistem kararının proje sürecinin erken aşamalarında alınması, sonraki tasarımda oluşacak maliyet ve zaman kayıplarını azaltır. Taşıyıcı sistem seçimi, deneyimli yapı mühendisleri tarafından proje özelinde değerlendirilmeli ve güncel yönetmelik koşullarına uygunluk doğrulanmalıdır.'
]
}
],
related:['betonarme-yapi-nedir','betonarme-yapi-elemanlari','betonarme-deprem-tasarimi']
},
{
slug:'betonarme-temel-sistemleri',
title:'Betonarme Temel Sistemleri: Tekil, Sürekli, Radye ve Kazıklı Temeller',
description:'Betonarme temel türlerini zemin koşulları, taşıma gücü, oturma, yük aktarımı ve yapı özellikleri çerçevesinde karşılaştırın.',
category:'Geoteknik ve Temel Sistemleri',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Temel sistemi, üst yapıdan gelen düşey ve yatay etkileri zemin ortamına aktarır. Temel seçimi yalnızca kolon yüküne veya zemin emniyet gerilmesine bakılarak yapılamaz; zemin profili, oturma, yeraltı suyu, komşu yapılar ve deprem etkileri birlikte değerlendirilmelidir.',
sections:[
{
heading:'Temel tasarımının girdileri',
paragraphs:[
'Temel tasarımına geçilmeden önce kapsamlı bir jeolojik ve jeoteknik etüt raporu hazırlanmalıdır. Bu rapor; zemin katmanları, tabakalama düzeni, yeraltı suyu seviyesi, zemin taşıma kapasitesi, sıkıştırma parametreleri ve olası oturma davranışlarını içermelidir.',
'Üst yapıdan gelen yükler;死ey yükler, hareketli yükler, rüzgar ve deprem etkileri olarak sınıflandırılır. Her bir yük kombinasyonu için temel tabanındaki gerilme dağılımı ve oturma hesapları yapılmalıdır. Komşu yapılar, altyapı hatları ve kazı koşulları da temel derinliği ve sistemi etkileyen önemli faktörlerdir.'
]
},
{
heading:'Tekil ve sürekli temeller',
paragraphs:[
'Tekil temeller, genellikle tek bir kolon veya perde altındaki yükleri taşımak için kullanılan yaygın bir temel çözümüdür. Yük merkezkaçlığı, zemin taşıma kapasitesi ve oturma koşulları dikkate alınarak temel boyutlandırılır. Sürekli temeller ise iki veya daha fazla kolonun altında ortak bir temel tabanı oluşturarak yükleri daha geniş bir alana dağıtır.',
'Sürekli temel tasarımında, kolonlar arasındaki bağlantıyı sağlayan bağlantı kirişleri veya kalas elemanları önem taşır. Bu elemanlar, farklı kolonlar arasındaki farklı oturmaları kontrol altına almaya ve yükleri dengeli biçimde paylaşmaya yardımcı olur. Komşu tekil temellerin birbiriyle etkileşimi, zeminde örtüşen gerilme alanları oluşturabilir ve bu durum oturma hesabında dikkate alınmalıdır.'
]
},
{
heading:'Radye temel',
paragraphs:[
'Radye temel, oldukça geniş bir alan kaplayan ve genellikle tüm yapı altına yerleştirilen kalın bir beton plak olarak tanımlanabilir. Yüksek yükler altında veya zemin taşıma kapasitesinin sınırlı olduğu durumlarda tercih edilir. Radye temelin yük dağıtım mekanizması, plak eğilmesi ve zımbalama davranışı birlikte incelenmelidir.',
'Radye temelde zımbalama kontrolü, eğilme dayanımı ve oturma davranışı ayrı ayrı değerlendirilmelidir. Plak kalınlığının artırılması, zımbalama dayanımını iyileştirse de maliyeti ve beton hacmini artırır. Radye temel her koşulda otomatik bir çözüm değildir; zemin koşulları, yük düzeni ve yapısal gereksinimler birlikte analiz edilerek karar verilmelidir.'
]
},
{
heading:'Kazıklı temeller',
paragraphs:[
'Yüzeyel zeminin yeterli taşıma kapasitesine sahip olmadığı veya oturma kontrolünün sağlanamadığı durumlarda derin temel çözümüne ihtiyaç duyulur. Kazıklar, yükleri daha derin ve sıkı tabakalara aktararak yapının stabilitesini sağlar. Kazık grubu davranışı, tekil kazık kapasitesi ve zemin-kazık etkileşimi birlikte değerlendirilmelidir.',
'Kazık grubunda negatif sürtünme, özellikle doldurulmuş alanlar, çamur taşları veya konsolide olmayan dolgu zeminlerde ortaya çıkabilir. Bu durumda kazıkların yatay yük davranışı, eğilme dayanımı ve bağlantı detayları özenle tasarlanmalıdır. Kazık deneyleri, statik yüklemeler ve dinamik yöntemler ile kazık kapasiteleri doğrulanmalıdır.'
]
},
{
heading:'Temel-zemin etkileşimi ve uygulama',
paragraphs:[
'Temel uygulaması aşamasında kazı güvenliği, yeraltı suyu kontrolü, yalıtım ve betonaltı betonu (blinding) gibi ön hazırlıklar eksiksiz tamamlanmalıdır. Donatı yerleşimi, pas payı, kenetlenme ve bindirme detayları proje koşullarına uygun olarak sahada uygulanmalıdır.',
'Beton dökümü sırasında segregation Separation (ayrışma) önlenmeli, yeterli işlenebilirlik sağlanmalı ve kür süreci düzgün yönetilmelidir. Temel uygulaması sırasında jeolojik koşulların keşfedilen koşullarla uyumlu olup olmadığı saha denetimiyle kontrol edilmelidir. Komşu yapılar ve altyapı koruma önlemleri, kazı ve kazık çalışmaları sırasında sürekli izlenmelidir.'
]
}
],
related:['betonarme-yapi-elemanlari','betonarme-statik-proje-sureci','betonarme-tasiyici-sistemler']
},
{
slug:'betonarme-deprem-tasarimi',
title:'Betonarme Yapılarda Deprem Tasarımı: Davranış, Süneklik ve Düzensizlikler',
description:'Betonarme yapıların deprem etkisindeki davranışını, süneklik yaklaşımını, rijitlik dağılımını ve yapısal düzensizliklerin tasarıma etkisini inceleyin.',
category:'Deprem Mühendisliği',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Deprem tasarımı, yapının yalnızca belirli bir yatay kuvvete karşı boyutlandırılması değildir. Deprem sırasında oluşan atalet kuvvetleri, kat ötelenmeleri, burulma, ikinci mertebe etkileri ve elemanların çevrimsel davranışı bir sistem olarak değerlendirilir.',
sections:[
{
heading:'Deprem etkisi ve atalet kuvvetleri',
paragraphs:[
'Deprem, yer kabuğunda biriken enerjianın aniden açığa çıkması sonucu oluşan sismik dalgaların yüzeydeki yapıları etkilemesidir. Yapının kütlesi, zemin hareketiyle birlikte ivmelenir ve bu ivmelenme yapı üzerinde atalet kuvvetleri oluşturur. Bu kuvvetlerin büyüklüğü yapının kütlesine, rijitliğine ve sismik karakteristlerine bağlıdır.',
'Yapının dinamik davranışı, titreşim periyodu, sönüm oranı ve yer hareketinin frekans içeriği ile ilişkilidir. Yapı, zeminle aynı frekans bandında rezonansa girdiğinde etkiler belirgin şekilde amplifiye olabilir. Bu nedenle yapı tasarımında yalnızca statik eşdeğer yük yaklaşımı değil, dinamik analiz yöntemleri de değerlendirilmelidir.'
]
},
{
heading:'Dayanım, rijitlik ve süneklik',
paragraphs:[
'Dayanım, bir elemanın veya sistemin belirli bir yük altında çökmeden taşıma kapasitesidir. Rijitlik, deformasyona karşı direnci ifade eder. Süneklik ise elemanın veya sistemin büyük deformasyonlara uğradığında ani kırılmaya teslim olmadan enerji absorb etme ve yeniden merkezine dönme yeteneğidir.',
'Deprem tasarımı, bu üç kavramı dengeli biçimde yönetmeyi gerektirir. Yeterli sünekliğe sahip bir yapı, beklenmedik büyük yer hareketlerinde bile çökme olmadan hasarı kontrol altında tutabilir. Kapasite tasarımı yaklaşımı, narin kırılma modallarının (kesme, birleşim, düğüm) eğilme kırılmasından önce gerçekleşmesini sağlayacak şekilde eleman kapasitelerinin belirlenmesini kapsar.'
]
},
{
heading:'Düşey ve yatay düzensizlikler',
paragraphs:[
'Yapısal düzensizlikler, deprem etkisinde yapının beklenen davranışını olumsuz etkileyen geometrik ve rijitlik özellikleridir. Yatay düzensizlikler arasında rijitlik veya dayanım anomalisi (zemin kat zayıflığı veya yumuşak kat), plan düzensizliği (burulma etkisine yol açan kütle ve rijitlik merkezi uyumsuzluğu) ve döşeme diyafram süreksizliği sayılabilir.',
'Düşey düzensizlikler arasındaset backward setback (geri çekilme), düşey eleman kesit değişimleri ve yumuşak katlar yer alır. TBDY 2018 bu düzensizlikleri sınıflandırır ve her sınıf için farklı tasarım koşulları öngörür. Düzensizliklerin tespiti, yapı geometrisinin ve taşıyıcı sistem düzeninin erken aşamada incelenmesini gerektirir.'
]
},
{
heading:'Döşeme diyaframı ve yük aktarımı',
paragraphs:[
'Deprem etkisinde döşeme diyaframı, yatay kuvvetleri düşey taşıyıcı elemanlara (kolon ve perdeler) aktaran rijit bir eleman görevi görür. Diyaframın yeterince rijit olmaması veya süreksiz olması, kuvvet aktarımında kesintilere ve beklenmeyen yük dağılımlarına yol açabilir.',
'Kolektörler (toplayıcılar), döşeme düzleminde büyük yüzeylere yayılmış deprem kuvvetlerini belirli düşey elemanlara iletmek için kullanılan özel çekme ve basınç donatımı içeren elemanlardır. Diyafram süreksizliğinin olduğu noktalarda, bu kesintiyi köprüleyecek transfer elemanları veya toplayıcı donatı detayları tasarlanmalıdır.'
]
},
{
heading:'Analiz ve performans değerlendirmesi',
paragraphs:[
'Deprem analizi için kullanılacak yöntem, yapı yüksekliği, düzensizlik düzeyi ve proje gereksinimlerine göre belirlenir. Modal analiz, spektrum analizi ve zaman tanım alanı analizi farklı koşullarda tercih edilen yöntemlerdir. Doğrusal olmayan analiz yöntemleri ise özellikle düzensiz veya özel yapılar için daha gerçekçi davranış tahmini sağlar.',
'Analiz sonuçları doğrultusunda eleman kesit kontrolleri, kat ötelenme sınırlamaları, burulma düzensizlik kontrol, temel tasarımı ve sistem genelinde denge doğrulaması yapılmalıdır. Model kabulleri, malzeme özellikleri, mesnet koşulları ve yük tanımları analiz raporunda açıkça belgelenmeli ve proje sorumlusu tarafından doğrulanmalıdır.'
]
}
],
related:['betonarme-tasiyici-sistemler','betonarme-yapi-elemanlari','betonarme-yonetmelikler']
},
{
slug:'betonarme-yonetmelikler',
title:'Betonarme Tasarımında Yönetmelik ve Standartlar: TBDY, TS 500 ve İlgili Esaslar',
description:'Türkiye\'de betonarme yapı tasarımında TBDY 2018, TS 500 ve ilgili standartların rollerini, kapsamlarını ve birlikte kullanımını açıklayan rehber.',
category:'Yönetmelikler ve Standartlar',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Betonarme proje hazırlanırken tek bir doküman yeterli değildir. Deprem etkilerinin belirlenmesi, betonarme elemanların boyutlandırılması, malzeme özellikleri ve yüklerin tanımlanması farklı mevzuat ve standartların birlikte okunmasını gerektirir.',
sections:[
{
heading:'TBDY 2018\'in rolü',
paragraphs:[
'Türkiye Bina Deprem Yönetmeliği (TBDY 2018), deprem bölgesinde yapılacak yapıların deprem etkileri karşısında güvenli davranışını sağlamayı amaçlayan birincil mevzuattır. Yapının performans hedefini, deprem etkisinin hesaplanmasını, yapısal düzensizlik kurallarını ve taşıyıcı sistem detaylandırma koşullarını belirler.',
'TBDY 2018, bina anlamındaki yapılar için farklı performans seviyelerini (görev levels, can güvenliği, kontrol edilebilir hasar) tanımlar ve her seviyeye uygun tasarım kriterleriniSpecify Specify belirler. Yönetmelik, düzenli aralıklarla güncellenir; bu nedenle proje başlangıcında ve tasarım sürecinde güncel sürümün kontrol edilmesi zorunludur.'
]
},
{
heading:'TS 500 ve betonarme tasarımı',
paragraphs:[
'TS 500 Betonarme Yapıların Tasarım ve Kuralları, betonarme elemanların dayanım tasarımını, donatı detaylandırmasını, hizmet koşulu kontrollerini ve malzeme uygunluk şartlarını düzenler. Eğilme, kesme, burulma, eksenel yük ve zımbalama gibi temel tasarım durumları için hesap yöntemleri sunar.',
'TS 500, TBDY 2018 ile birlikte okunmalıdır. TBDY 2018 deprem etkilerinin belirlenmesi ve yapısal sistem kurallarını düzenlerken; TS 500 eleman kesitlerinin boyutlandırılması ve donatı detaylandırılması için teknik esasları sağlar. Her iki dokümanın birlikte uygulanması, güvenli ve uygun bir betonarme tasarım için gereklidir.'
]
},
{
heading:'Yükler ve malzeme standartları',
paragraphs:[
'Betonarme tasarımında yüklerin tanımlanması için TS 498 Yapılar için Etkiler ve Yükler Standardı ve ilgili deprem yönetmeliği hükümleri kullanılır. Binaya etkiyen死ey yükler, kar yükleri, sıcaklık etkileri ve diğer özellik yükler bu standart çerçevesinde belirlenir.',
'Beton ve çelik malzeme özellikleri içinTS 708 Beton Atölye Uygulamaları, TS EN 206 Beton standardı ve çelik donatı için ilgili TS standartlarıreferans alınır. Malzeme sınıfları, dayanım kontrolleri ve üretim uygunluk belgeleri proje koşullarına göre belirlenir.'
]
},
{
heading:'Dokümanlar birlikte nasıl kullanılır?',
paragraphs:[
'Betonarme proje sürecinde yük tanımlama (TS 498), deprem etkilerinin hesaplanması ve yapısal sistem kuralları (TBDY 2018), eleman boyutlandırma ve donatı detaylandırma (TS 500) ve malzeme uygunluk koşulları (ilgili TS ve EN standartları) birbirini tamamlayan katmanlar oluşturur.',
'Bu dokümanların birlikte kullanımı, tasarım kararlarının tutarlı olmasını sağlar. Örneğin TBDY 2018\'in öngördüğü deprem detaylandırma koşulları, TS 500\'ün donatı kurallarıyla uyumlu uygulanmalıdır. Benzer şekilde, malzeme seçimleri her iki dokümanın koşullarını da karşılamalıdır.'
]
},
{
heading:'Güncellik ve proje sorumluluğu',
paragraphs:[
'Yönetmelik ve standartların güncel sürümleri, resmi kurumların yayınladığı bültenler ve değişiklik/addendum dokümanları takip edilmelidir. Eski sürümlere dayanan projeler, güncel mevzuat koşullarını karşılamadığı için ek revizyon ve maliyet risklerine yol açabilir.',
'Proje sorumlusu mühendis, applicable mevzuatın yürürlük tarihlerini, değişiklik durumlarını ve proje onayı sürecinde talep edilen belge gereksinimlerini takip etmekle yükümlüdür. Her projede güncel mevzuat kontrolü yapılmalı ve proje dosyasında kullanılan sürümler belgelenmelidir.'
]
}
],
related:['betonarme-statik-proje-sureci','betonarme-deprem-tasarimi','betonarme-donati-detaylari']
},
{
slug:'betonarme-donati-detaylari',
title:'Betonarme Donatı Detaylandırması: Pas Payı, Kenetlenme ve Bindirme',
description:'Betonarme donatı detaylarının aderans, kenetlenme, bindirme, pas payı, sargılama ve uygulanabilirlik bakımından neden kritik olduğunu öğrenin.',
category:'Uygulama ve Detaylandırma',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Betonarme elemanların hesapla bulunan kapasitesinin sahada gerçekleşmesi, donatının projede doğru tarif edilmesine ve uygulamada doğru yerleştirilmesine bağlıdır. Detaylandırma; yalnızca demir çapı ve aralığı yazmak değil, kuvvet aktarımını güvenilir kılan geometrik ve yapım koşullarını tanımlamaktır.',
sections:[
{
heading:'Donatı ve aderans ilişkisi',
paragraphs:[
'Aderans, beton ile çelik donatı arasındaki kayma direncidir ve betonarme elemanların birlikte çalışmasının temelini oluşturur. Kabartmalı çubuklar, düz çubuklara göre daha iyi aderans sağlar; ancak bu aderansın sürekliliği beton kalitesi, donatı yerleşimi ve kenetlenme koşullarına bağlıdır.',
'Yeterli aderans sağlanabilmesi için donatının yeterli beton örtüsü ile çevrilmesi, çubuk aralıklarının döküm ve vibrasyon imkanı bırakacak şekilde düzenlenmesi ve kenetlenme boylarının yönetmelik koşullarına uygun sağlanması gerekir. Kısıtlı beton örtüsü veya yoğun donatı, aderans kapasitesini olumsuz etkileyebilir.'
]
},
{
heading:'Pas payı ve dayanıklılık',
paragraphs:[
'Pas payı, donatının yüzeyinden beton dış yüzeyine kadar olan minimal mesafedir ve betonun korozyon etkilerine karşı donatıyı korumak için gereklidir. Pas payı miktarı; yapı环境的 etki sınıfına, beton sınıfına, eleman türüne ve yangın dayanımı gereksinimine göre belirlenir.',
'Yanıcı ortamlar, deniz kenarı veya yüksek nem koşullarında pas payı artırılmalı veya beton örtüsü kalitesinin sağlanması için ek önlemler alınmalıdır. Uygulama sırasında pas payını korumak için Separators kullanılması, pas payı toleranslarının kontrol altında tutulması ve beton döküm öncesi donatı konumlarının doğrulanması gereklidir.'
]
},
{
heading:'Kenetlenme ve bindirme boyları',
paragraphs:[
'Kenetlenme boyu, bir donatı çubuğunun kuvveti beton içerisine güvenli biçimde aktarabilmesi için gereken minimum gömme uzunluğudur. Bu uzunluk; çelik ve beton dayanımlarına, çubuk çapına, aderans koşullarına ve eleman konumuna göre değişir.',
'Bindirme (splicing), donatı çubuklarının belirli bir uzunlukta üst üste getirilmesiyle kuvvet aktarımının sağlandığı yöntemdir. Bindirme noktalarının maksimum moment veya kesme kuvvetinin en yüksek olduğu bölgelerden uzaklaştırılması, yoğun donatı oluşturacak bölge kaçınması ve bindirme noktalarının farklı katlarda kademeli (staggered) placement yapılması önerilir.'
]
},
{
heading:'Etriye ve sargılama',
paragraphs:[
'Etriye ve sargı donatıları, kolon ve perdelerde kesme dayanımına katkı sağlamanın yanında beton örtüsünün spalling (parçalanma) önlenmesine ve çekirdek betonun sınırlı basınç altında korunmasına yardımcı olur. Deprem yükü altında sünek davranış sergileyebilen elemanlar için etriye detaylandırması kritik öneme sahiptir.',
'Etriye kanca uçlarının doğru açıyla bükülmesi, çekirdek betonun etkin çapa dahil olması ve etriye aralıklarının plastik mafsal bölgelerinde azaltılması gibi detaylar, deprem detaylandırmasının ayrılmaz parçalarıdır. Etriye yerleşiminin saha kontrolünde, kanca açısı, aralık ve çap yönetmelik koşullarına uygunluğu doğrulanmalıdır.'
]
},
{
heading:'Pafta okunabilirliği ve saha kontrolü',
paragraphs:[
'Uygulama paftaları, çubuk markaları (bar mark), kesitler, donatı çizelgeleri ve aplikasyon bilgileri içermelidir. Paftalar sahada çelik bağlama ekibi tarafından okunabilir, ölçülebilir ve imalata uygun bilgi sunmalıdır. Donatı aplikasyonu sırasında çubuk numaraları, konumları, yönleri ve bağlantı detayları açıkça tanımlanmalıdır.',
'Saha denetiminde pas payı blokları, çubuk aralıkları, etriye yerleşimi, kenetlenme ve bindirme uzunlukları ile beton örtü kalitesi düzenli olarak kontrol edilmelidir. Revizyon yapılan paftaların sahaya eksiksiz yansıması, eski versiyonların toplanması ve güncel revizyonun çelik ekibe iletilmesi uygulama hatalarını önlemek için gereklidir.'
]
}
],
related:['betonarme-yapi-elemanlari','betonarme-statik-proje-sureci','betonarme-yonetmelikler']
},
{
slug:'betonarme-dosme-sistemleri',
title:'Betonarme Döşeme Sistemleri: Kirişli, Kirişsiz ve Tek-Çift Doğrultulu Döşemeler',
description:'Betonarme döşeme sistemlerinin çalışma yönünü, yük aktarımını, sehim, zımbalama ve mimari açıklıklarla ilişkisini inceleyin.',
category:'Betonarme Eleman Tasarımı',
datePublished:'2026-12-11',
dateModified:'2026-12-11',
intro:'Döşeme sistemi seçimi açıklıklar, kullanım yükleri, mimari düzen, tesisat geçişleri ve taşıyıcı sistemle birlikte ele alınır. Döşemenin nasıl çalıştığı, yüklerin hangi elemanlara ve hangi doğrultularda aktarıldığını belirler.',
sections:[
{
heading:'Döşeme davranışının temelleri',
paragraphs:[
'Betonarme döşeme, genellikle bir plak olarak davranan ve üzerinde uygulanan düşey yükleri mesnetlere aktaran yatay bir elemandır. Plak davranışı, döşemenin kalınlığının açıklığına göre göreli olarak küçük olmasından ve yüklerin iki yöne de aktarılabilmesinden kaynaklanır.',
'Döşemenin mesnet koşulları ( basit mesnetli, devamlı, ankastre) iç kuvvet dağılımını ve sehim davranışını doğrudan etkiler. Mesnet arası açıklık, döşeme kalınlığı, malzeme özellikleri ve yük büyüklüğü birlikte değerlendirilerek uygun sistem seçimi yapılır.'
]
},
{
heading:'Tek ve çift doğrultuda çalışan döşemeler',
paragraphs:[
'Tek doğrultuda çalışan döşemeler, yüklerin çoğunlukla kısa kenar doğrultusundaki mesnetlere aktarıldığı sistemlerdir. Çift doğrultuda çalışan döşemelerde ise yükler her iki yöndeki mesnetlere paylaşılır. Yük dağılımı, döşeme geometrisi ve mesnet koşullarına bağlı olarak değişir.',
'Kenar uzunlukları oranı basit bir yükleme paylaşımı kuralı sunabilir; ancak gerçek davranış, döşemenin rijitliği, mesnet koşulları ve yük dağılımının birlikte değerlendirilmesini gerektirir. Aşırı basitleştirilmiş oran kuralları yerine, analiz sonuçları ve mühendislik değerlendirmesiyle karar verilmelidir.'
]
},
{
heading:'Kirişli ve kirişsiz sistemler',
paragraphs:[
'Kirişli döşeme sistemlerinde döşeme plakları kirişler aracılığıyla kolon ve perdere aktarılır. Kirişler, döşeme yüklerini daha verimli şekilde taşır ve daha zayıf kalınlıklı döşeme plaklarına imkân tanır. Kirişsiz (düz plaka veya düz kalas) sistemlerde ise döşeme doğrudan kolonlara oturur; kolon başına zımbalama kontrolü ve sehim sınırlamaları tasarım kriterleri arasında yer alır.',
'Kirişsiz sistemler, daha az kalıplama ve yüksek kat yüksekliği esnekliği sunar; ancak zımbalama dayanımı ve sehim kontrolü daha dikkatli ele alınmalıdır. Kirişli sistemler ise daha öngörülebilir davranış ve kolay tesisat geçişi sağlarken, daha fazla kalıp maliyeti ve yapı yüksekliği gereksinimi getirebilir.'
]
},
{
heading:'Servis verilebilirlik ve dayanıklılık',
paragraphs:[
'Döşeme tasarımı yalnızca göçme dayanımı ile sınırlı değildir. Sehim, çatlak genişliği, titreşim ve yangın dayanımı gibi hizmet koşulu kontrolleri, kullanıma elverişlilik ve dayanıklılık açısından kritik öneme sahiptir. Özellikle geniş açıklıklı döşemelerde sehim ve titreşim kontrolleri belirleyici hale gelebilir.',
'Çatlak kontrolü, donatı çapı ve aralığı, beton örtüsü ve malzeme kalitesi ile ilişkilidir. Yangın dayanımı hesabında beton örtü kalınlığı, donatı konumu ve eleman ısınma davranışı dikkate alınmalıdır. Dayanıklılık tasarımı, çevresel etki sınıfına uygun beton örtü ve malzeme seçimlerini gerektirir.'
]
},
{
heading:'Boşluklar, tesisat ve uygulama',
paragraphs:[
'Döşemelerde açılan boşluklar (boru geçişleri, asansör boşlukları, merdiven boşlukları) yük aktarım yolunu etkiler ve etrafında takviye donatısı gerektirebilir. Boşluk konumu ve büyüklüğü, döşeme tasarımının erken aşamalarında belirlenmeli ve taşıyıcı sistem üzerindeki etkisi değerlendirilmelidir.',
'Tesisat geçişleri için ayrilan kalas veya ön gerilmeli delikler, döşeme kesitinin zayıflatmadığı şekilde planlanmalıdır. Uygulama sırasında donatı yerleşimi, boşluk takviyeleri ve tesisat koordinasyonu düzenli olarak kontrol edilmeli; saha değişiklikleri proje onay sürecine tabi tutulmalıdır.'
]
}
],
related:['betonarme-yapi-elemanlari','betonarme-tasiyici-sistemler','betonarme-donati-detaylari']
}
];
export function getArticle(slug:string){return articles.find(article=>article.slug===slug)}
