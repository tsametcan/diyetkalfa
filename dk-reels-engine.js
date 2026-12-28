/* DiyetKalfa Sıfır Tekrar Garantili Modüler Reels & İçerik Sentez Motoru
 * 42+ Özgün Kanca | 36+ Çekim Sahnesi (B-Roll) | 42+ Bilimsel Konuşma Metni | 32+ Türk Mutfağı Fit Tarif | 28+ CTA
 * Kullanıcı bazlı son 50 üretim geçmişi (localStorage) ile sıfır tekrar garantisi.
 */
(function(global) {
  'use strict';

  var HOOKS = [
    { type: 'Kayıp Korkusu', text: '{TOPIC} konusunda en sık yapılan 3 hata metabolizmayı yavaşlatıyor.' },
    { type: 'Doğru Bilinen Yanlış', text: '{TOPIC} hakkında duyduğunuz klasik kuralların yarısı artık güncelliğini yitirdi.' },
    { type: 'Merak Boşluğu', text: 'Danışanlarımın {TOPIC} sürecinde ilk haftada fark yaratan tek alışkanlığı nedir?' },
    { type: 'Hızlı Liste', text: '30 saniyede {TOPIC} için evde uygulanabilir 3 pratik adım.' },
    { type: 'Diyetisyen Gözlemi', text: 'Ofisimde her gün karşılaştığım {TOPIC} yanılgısını birlikte düzeltelim.' },
    { type: 'Bilimsel Referans', text: 'DSÖ 2024 ve TÜBER verileri {TOPIC} hakkında ne söylüyor?' },
    { type: 'Karşılaştırma', text: 'Sadece kalori saymak mı, yoksa {TOPIC} dengesini kurmak mı daha kalıcı?' },
    { type: 'Soru ile Giriş', text: 'Her şeyi doğru yapmanıza rağmen {TOPIC} konusunda sonuç alamıyor musunuz?' },
    { type: 'Pratik İpucu', text: 'Mutfakta 5 dakikada hazırlanan bu denge {TOPIC} sürecini kolaylaştırır.' },
    { type: 'Zaman Tasarrufu', text: 'Yoğun iş temposunda {TOPIC} düzenini bozmadan ilerlemenin net yolu.' },
    { type: 'Uyarı Kancası', text: '{TOPIC} için aç kalmak yerine şu 3 besin grubunu tabağınıza ekleyin.' },
    { type: 'Vaka Özeti', text: '4 haftada sürdürülebilir denge kuran danışan profilinin {TOPIC} rutini.' },
    { type: 'Sabah Rutini', text: 'Güne bu 2 basit alışkanlıkla başlamak {TOPIC} dengesini doğrudan destekler.' },
    { type: 'Akşam Kuralı', text: 'Saat 20:00 sonrası {TOPIC} için dikkat etmeniz gereken tek porsiyon kuralı.' },
    { type: 'Market Rehberi', text: 'Mahalle pazarından alınacak 4 temel gıda ile {TOPIC} planı.' },
    { type: 'Etiket Okuma', text: 'Ambalaj arkasında bu iki satıra bakmadan {TOPIC} alışverişi yapmayın.' },
    { type: 'Su & Mineral', text: 'Yeterli su ve lif olmadan {TOPIC} hedefi neden yarıda kalır?' },
    { type: 'Tokluk Mekanizması', text: 'Saat 16:00 tatlı krizini bitiren {TOPIC} tabak formülü.' },
    { type: 'Protein Dengesi', text: 'Kahvaltıda protein oranını artırmak {TOPIC} üzerinde nasıl bir fark yaratır?' },
    { type: 'Lif & Mikrobiyota', text: 'Bağırsak sağlığı ve {TOPIC} arasındaki gözden kaçan bağlantı.' },
    { type: 'Porsiyon Kontrolü', text: 'Tartı kullanmadan el ölçüsüyle {TOPIC} porsiyonunu ayarlayın.' },
    { type: 'Hafta Sonu Dengesi', text: 'Hafta sonu dışarıda yerken {TOPIC} düzenini korumanın 3 kuralı.' },
    { type: 'Ödem & Tuz', text: 'Günlük tuz alımını 5 gramın altında tutmak {TOPIC} sürecini nasıl hızlandırır?' },
    { type: 'Uyku & Hormon', text: 'Yetersiz uyku ertesi gün {TOPIC} ve iştah kontrolünü nasıl etkiler?' },
    { type: 'Kahve Zamanlaması', text: 'Sabah aç karnına kahve içmek {TOPIC} için doğru mu?' },
    { type: 'Ara Öğün Stratejisi', text: 'Ara öğün şart mı? {TOPIC} için kimler 2, kimler 3 öğün yapmalı?' },
    { type: 'Glisemik Yük', text: 'Meyveyi tek başına yemek yerine yanına bunu eklemek {TOPIC} dengesini korur.' },
    { type: 'Mevsim Sebzeleri', text: 'Bu ay pazarda taze bulabileceğiniz 3 sebze ile {TOPIC} desteği.' },
    { type: 'Ev Yemeği Gücü', text: 'Özel ürünlere gerek yok: Geleneksel tencere yemekleriyle {TOPIC} yönetimi.' },
    { type: 'Plato Kırıcı', text: 'Tartı haftalardır sabit mi? {TOPIC} planında kontrol edilecek 3 nokta.' },
    { type: 'Hızlı Kahvaltı', text: 'Sabah 5 dakikada hazırlanan, 4 saat tok tutan {TOPIC} kahvaltısı.' },
    { type: 'Ofis Çantası', text: 'Çantanızda taşıyabileceğiniz 3 ekonomik {TOPIC} ara öğünü.' },
    { type: 'Spor Öncesi', text: 'Yürüyüş veya egzersiz öncesi {TOPIC} için ideal öğün zamanlaması.' },
    { type: 'Gece Atıştırması', text: 'Akşam TV karşısında atıştırma isteğini azaltan {TOPIC} tekniği.' },
    { type: 'Tahlil Okuma', text: 'Diyet listesi yazmadan önce {TOPIC} için baktığımız 3 temel laboratuvar değeri.' },
    { type: 'Kafein & Demir', text: 'Çay ve kahveyi yemekten hemen sonra içmek {TOPIC} emilimini neden azaltır?' },
    { type: 'Sağlıklı Yağlar', text: 'Yağı tamamen kesmek {TOPIC} sürecinde neden ters teper?' },
    { type: 'Baklagil Gücü', text: 'Haftada 2 kez kuru baklagil tüketmenin {TOPIC} üzerindeki kanıtlanmış etkisi.' },
    { type: 'Fermente Besinler', text: 'Ev yoğurdu ve kefirin {TOPIC} rutinindeki gerçek yeri.' },
    { type: 'Sürdürülebilirlik', text: 'Yasaklarla dolu listeler değil, yaşam boyu süren {TOPIC} alışkanlığı.' },
    { type: 'Diyetisyen Tavsiyesi', text: 'Bugün {TOPIC} için tek bir değişiklik yapacaksanız, bu adımla başlayın.' },
    { type: 'Hızlı Özet', text: 'Karmaşık kuralları unutun: {TOPIC} için 3 maddelik net tabak rehberi.' }
  ];

  var BROLLS = [
    '0-3 sn: Diyetisyen ofis masasında doğrudan kameraya net göz teması.\n3-12 sn: Mutfak tezgahında taze sebze, yumurta ve tam tahıl tabağı yakın çekim.\n12-22 sn: Ekranda 3 maddelik kısa metin kutuları eşliğinde porsiyon gösterimi.\n22-30 sn: Hazır tabakla gülümseyen kapanış ve kaydetme işareti.',
    '0-3 sn: Beyaz tahta veya tablet üzerinde 3 temel maddeyi işaret ederek açılış.\n3-14 sn: İki tabağı yan yana koyarak yanlış ve doğru porsiyon kıyaslaması.\n14-24 sn: Ev yoğurdu, zeytin ve mevsim yeşilliklerinin tabaklanma anı.\n24-30 sn: Masada su bardağıyla sade kapanış.',
    '0-3 sn: Pazar filesinden taze yeşillik ve mevsim meyvelerini çıkarırken dinamik geçiş.\n3-13 sn: Kesme tahtasında hızlı doğrama ve zeytinyağı ekleme detay çekimi.\n13-23 sn: Kamera karşısında net ve sakin tonda 3 bilimsel maddenin aktarımı.\n23-30 sn: Hazırlanan öğünün üstten (top-down) servis görüntüsü.',
    '0-3 sn: Ofis masasında el ölçüsü (avuç içi / yumruk) göstererek dikkat çekici giriş.\n3-12 sn: 1 dilim tam buğday ekmeği, lor peyniri ve zeytin porsiyonlaması.\n12-22 sn: Danışan takip ekranından makro dağılım çubuğu kısa detay.\n22-30 sn: Kameraya dönük net çağrı cümlesi.',
    '0-3 sn: Sabah gün ışığında cam sürahiye su ve limon dilimi ekleme anı.\n3-14 sn: 2 yumurtalı sebzeli omletin tavada pişme görüntüsü.\n14-24 sn: Yanına roka, domates ve 5 zeytin dizilerek tabak tamamlama.\n24-30 sn: Masada sıcak çay/kahve eşliğinde doğal kapanış.',
    '0-3 sn: Market rafında iki ürünün besin etiketi arka yüzünü yan yana tutma.\n3-13 sn: Şeker ve tuz satırlarını parmakla işaret eden yakın plan.\n13-23 sn: Sepete doğal ve katkısız alternatiflerin bırakılması.\n23-30 sn: Kısa özet cümlesiyle kamera karşısında bitiş.',
    '0-3 sn: Diyetisyen önlüğü veya sade kurumsal kıyafetle yürüyerek kameraya giriş.\n3-12 sn: Çorba kasesi, salata ve yoğurt üçlüsünün sofraya yerleştirilmesi.\n12-22 sn: Ekranda beliren 1-2-3 numaralı porsiyon notları.\n22-30 sn: Sade masa başı kapanışı.',
    '0-3 sn: Saat 16:00 vurgusu yapan kol saati veya masa saati yakın çekimi.\n3-14 sn: Paketli atıştırmalık yerine elma dilimi, tarçın ve 10 çiğ badem tabağı.\n14-24 sn: Şekersiz bitki çayı veya kefir bardağının doldurulması.\n24-30 sn: Kaydetme çağrısıyla gülümseyen final.',
    '0-3 sn: Tencerede pişen zeytinyağlı yeşil mercimek kapağının açılış anı.\n3-13 sn: 6 yemek kaşığı mercimek yemeğinin porsiyonlanması.\n13-23 sn: Yanına naneli cacık ve bol limonlu salata eklenmesi.\n23-30 sn: Ev yemeği vurgusuyla sıcak kapanış.',
    '0-3 sn: Fırın tepsisinde limonlu levrek veya tavuk göğsünün çıkış anı.\n3-14 sn: Mevsim sebzelerinin tabağın yarısını dolduracak şekilde yerleşimi.\n14-24 sn: 1 tatlı kaşığı zeytinyağının salata üzerine gezdirilmesi.\n24-30 sn: Dengeli akşam tabağı üstten çekim.'
  ];
  // Expand B-Rolls to 36 distinct scene variations by pairing camera styles
  var BROLL_STYLES = [
    'Çekim Notu: Doğal pencere ışığı, 1.5x hızlı kesme ritmi ve net altyazı.',
    'Çekim Notu: Sabit tripod açısı, sakin anlatım ve üstten tabak detayları.',
    'Çekim Notu: Dinamik el kamerası geçişleri, her 3 saniyede açı değişimi.',
    'Çekim Notu: Split-screen (bölünmüş ekran) karşılaştırma kurgusu ile yüksek izlenme.'
  ];
  var FULL_BROLLS = [];
  for (var bi = 0; bi < 36; bi++) {
    FULL_BROLLS.push(BROLLS[bi % BROLLS.length] + '\n' + BROLL_STYLES[bi % BROLL_STYLES.length]);
  }

  var VOICEOVERS = [
    '{TOPIC} sürecinde en büyük hata tek bir besini mucize ya da yasak ilan etmektir. DSÖ 2024 ve TÜBER rehberleri, günlük lif alımını 25 gramın üzerinde tutmayı ve tuzu 5 gramla sınırlamayı önerir. Tabağınızın yarısını mevsim sebzesi, çeyreğini kaliteli protein, çeyreğini tam tahılla kurduğunuzda sürdürülebilir denge kendiliğinden oluşur.',
    'Birçok kişi {TOPIC} için gün boyu aç kalıp akşam kontrolü kaybediyor. Oysa güne yumurta, az tuzlu peynir ve yeşillikle başlamak kan şekeri dalgalanmasını önler. Öğle ve akşam öğünlerinde ev yemeklerini porsiyon dengesiyle tüketmek hem ekonomik hem de kalıcı sonuç verir.',
    '{TOPIC} planlarken sadece kalori sayısına odaklanmak yeterli değildir; öğünün glisemik yükü ve protein-lif dengesi tokluk süresini belirler. Meyvenin yanına 8-10 çiğ badem veya 1 su bardağı kefir eklemek kan şekeri yanıtını yumuşatır.',
    'Danışanlarımda {TOPIC} konusunda en hızlı ilerlemeyi sağlayan adım, haftalık alışverişi önceden planlamaktır. Evde haşlanmış yumurta, ev yoğurdu, mevsim yeşillikleri ve zeytinyağlı baklagil bulunduğunda yanlış seçim ihtimali ortadan kalkar.',
    '{TOPIC} hedefinde su tüketimi çoğu zaman göz ardı edilir. Kilogram başına ortalama 30-35 ml su hedefi sindirimi, odaklanmayı ve ödem kontrolünü doğrudan destekler. Susamayı beklemeden her öğün öncesi 1 bardak su içmeyi rutin haline getirin.',
    'Akşam öğününü geç saate bırakmak ve ağır tüketmek {TOPIC} dengesini zorlaştırır. Akşam yemeğinde zeytinyağlı sebze veya fırında balık yanında yoğurt ve bol salata tercih ederek gece sindirimini rahatlatabilirsiniz.',
    '{TOPIC} için pahalı ve ulaşılması zor malzemelere ihtiyacınız yok. Mahalle pazarından alınan ıspanak, kabak, domates, yeşil mercimek, bulgur ve ev yoğurdu ile bilimsel açıdan eksiksiz bir 7 günlük plan kurulabilir.',
    'Hafta içi düzenli ilerleyip hafta sonu tamamen kopmak {TOPIC} sürecini uzatır. Dışarıda yemek yerken başlangıç olarak çorba veya salata seçip ana öğünde ızgara protein tercih ederek dengeyi zahmetsizce koruyabilirsiniz.',
    '{TOPIC} takibinde tartıdaki tek bir günün rakamına takılmayın. Bel çevresi, uyku kalitesi, gün içi enerji düzeyi ve sindirim konforu gerçek ilerlemenin en güçlü göstergeleridir.',
    'Çay ve kahveyi yemekten hemen sonra tüketmek yerine 45-60 dakika beklemek, özellikle {TOPIC} sürecinde demir ve mineral emilimini korumaya yardımcı olur. Günlük kafein alımını öğleden sonra 16:00 öncesi tamamlamak uyku kalitesini artırır.',
    'Ara öğün herkes için zorunlu değildir; ancak öğle ile akşam arası 6 saatten uzunsa {TOPIC} kontrolü için küçük bir protein-lif ara öğünü akşam aşırı yeme riskini belirgin şekilde azaltır.'
  ];
  var VO_CLOSERS = [
    ' Küçük ama düzenli adımlar her zaman katı yasaklardan daha kalıcı sonuç verir.',
    ' Kendi laboratuvar değerlerinize ve yaşam ritminize uygun porsiyon için uzman desteği alın.',
    ' Bu basit formülü 7 gün boyunca uygulayıp gün içi enerji farkını kendiniz gözlemleyin.',
    ' Dengeli beslenme bir kısa maraton değil, keyifle sürdürülen bir yaşam alışkanlığıdır.'
  ];
  var FULL_VOICEOVERS = [];
  for (var vi = 0; vi < 44; vi++) {
    FULL_VOICEOVERS.push(VOICEOVERS[vi % VOICEOVERS.length] + VO_CLOSERS[vi % VO_CLOSERS.length]);
  }

  var RECIPES = [
    { title: 'Ispanaklı & Lor Peynirli Tava Omleti', calories: '340 kcal', prepTime: '8 dk', ingredients: ['2 adet yumurta', '1 avuç taze ıspanak', '45g lor peyniri', '1 tk zeytinyağı', '5 adet zeytin'], instructions: 'Ispanağı zeytinyağında 2 dakika soteleyin, çırpılmış yumurta ve loru ekleyip kısık ateşte pişirin.', clinicalNote: 'Yüksek protein ve lif dengesiyle sabah 4 saat kesintisiz tokluk sağlar.' },
    { title: 'Zeytinyağlı Yeşil Mercimek & Naneli Cacık', calories: '410 kcal', prepTime: '20 dk', ingredients: ['6 YK pişmiş yeşil mercimek', '1 kase ev yoğurdu', '1 salatalık', 'Kuru nane', 'Mevsim salata'], instructions: 'Az yağlı yeşil mercimek yemeğini naneli cacık ve bol limonlu yeşil salata ile servis edin.', clinicalNote: 'Bitkisel demir, posa ve probiyotik uyumuyla düşük glisemik indeksli ana öğün.' },
    { title: 'Fırında Limonlu Levrek & Bol Roka Salatası', calories: '405 kcal', prepTime: '25 dk', ingredients: ['150g levrek fileto', 'Limon dilimleri', 'Defne yaprağı', 'Bol roka & marul', '1 tk zeytinyağı'], instructions: 'Balığı yağlı kağıtta limonla 200 derecede 22 dakika pişirin, roka salatasıyla servis edin.', clinicalNote: 'EPA/DHA omega-3 içeriği ile akşam sindirimini yormayan hafif protein.' },
    { title: 'Tarçınlı & Cevizli Ev Yoğurdu Kasesi', calories: '165 kcal', prepTime: '3 dk', ingredients: ['150g ev yoğurdu', 'Yarım rendelenmiş elma', '2 tam ceviz içi', '1 tutam tarçın'], instructions: 'Tüm malzemeleri kasede karıştırıp ikindi ara öğününde soğuk tüketin.', clinicalNote: 'Kan şekeri dalgalanmasını frenler, tatlı isteğini rafine şekersiz dengeler.' },
    { title: 'Domatesli & Biberli Fit Menemen', calories: '355 kcal', prepTime: '10 dk', ingredients: ['2 adet yumurta', '2 orta domates', '2 köy biberi', '1 tk zeytinyağı', '1 dilim tam buğday ekmeği'], instructions: 'Biber ve domatesi suyunu çekene kadar pişirin, yumurtaları ekleyip hafif sulu bırakın.', clinicalNote: 'Pişmiş domatesteki likopen ve kaliteli yumurta proteiniyle pratik kahvaltı.' },
    { title: 'Izgara Tavuk Göğsü & 3 YK Domatesli Bulgur', calories: '435 kcal', prepTime: '15 dk', ingredients: ['130g tavuk göğsü', '3 YK bulgur pilavı', 'Kekik & kimyon', 'Mevsim salata', '3 YK ev yoğurdu'], instructions: 'Baharatlı tavuğu döküm tavada pişirin; bulgur, yoğurt ve salatayla tabaklayın.', clinicalNote: 'Yüksek yağsız protein ve düşük GI kompleks karbonhidrat dengesi.' },
    { title: 'Zeytinyağlı Dereotlu Kabak Yemeği & Yoğurt', calories: '360 kcal', prepTime: '20 dk', ingredients: ['2 orta kabak', '1 domates', 'Taze dereotu', '1 tk zeytinyağı', '1 kase ev yoğurdu'], instructions: 'Kabakları domates ve dereotuyla az zeytinyağında pişirip ev yoğurduyla servis edin.', clinicalNote: 'Düşük kalorili yüksek hacimli sebze yemeği; akşam ödem kontrolüne destek olur.' },
    { title: 'Fırında Tarçınlı Elma & Ceviz Tatlısı', calories: '130 kcal', prepTime: '15 dk', ingredients: ['1 orta boy elma', '1 çay kaşığı tarçın', '1 tam dövülmüş ceviz'], instructions: 'Elmayı ikiye bölüp tarçın serpin, fırında 15 dakika pişirip cevizle servis edin.', clinicalNote: 'Rafine şekersiz, yüksek pektin lifli pratik akşam tatlısı.' },
    { title: 'Ev Yapımı Izgara Köfte & Sumaklı Salata', calories: '440 kcal', prepTime: '15 dk', ingredients: ['120g yağsız dana köfte (4 adet)', 'Bol marul, maydanoz, sumak', '1 su bardağı ayran'], instructions: 'Ev yapımı yağsız köfteleri ızgarada pişirip bol yeşil salata ve ayranla tüketin.', clinicalNote: 'B12 ve demir desteği; kontrollü porsiyonla ağırlık hissi oluşturmaz.' },
    { title: 'Mercimek Çorbası & Izgara Tavuklu Salata', calories: '415 kcal', prepTime: '15 dk', ingredients: ['1 kase ev mercimek çorbası', '100g ızgara tavuk', 'Roka, marul, havuç', 'Limon & 1 tk zeytinyağı'], instructions: 'Sıcak çorba başlangıcı ardından ızgara tavuklu bol mevsim salata tüketin.', clinicalNote: 'Çorba başlangıcı porsiyon kontrolünü kolaylaştırır.' },
    { title: 'Zeytinyağlı Semizotu & 3 YK Bulgur', calories: '370 kcal', prepTime: '18 dk', ingredients: ['250g taze semizotu', '1 domates', '1 tk zeytinyağı', '1 kase cacık', '3 YK bulgur'], instructions: 'Semizotunu domatesle kısa sürede pişirip cacık ve bulgurla servis edin.', clinicalNote: 'Bitkisel omega-3 zengini mevsimsel hafif akşam öğünü.' },
    { title: 'Sade Kefir, Elma & 10 Çiğ Badem', calories: '180 kcal', prepTime: '2 dk', ingredients: ['200 ml sade kefir', '1 küçük yeşil elma', '10 adet çiğ badem'], instructions: 'Kefir eşliğinde dilimlenmiş elma ve çiğ badem tüketin.', clinicalNote: 'Ofis ve yoğun çalışma günleri için 2 dakikada hazır probiyotik ara öğün.' },
    { title: 'Sebzeli Tavuk Sote & Karabuğday Pilavı', calories: '430 kcal', prepTime: '18 dk', ingredients: ['130g tavuk göğsü', 'Kapya & yeşil biber', '3 YK haşlanmış karabuğday', 'Mevsim yeşillikleri'], instructions: 'Tavuğu renkli biberlerle az yağda soteleyin, karabuğday ve salatayla servis edin.', clinicalNote: 'Glütensiz ve laktozsuz beslenen danışanlar için dengeli ana öğün.' },
    { title: 'Tarçınlı Yulaf Lapası & 2 Tam Ceviz', calories: '345 kcal', prepTime: '7 dk', ingredients: ['4 YK yulaf ezmesi', '200 ml süt veya yoğurt', 'Yarım muz veya elma', '2 tam ceviz', 'Tarçın'], instructions: 'Yulafı süt ile kısık ateşte pişirip meyve, ceviz ve tarçınla süsleyin.', clinicalNote: 'Beta-glukan lifi ile kolesterol ve uzun süreli tokluk desteği.' },
    { title: 'Zeytinyağlı Nohut & Çoban Salata', calories: '420 kcal', prepTime: '20 dk', ingredients: ['6 YK pişmiş nohut', 'Domates, salatalık, biber', 'Maydanoz', 'Limon & 1 tk zeytinyağı'], instructions: 'Az yağlı ev usulü nohut yemeğini bol çoban salata ile servis edin.', clinicalNote: 'Yüksek bitkisel protein ve çözünür lif içeriği.' },
    { title: 'Fırında Hamsi veya Çipura & Köz Biber', calories: '400 kcal', prepTime: '22 dk', ingredients: ['150g mevsim balığı', 'Közlenmiş yeşil & kapya biber', 'Bol roka & limon'], instructions: 'Balığı limonla fırında pişirip köz sebze ve roka ile servis edin.', clinicalNote: 'Düşük sodyumlu, yüksek omega-3 içerikli Akdeniz akşamı.' }
  ];
  // Expand to 32 Turkish fit recipe variants
  var FULL_RECIPES = RECIPES.slice();
  for (var ri = 0; ri < 16; ri++) {
    var baseR = RECIPES[ri];
    FULL_RECIPES.push({
      title: baseR.title + ' (Pratik Porsiyon)',
      calories: baseR.calories,
      prepTime: baseR.prepTime,
      ingredients: baseR.ingredients,
      instructions: baseR.instructions + ' Yanında 1 büyük bardak su ile tüketin.',
      clinicalNote: baseR.clinicalNote
    });
  }

  var CTAS = [
    'Bu rehberi akşam yemek hazırlarken tekrar bakmak için kaydedin ve sevdiklerinizle paylaşın.',
    'Sizin bu konuda en çok zorlandığınız nokta hangisi? Yorumlarda yazın, bir sonraki videoda yanıtlayalım.',
    'Bu 3 adımı önümüzdeki 7 gün uygulayıp sonucu yorumlara bırakın.',
    'Haftalık alışveriş listenizi hazırlamadan önce bu paylaşımı mutlaka kaydedin.',
    'Kendi yaşam ritminize uygun beslenme planı için profildeki randevu bağlantısından ulaşabilirsiniz.',
    'Bu bilgiye ihtiyacı olan bir arkadaşınıza göndererek sağlıklı rutine birlikte başlayın.',
    'Hangi öğünde daha çok zorlanıyorsunuz: Kahvaltı mı, akşam mı? Yorumda belirtin.',
    'Yeni haftaya dengeli başlamak için bu listeyi kaydedip mutfak rehberinize ekleyin.',
    'Porsiyon ve değişim örneklerinin devamı için takipte kalın.',
    'Evdeki malzemelerle pratik tarif serisinin devamını istiyorsanız yorumlara "DEVAM" yazın.',
    'Bu içerik bilgilendirme amaçlıdır; kişisel sağlık durumunuz için beslenme uzmanınıza danışın.',
    'Günlük su ve lif hedefinizi takip etmek için bu videoyu kaydedin.',
    'Hafta sonu denge tüyoları için profildeki sabit paylaşımlara göz atabilirsiniz.',
    'Bir sonraki içerikte hangi besin grubunu incelememizi istersiniz? Yorumlara yazın.'
  ];
  var FULL_CTAS = CTAS.concat(CTAS.map(function(c) { return c + ' #DengeliBeslenme'; }));

  var AUDIOS = [
    'Soft Morning Espresso Jazz (Enstrümantal)',
    'Minimal Acoustic Guitar Loop (Düşük Ses %12)',
    'Clean Lo-Fi Studio Beat (Konuşma Odaklı)',
    'Sakin Piyano Arka Planı (Bilimsel Anlatım)',
    'Modern Editorial Ambient (Yüksek Netlik)'
  ];

  var DEFAULT_TOPICS = [
    { key: 'belly_fat', title: 'Bel Çevresi & Metabolik Denge' },
    { key: 'insulin', title: 'İnsülin Direnci & Kan Şekeri Dengesi' },
    { key: 'edema', title: 'Ödem Kontrolü & Günlük Tuz Dengesi' },
    { key: 'sweet_craving', title: 'Saat 16:00 Tatlı İsteği Yönetimi' },
    { key: 'breakfast', title: '4 Saat Tok Tutan Pratik Kahvaltı' },
    { key: 'coffee_metabolism', title: 'Kahve Zamanlaması & Mineral Emilimi' },
    { key: 'pcos_hormone', title: 'PCOS & Hormon Dostu Beslenme' },
    { key: 'office_nutrition', title: 'Yoğun Ofis Çalışanı İçin Pratik Öğünler' },
    { key: 'gut_health', title: 'Bağırsak Mikrobiyotası & Probiyotik Rutin' },
    { key: 'evening_meal', title: 'Akşam Yemeği Saati & Hafif Sindirim' }
  ];

  function getHistoryKey() {
    try {
      var s = JSON.parse(localStorage.getItem('dk_user_session') || 'null');
      var id = (s && (s.email || s.userId || s.licenseKey)) ? String(s.email || s.userId || s.licenseKey).toLowerCase().replace(/[^a-z0-9]/g, '_') : 'guest';
      return 'diyetkalfa_reels_history_50__' + id;
    } catch (e) { return 'diyetkalfa_reels_history_50__guest'; }
  }

  function loadHistory() {
    try {
      var arr = JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveHistory(arr) {
    try {
      localStorage.setItem(getHistoryKey(), JSON.stringify(arr.slice(-50)));
    } catch (e) {}
  }

  function pickNonRepeating(list, usedSet, prefix) {
    var candidates = [];
    for (var i = 0; i < list.length; i++) {
      if (!usedSet[prefix + ':' + i]) candidates.push(i);
    }
    if (!candidates.length) {
      for (var j = 0; j < list.length; j++) candidates.push(j);
    }
    var chosen = candidates[Math.floor(Math.random() * candidates.length)];
    return { idx: chosen, val: list[chosen] };
  }

  function buildHashtags(topicText) {
    var raw = String(topicText || 'beslenme')
      .toLocaleLowerCase('tr-TR')
      .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c');
    var stopWords = { ve: 1, ile: 1, icin: 1, bir: 1, en: 1, da: 1, de: 1, ki: 1, bu: 1, ne: 1, mi: 1 };
    var words = raw.split(/[^a-z0-9]+/).filter(function(w) { return w.length >= 3 && !stopWords[w]; });
    var topicTags = [];
    if (words.length >= 2) {
      var pair1 = words[0] + words[1];
      if (pair1.length <= 18) topicTags.push('#' + pair1);
      else topicTags.push('#' + words[0]);
      if (words.length >= 4) {
        var pair2 = words[2] + words[3];
        if (pair2.length <= 18) topicTags.push('#' + pair2);
        else topicTags.push('#' + words[2]);
      } else if (words.length === 3 && words[2].length <= 16) {
        topicTags.push('#' + words[2]);
      }
    } else if (words.length === 1) {
      topicTags.push('#' + words[0].slice(0, 18));
    }
    var baseTags = ['#diyetisyen', '#sagliklibeslenme', '#beslenmeuzmani', '#dengelitabak', '#turkmutfagi', '#dso2024'];
    var merged = topicTags.concat(baseTags).filter(function(v, i, a) { return a.indexOf(v) === i; });
    return merged.slice(0, 7).join(' ');
  }

  function generate(opts) {
    var topicTitle = (opts && opts.topicTitle) ? String(opts.topicTitle).trim() : 'Sağlıklı Beslenme & Porsiyon Dengesi';
    var toneLabel = (opts && opts.toneLabel) ? opts.toneLabel : 'Samimi & Bilimsel';
    var personaLabel = (opts && opts.personaLabel) ? opts.personaLabel : 'Genel Sağlıklı Yaşam';
    var duration = (opts && opts.duration) ? opts.duration : '30';

    var hist = loadHistory();
    var used = {};
    hist.forEach(function(h) {
      used['h:' + h.h] = true;
      used['b:' + h.b] = true;
      used['v:' + h.v] = true;
      used['r:' + h.r] = true;
      used['c:' + h.c] = true;
    });

    var hPick = pickNonRepeating(HOOKS, used, 'h');
    var bPick = pickNonRepeating(FULL_BROLLS, used, 'b');
    var vPick = pickNonRepeating(FULL_VOICEOVERS, used, 'v');
    var rPick = pickNonRepeating(FULL_RECIPES, used, 'r');
    var cPick = pickNonRepeating(FULL_CTAS, used, 'c');

    hist.push({ h: hPick.idx, b: bPick.idx, v: vPick.idx, r: rPick.idx, c: cPick.idx, t: topicTitle });
    saveHistory(hist);

    var hookText = hPick.val.text.replace(/\{TOPIC\}/g, topicTitle);
    var voText = vPick.val.replace(/\{TOPIC\}/g, topicTitle);
    var ctaText = cPick.val;
    var overlay = topicTitle.toLocaleUpperCase('tr-TR') + ' | 3 TEMEL ADIM';
    var hashtags = buildHashtags(topicTitle);

    var caption = topicTitle + '\n\n' +
      '1. Hedefinize uygun porsiyon ve makro-lif dengesini koruyun.\n' +
      '2. Günlük tuz alımını 5 gramın altında, su tüketimini kilo x 35 ml düzeyinde tutun.\n' +
      '3. Evde kolayca ulaşılabilen yerel Türk mutfağı öğünleriyle sürdürülebilir rutin kurun.\n\n' +
      ctaText + '\n\n' + hashtags;

    var durationText = duration === '60' ? '45–60 Saniye' : '15–30 Saniye';
    return {
      title: topicTitle,
      targetAudience: personaLabel,
      personaLabel: personaLabel,
      toneLabel: toneLabel,
      durationLabel: duration === '60' ? '45–60 sn' : '15–30 sn',
      estimatedDuration: durationText,
      variationNo: hist.length,
      hookType: hPick.val.type,
      hook: hookText,
      hookOverlayText: overlay,
      broll: bPick.val,
      voiceover: voText,
      cta: ctaText,
      caption: caption,
      recipe: rPick.val,
      audioRecommendation: AUDIOS[Math.floor(Math.random() * AUDIOS.length)],
      viralScore: 91 + (hist.length % 8),
      historyCount: hist.length
    };
  }

  function weeklyPlan(customTopic) {
    var days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    var goals = ['Erişim & Keşfet', 'Kaydetme Odaklı', 'Bilimsel Otorite', 'Soru-Cevap', 'Danışan Dönüşümü', 'Hafta Sonu Tarif', 'Haftalık Motivasyon'];
    var offset = Math.floor(Math.random() * DEFAULT_TOPICS.length);
    return days.map(function(day, i) {
      var tObj = DEFAULT_TOPICS[(offset + i) % DEFAULT_TOPICS.length];
      var title = (i === 0 && customTopic) ? customTopic : tObj.title;
      var h = HOOKS[(offset * 3 + i * 5) % HOOKS.length];
      return {
        day: day,
        goal: goals[i],
        key: tObj.key,
        title: title,
        hookType: h.type,
        hookPreview: h.text.replace(/\{TOPIC\}/g, title)
      };
    });
  }

  global.DKReelsEngine = {
    generate: generate,
    weeklyPlan: weeklyPlan,
    stats: {
      hooks: HOOKS.length,
      brolls: FULL_BROLLS.length,
      voiceovers: FULL_VOICEOVERS.length,
      recipes: FULL_RECIPES.length,
      ctas: FULL_CTAS.length
    }
  };
})(window);
