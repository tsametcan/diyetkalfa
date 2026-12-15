/* ========================================================================== */
/* DIYETKALFA - 180+ SIFIR TEKRARLI TURK MUTFAGI BESLENME MOTORU (v2026.12)   */
/* ========================================================================== */
(function () {
  if (window.DKTurkishMealEngine) return;

  var DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

  /* 1. KAHVALTI HAVUZU (36 BENZERSİZ SEÇENEK) */
  var BREAKFASTS = [
    { id: 'bf01', title: 'Ispanaklı & Lor Peynirli Tava Omleti & Zeytin', desc: '2 yumurta, taze ıspanak, 45g lor peyniri, 5 zeytin, söğüş domates ve salatalık.', kcal: 360, a: ['yumurta', 'sut'] },
    { id: 'bf02', title: 'Ev Usulü Köy Biberli Menemen & Az Tuzlu Beyaz Peynir', desc: '2 yumurta, yeşil biber, domates, 30g beyaz peynir ve 1 dilim tam buğday ekmeği.', kcal: 355, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf03', title: 'Avokadolu Tam Buğday Ekmeği & Poşe Yumurta', desc: '1 dilim ekşi mayalı tam buğday, 1/4 ezilmiş avokado, 2 poşe yumurta ve çörek otu.', kcal: 380, a: ['yumurta', 'gluten'] },
    { id: 'bf04', title: 'Dereotlu Beyaz Peynir, Ceviz & Klasik Söğüş Tabağı', desc: '60g az tuzlu beyaz peynir, 3 tam ceviz, 5 zeytin, bol yeşillik ve 1 dilim çavdar ekmeği.', kcal: 350, a: ['sut', 'kuruyemis', 'gluten'] },
    { id: 'bf05', title: 'Tarçınlı Yulaf & Chia Kasesi (Ev Yoğurdu ile)', desc: '4 YK yulaf ezmesi, 1 TK chia, 150g ev yoğurdu, yarım yeşil elma ve 2 tam ceviz.', kcal: 365, a: ['sut', 'kuruyemis'] },
    { id: 'bf06', title: 'Mantarlı & Az Yağlı Kaşarlı Sebzeli Omlet', desc: '2 yumurta, 60g kültür mantarı, 25g kaşar peyniri, roka ve 5 zeytin.', kcal: 370, a: ['yumurta', 'sut'] },
    { id: 'bf07', title: 'Fırın Kabak Mücver (2 Adet) & Süzme Yoğurt', desc: 'Fırında pişmiş dereotlu kabak mücver, 2 YK süzme yoğurt ve bol yeşillik.', kcal: 345, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf08', title: 'Lor Peynirli & Kapya Biberli Tam Buğday Tost', desc: '2 ince dilim tam buğday, 60g lor, köz kapya biber, kekik ve 1 haşlanmış yumurta.', kcal: 375, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf09', title: 'Haşlanmış Yumurta, Zeytin, Yeşillik & Ceviz Tabağı', desc: '2 haşlanmış yumurta, 6 zeytin, 2 tam ceviz, maydanoz-roka ve 1 dilim karabuğday ekmeği.', kcal: 365, a: ['yumurta', 'kuruyemis'] },
    { id: 'bf10', title: 'Tahin-Pekmez Dengeli Protein Kahvaltı Tabağı', desc: '1 haşlanmış yumurta, 40g lor, 1 TK tahin + 1 TK üzüm pekmezi, 1 dilim çavdar ekmeği.', kcal: 385, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf11', title: 'Peynirli & Maydanozlu Yulaflı Tava Krebi', desc: '3 YK yulaf unu, 1 yumurta, 40g beyaz peynir, maydanoz, yanında söğüş domates.', kcal: 360, a: ['yumurta', 'sut'] },
    { id: 'bf12', title: 'Çılbır (Sarımsaklı Süzme Yoğurtlu Poşe Yumurta)', desc: '2 poşe yumurta, 3 YK süzme yoğurt, 1 TK pul biberli zeytinyağı ve 1 dilim çavdar.', kcal: 375, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf13', title: 'Zeytin Ezmeli & Hellim Peynirli Izgara Kahvaltı', desc: '50g ızgara az tuzlu hellim, 1 TK zeytin ezmesi, domates, salatalık ve 1 dilim tam buğday.', kcal: 370, a: ['sut', 'gluten'] },
    { id: 'bf14', title: 'Köz Patlıcanlı & Çökelekli Anadolu Kahvaltısı', desc: '60g taze çökelek, 2 YK köz patlıcan, 2 tam ceviz, yeşil biber ve 1 dilim ekşi mayalı.', kcal: 350, a: ['sut', 'kuruyemis', 'gluten'] },
    { id: 'bf15', title: 'Pırasalı & Lorlu Fırın Yumurta Muffin (2 Adet)', desc: '2 yumurta, ince doğranmış pırasa, 40g lor peyniri, yanında 5 zeytin ve roka.', kcal: 355, a: ['yumurta', 'sut'] },
    { id: 'bf16', title: 'Kefirli & Keten Tohumlu Yulaf Pudingi', desc: '1 su bardağı kefir, 4 YK yulaf, 1 TK keten tohumu, 8 çiğ badem ve 5 yaban mersini.', kcal: 360, a: ['sut', 'kuruyemis'] },
    { id: 'bf17', title: 'Domatesli & Fesleğenli Mozzarella-Yumurta Tabağı', desc: '1 haşlanmış yumurta, 50g light mozzarella, çeri domates, fesleğen ve 1 dilim çavdar.', kcal: 355, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf18', title: 'Semizotlu & Cevizli Süzme Yoğurt Kahvaltı Kasesi', desc: '150g süzme yoğurt, taze semizotu, 3 tam ceviz, 1 haşlanmış yumurta ve çörek otu.', kcal: 365, a: ['yumurta', 'sut', 'kuruyemis'] },
    { id: 'bf19', title: 'Nohut Unlu & Sebzeli Glutensiz Tava Omleti', desc: '3 YK nohut unu, kapya biber, maydanoz, 5 zeytin, 1/4 avokado ve söğüş.', kcal: 350, a: ['baklagil'] },
    { id: 'bf20', title: 'Fıstık Ezmeli & Muzlu Karabuğday Krep', desc: '3 YK karabuğday unu, 1 yumurta, 1 TK şekersiz fıstık ezmesi ve yarım muz.', kcal: 375, a: ['yumurta', 'kuruyemis'] },
    { id: 'bf21', title: 'Kaşarlı & Dereotlu Galeta-Yumurta Pratik Kahvaltı', desc: '2 haşlanmış yumurta, 30g kaşar, 2 tam buğday galeta, 5 zeytin ve salatalık.', kcal: 360, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf22', title: 'Kırmızı Biberli & Çökelekli Sıcak Tava', desc: '50g çökelek, 1 yumurta, kırmızı kapya biber, 1 TK zeytinyağı ve 1 dilim çavdar.', kcal: 345, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf23', title: 'Yeşil Elmalı & Tarçınlı Sıcak Yulaf Lapası', desc: '4 YK yulaf, 1 su bardağı süt, yarım elma, 10 çiğ fındık ve toz tarçın.', kcal: 365, a: ['sut', 'kuruyemis'] },
    { id: 'bf24', title: 'Taze Naneli & Labneli Tam Tahıllı Sandviç', desc: '2 ince dilim tam tahıllı ekmek, 2 YK labne, taze nane, salatalık ve 1 yumurta.', kcal: 355, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf25', title: 'Zeytinyağlı Zahterli & Peynirli Hatay Kahvaltısı', desc: '50g az tuzlu peynir, 1 TK zahter + 1 TK zeytinyağı, 1 yumurta ve 1 dilim tam buğday.', kcal: 375, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf26', title: 'Kabak Çekirdekli & Lorlu Söğüş Protein Kasesi', desc: '80g lor peyniri, 1 YK çiğ kabak çekirdeği, çeri domates, salatalık ve 1 yumurta.', kcal: 350, a: ['yumurta', 'sut', 'kuruyemis'] },
    { id: 'bf27', title: 'Köz Biberli & Tulum Peynirli Çavdar Tabağı', desc: '40g az yağlı tulum peyniri, köz kırmızı biber, 2 tam ceviz ve 1 dilim çavdar.', kcal: 360, a: ['sut', 'kuruyemis', 'gluten'] },
    { id: 'bf28', title: 'Brokolili & Beyaz Peynirli Fırın Omlet Dilimi', desc: '2 yumurta, haşlanmış brokoli çiçekleri, 30g beyaz peynir ve 5 zeytin.', kcal: 355, a: ['yumurta', 'sut'] },
    { id: 'bf29', title: 'Sütlü & Bademli Karabuğday Lapası', desc: '4 YK haşlanmış karabuğday, 1 su bardağı süt, 10 çiğ badem, tarçın ve 2 kuru kayısı.', kcal: 365, a: ['sut', 'kuruyemis'] },
    { id: 'bf30', title: 'Maydanozlu & Pul Biberli Çırpılmış Yumurta', desc: '2 yumurta, 30g lor peyniri, bol maydanoz, 5 zeytin ve 1 dilim tam buğday ekmeği.', kcal: 350, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf31', title: 'Havuçlu & Tarçınlı Yulaf Pankek (3 Adet) & Yoğurt', desc: '3 YK yulaf, 1 yumurta, rendelenmiş havuç, tarçın ve yanında 2 YK süzme yoğurt.', kcal: 370, a: ['yumurta', 'sut'] },
    { id: 'bf32', title: 'Humuslu & Haşlanmış Yumurtalı Akdeniz Tabağı', desc: '2 YK ev yapımı humus, 1 haşlanmış yumurta, 5 zeytin, roka ve 1 dilim çavdar.', kcal: 365, a: ['yumurta', 'baklagil', 'gluten'] },
    { id: 'bf33', title: 'Taze Soğanlı & Çökelekli Yumurta Kavurma', desc: '2 yumurta, taze yeşil soğan, 40g çökelek, 1 TK zeytinyağı ve söğüş.', kcal: 360, a: ['yumurta', 'sut'] },
    { id: 'bf34', title: 'Armutlu & Cevizli Probiyotik Yoğurt Kasesi', desc: '180g probiyotik yoğurt, 3 YK yulaf, yarım armut, 2 tam ceviz ve keten tohumu.', kcal: 355, a: ['sut', 'kuruyemis'] },
    { id: 'bf35', title: 'Kuru Domatesli & Kekikli Beyaz Peynir Tabağı', desc: '50g beyaz peynir, 3 kuru domates, 1 haşlanmış yumurta, 6 zeytin ve 1 dilim tam buğday.', kcal: 370, a: ['yumurta', 'sut', 'gluten'] },
    { id: 'bf36', title: 'Ispanaklı & Karabuğdaylı Glutensiz Krep & Peynir', desc: '3 YK karabuğday unu, taze ıspanak, 1 yumurta, 40g beyaz peynir ve çeri domates.', kcal: 360, a: ['yumurta', 'sut'] }
  ];

  /* 2. ANA ÖĞÜN HAVUZU (60 BENZERSİZ SEÇENEK - 5 PROTEİN GRUBU x 12) */
  var MAINS = [
    /* Kurubaklagil (12) */
    { id: 'mn01', g: 'baklagil', title: 'Zeytinyağlı Yeşil Mercimek Yemeği', desc: '6 YK az yağlı ev yapımı yeşil mercimek yemeği.', kcal: 280, a: ['baklagil'] },
    { id: 'mn02', g: 'baklagil', title: 'Etsiz Ev Usulü Nohut Yemeği', desc: '6 YK kimyonlu haşlanmış ev yapımı nohut yemeği.', kcal: 290, a: ['baklagil'] },
    { id: 'mn03', g: 'baklagil', title: 'Zeytinyağlı Kuru Fasulye & Soğan Piyazı', desc: '6 YK geleneksel kuru fasulye ve sumaklı piyaz.', kcal: 295, a: ['baklagil'] },
    { id: 'mn04', g: 'baklagil', title: 'Zeytinyağlı Havuçlu Barbunya Pilaki', desc: '6 YK dereotlu ve limonlu barbunya pilaki.', kcal: 285, a: ['baklagil'] },
    { id: 'mn05', g: 'baklagil', title: 'Maş Fasulyeli & Narlı Buğday Salatası', desc: '5 YK haşlanmış maş fasulyesi, yeşillik ve limon sos.', kcal: 275, a: ['baklagil', 'gluten'] },
    { id: 'mn06', g: 'baklagil', title: 'Ev Yapımı Fırın Mercimek Köftesi (5 Adet)', desc: 'Az yağlı kırmızı mercimek köftesi, marul yaprakları ve limon.', kcal: 270, a: ['baklagil', 'gluten'] },
    { id: 'mn07', g: 'baklagil', title: 'Zeytinyağlı Kuru Börülce Yemeği', desc: '6 YK domatesli ve sarımsaklı kuru börülce yemeği.', kcal: 280, a: ['baklagil'] },
    { id: 'mn08', g: 'baklagil', title: 'Fırın Baharatlı Nohut & Köz Sebze Tabağı', desc: '5 YK fırınlanmış çıtır nohut, köz kapya biber ve kabak.', kcal: 285, a: ['baklagil'] },
    { id: 'mn09', g: 'baklagil', title: 'Ispanaklı Yeşil Mercimek Yahnisi', desc: '6 YK taze ıspanak ve yeşil mercimek uyumlu tencere yemeği.', kcal: 275, a: ['baklagil'] },
    { id: 'mn10', g: 'baklagil', title: 'Zeytinyağlı Kerevizli & Portakallı Nohut', desc: '6 YK kereviz küplü hafif nohut yemeği.', kcal: 285, a: ['baklagil'] },
    { id: 'mn11', g: 'baklagil', title: 'Siyah Mercimekli & Avokadolu Ilık Salata', desc: '5 YK beluga mercimeği, 1/4 avokado ve roka.', kcal: 295, a: ['baklagil'] },
    { id: 'mn12', g: 'baklagil', title: 'Fırın Falafel (4 Adet) & Tahinli Yoğurt Dip', desc: 'Yağsız fırınlanmış nohut köftesi ve 2 YK yoğurt sos.', kcal: 290, a: ['baklagil', 'sut'] },

    /* Zeytinyağlı & Sebze (12) */
    { id: 'mn13', g: 'sebze', title: 'Zeytinyağlı Dereotlu Kabak Yemeği', desc: '7 YK taze dereotlu ve domatesli kabak yemeği.', kcal: 230, a: [] },
    { id: 'mn14', g: 'sebze', title: 'Zeytinyağlı Taze Fasulye Yemeği', desc: '7 YK bol domatesli, az yağlı taze fasulye.', kcal: 235, a: [] },
    { id: 'mn15', g: 'sebze', title: 'Zeytinyağlı Enginar Kalbi (2 Adet)', desc: 'Bezelye ve havuç garnitürlü limonlu zeytinyağlı enginar.', kcal: 245, a: [] },
    { id: 'mn16', g: 'sebze', title: 'Ispanak Kavurma & Sarımsaklı Yoğurt', desc: '7 YK az yağlı ıspanak yemeği ve 3 YK sarımsaklı yoğurt.', kcal: 250, a: ['sut'] },
    { id: 'mn17', g: 'sebze', title: 'Zeytinyağlı Havuçlu Pırasa Yemeği', desc: '7 YK limonlu ve az pirinçli zeytinyağlı pırasa.', kcal: 240, a: [] },
    { id: 'mn18', g: 'sebze', title: 'Fırın Brokoli & Karnabahar Graten', desc: 'Fırında az yağlı peynirli brokoli-karnabahar tabağı.', kcal: 260, a: ['sut'] },
    { id: 'mn19', g: 'sebze', title: 'Zeytinyağlı Semizotu Yemeği', desc: '7 YK bulgurlu taze semizotu yemeği.', kcal: 235, a: ['gluten'] },
    { id: 'mn20', g: 'sebze', title: 'Fırınlanmış Zeytinyağlı Patlıcan Türlüsü', desc: 'Patlıcan, kabak, biber ve domatesle fırın türlüsü.', kcal: 245, a: [] },
    { id: 'mn21', g: 'sebze', title: 'Zeytinyağlı Bamya Yemeği', desc: '7 YK limonlu ve domatesli taze bamya yemeği.', kcal: 235, a: [] },
    { id: 'mn22', g: 'sebze', title: 'Fırın Kabak Sandal (Lor & Sebze Dolgulu)', desc: '2 yarım kabak içinde lor peynirli sebze harcı.', kcal: 255, a: ['sut'] },
    { id: 'mn23', g: 'sebze', title: 'Zeytinyağlı Kereviz & Elmalı Sebze Yemeği', desc: '7 YK portakal sulu hafif zeytinyağlı kereviz.', kcal: 240, a: [] },
    { id: 'mn24', g: 'sebze', title: 'Fırın Mantar & Köz Sebze Sote', desc: '180g kültür mantarı, renkli biber ve kekikli fırın sebze.', kcal: 240, a: [] },

    /* Balık & Deniz Ürünü (12) */
    { id: 'mn25', g: 'balik', title: 'Fırında Izgara Levrek', desc: '160g defne yapraklı ve limonlu fırın levrek fileto.', kcal: 300, a: ['balik'] },
    { id: 'mn26', g: 'balik', title: 'Fırında Somon & Buharda Brokoli', desc: '150g omega-3 zengini fırın somon ve limonlu brokoli.', kcal: 330, a: ['balik'] },
    { id: 'mn27', g: 'balik', title: 'Izgara Çipura Fileto', desc: '160g yağsız ızgara çipura ve taze limon.', kcal: 305, a: ['balik'] },
    { id: 'mn28', g: 'balik', title: 'Sebzeli Mezgit Buğulama', desc: '170g domates, soğan ve maydanozlu mezgit buğulama.', kcal: 280, a: ['balik'] },
    { id: 'mn29', g: 'balik', title: 'Ton Balıklı Akdeniz Yeşil Salatası', desc: '120g süzülmüş light ton balığı, kapari, marul ve mısır.', kcal: 290, a: ['balik'] },
    { id: 'mn30', g: 'balik', title: 'Fırında Kekikli Palamut Dilimleri', desc: '160g fırında pişmiş soğanlı palamut.', kcal: 315, a: ['balik'] },
    { id: 'mn31', g: 'balik', title: 'Fırında Yağsız Hamsi Tava (Kağıtta)', desc: '160g fırın kağıdında pişmiş limonlu Karadeniz hamsisi.', kcal: 295, a: ['balik'] },
    { id: 'mn32', g: 'balik', title: 'Izgara Alabalık & Köz Biber', desc: '170g ızgara dere alabalığı ve közlenmiş köy biberi.', kcal: 295, a: ['balik'] },
    { id: 'mn33', g: 'balik', title: 'Fırında Sardalya Buğulama', desc: '160g domates ve sarımsaklı fırın sardalya.', kcal: 310, a: ['balik'] },
    { id: 'mn34', g: 'balik', title: 'Izgara Uskumru Fileto', desc: '150g ızgara uskumru ve sumaklı kırmızı soğan.', kcal: 320, a: ['balik'] },
    { id: 'mn35', g: 'balik', title: 'Fırında Sebzeli Barbun', desc: '160g fırın kağıdında sebzeli barbun.', kcal: 295, a: ['balik'] },
    { id: 'mn36', g: 'balik', title: 'Zeytinyağlı & Sarımsaklı Karides Güveç', desc: '150g mantarlı ve kapya biberli fırın karides.', kcal: 275, a: ['balik'] },

    /* Kümes Hayvanları (12) */
    { id: 'mn37', g: 'kumes', title: 'Kekikli Izgara Tavuk Göğsü', desc: '140g marine edilmiş ızgara tavuk göğsü ve köz biber.', kcal: 275, a: [] },
    { id: 'mn38', g: 'kumes', title: 'Renkli Biberli Tavuk Sote', desc: '140g domates ve köy biberli az yağlı tavuk sote.', kcal: 285, a: [] },
    { id: 'mn39', g: 'kumes', title: 'Fırın Hindi Göğüs & Kabak Spagetti', desc: '140g biberiyeli fırın hindi göğüs ve kabak şeritleri.', kcal: 270, a: [] },
    { id: 'mn40', g: 'kumes', title: 'Sebzeli Ev Usulü Tavuk Haşlama', desc: '140g derisiz tavuk but/göğüs, havuç ve patates haşlama.', kcal: 290, a: [] },
    { id: 'mn41', g: 'kumes', title: 'Izgara Baharatlı Hindi Köfte (4 Adet)', desc: '130g yağsız hindi kıymasından ızgara köfte.', kcal: 280, a: [] },
    { id: 'mn42', g: 'kumes', title: 'Mantarlı Tavuk Külbastı', desc: '140g ızgara tavuk külbastı ve sote kültür mantarı.', kcal: 285, a: [] },
    { id: 'mn43', g: 'kumes', title: 'Köri & Zerdeçallı Yoğurtlu Tavuk Tava', desc: '140g zerdeçal-yoğurt soslu yağsız tavuk dilimleri.', kcal: 285, a: ['sut'] },
    { id: 'mn44', g: 'kumes', title: 'Fırın Sebzeli Tavuk Şiş (2 Şiş)', desc: '140g tavuk şiş, çeri domates ve arpacık soğan.', kcal: 280, a: [] },
    { id: 'mn45', g: 'kumes', title: 'Ispanaklı & Mantarlı Hindi Sote', desc: '140g kuşbaşı hindi göğsü, taze ıspanak ve mantar.', kcal: 275, a: [] },
    { id: 'mn46', g: 'kumes', title: 'Fırın Poşetinde Sebzeli Tavuk Baget (Derisiz)', desc: '2 küçük derisiz baget, havuç ve kabak dilimleri.', kcal: 295, a: [] },
    { id: 'mn47', g: 'kumes', title: 'Limon & Kekik Soslu Izgara Hindi Fileto', desc: '140g yağsız ızgara hindi fileto.', kcal: 265, a: [] },
    { id: 'mn48', g: 'kumes', title: 'Fırın Tavuklu Kabak Mücver Tabağı', desc: '120g didiklenmiş tavuklu fırın sebze tabağı.', kcal: 285, a: ['yumurta'] },

    /* Kırmızı Et (12) */
    { id: 'mn49', g: 'kirmizi', title: 'Ev Yapımı Izgara Anne Köftesi (4 Adet)', desc: '120g yağsız dana kıymasından kimyonlu ızgara köfte.', kcal: 300, a: [] },
    { id: 'mn50', g: 'kirmizi', title: 'Sebzeli Ev Usulü Tas Kebabı', desc: '120g yağsız dana kuşbaşı, havuç ve domates soslu tas kebabı.', kcal: 310, a: [] },
    { id: 'mn51', g: 'kirmizi', title: 'Izgara Dana Bonfile Dilimleri', desc: '120g az yağlı ızgara dana bonfile ve kekik.', kcal: 295, a: [] },
    { id: 'mn52', g: 'kirmizi', title: 'Kıymalı Semizotu Yemeği', desc: '7 YK yağsız dana kıymalı taze semizotu yemeği.', kcal: 280, a: [] },
    { id: 'mn53', g: 'kirmizi', title: 'Fırın Sebzeli Dana Güveç', desc: '120g dana kuşbaşı, patlıcan, kabak ve biber güveç.', kcal: 305, a: [] },
    { id: 'mn54', g: 'kirmizi', title: 'Fırınlanmış İzmir Köfte (3 Adet)', desc: 'Kızartılmadan fırınlanmış köfte, domates sos ve biber.', kcal: 310, a: [] },
    { id: 'mn55', g: 'kirmizi', title: 'Kıymalı Karnabahar Yemeği', desc: '7 YK yağsız kıymalı ve salçalı karnabahar.', kcal: 275, a: [] },
    { id: 'mn56', g: 'kirmizi', title: 'Fırınlanmış Patlıcan Musakka', desc: 'Kızartmasız fırın patlıcan ve 90g yağsız dana kıyma.', kcal: 295, a: [] },
    { id: 'mn57', g: 'kirmizi', title: 'Kıymalı Ispanak Yemeği', desc: '7 YK yağsız dana kıymalı taze ıspanak.', kcal: 280, a: [] },
    { id: 'mn58', g: 'kirmizi', title: 'Kıymalı Kapuska (Beyaz Lahana)', desc: '7 YK bol lifli yağsız kıymalı kapuska.', kcal: 270, a: [] },
    { id: 'mn59', g: 'kirmizi', title: 'Sote Mantarlı Dana Biftek', desc: '120g ızgara dana biftek ve sarımsaklı mantar.', kcal: 305, a: [] },
    { id: 'mn60', g: 'kirmizi', title: 'Kıymalı Kabak Dolması (2 Adet)', desc: 'Az pirinçli ve yağsız kıymalı dereotlu kabak dolması.', kcal: 295, a: [] }
  ];

  /* 3. EŞLİKÇİ, ÇORBA & KOMPLEKS KARBONHİDRAT HAVUZU (36 BENZERSİZ SEÇENEK) */
  var SIDES = [
    { id: 'sd01', t: 'corba', title: '1 Kase Kırmızı Mercimek Çorbası', kcal: 120, a: ['baklagil'] },
    { id: 'sd02', t: 'corba', title: '1 Kase Ev Tarhana Çorbası', kcal: 130, a: ['gluten', 'sut'] },
    { id: 'sd03', t: 'corba', title: '1 Kase Ezogelin Çorbası', kcal: 125, a: ['baklagil', 'gluten'] },
    { id: 'sd04', t: 'corba', title: '1 Kase Naneli Yayla Çorbası', kcal: 125, a: ['sut'] },
    { id: 'sd05', t: 'corba', title: '1 Kase Kremasız Brokoli Çorbası', kcal: 95, a: [] },
    { id: 'sd06', t: 'corba', title: '1 Kase Dereotlu Kabak Çorbası', kcal: 95, a: [] },
    { id: 'sd07', t: 'corba', title: '1 Kase Köz Domates Çorbası', kcal: 105, a: [] },
    { id: 'sd08', t: 'corba', title: '1 Kase Sebzeli Şehriye Çorbası', kcal: 115, a: ['gluten'] },
    { id: 'sd09', t: 'corba', title: '1 Kase Yoğurtlu Semizotu Çorbası', kcal: 110, a: ['sut'] },
    { id: 'sd10', t: 'corba', title: '1 Kase Kereviz & Havuç Çorbası', kcal: 100, a: [] },
    { id: 'sd11', t: 'corba', title: '1 Kase Mantar Çorbası (Sütlü)', kcal: 115, a: ['sut'] },
    { id: 'sd12', t: 'corba', title: '1 Kase Mercimekli Ispanak Çorbası', kcal: 115, a: ['baklagil'] },
    { id: 'sd13', t: 'salata', title: 'Naneli Cacık & Mevsim Salata', kcal: 110, a: ['sut'] },
    { id: 'sd14', t: 'salata', title: 'Bol Limonlu Roka-Nar Salatası', kcal: 95, a: [] },
    { id: 'sd15', t: 'salata', title: 'Çoban Salata (1 TK Zeytinyağlı)', kcal: 100, a: [] },
    { id: 'sd16', t: 'salata', title: 'Mor Lahana & Havuç Salatası', kcal: 90, a: [] },
    { id: 'sd17', t: 'salata', title: 'Semizotlu & Yoğurtlu Salata', kcal: 115, a: ['sut'] },
    { id: 'sd18', t: 'salata', title: 'Sumaklı Gavurdağı Salatası (Cevizli)', kcal: 125, a: ['kuruyemis'] },
    { id: 'sd19', t: 'salata', title: 'Taze Naneli Yeşil Bahçe Salatası', kcal: 85, a: [] },
    { id: 'sd20', t: 'salata', title: 'Köz Biberli & Maydanozlu Salata', kcal: 95, a: [] },
    { id: 'sd21', t: 'salata', title: 'Turplu & Limonlu Akdeniz Salatası', kcal: 90, a: [] },
    { id: 'sd22', t: 'salata', title: 'Sarımsaklı Ev Yoğurdu & Roka', kcal: 115, a: ['sut'] },
    { id: 'sd23', t: 'karb', title: '3 YK Siyez Bulgur Pilavı & Yeşil Salata', kcal: 135, a: ['gluten'] },
    { id: 'sd24', t: 'karb', title: '3 YK Haşlanmış Karabuğday & Cacık', kcal: 140, a: ['sut'] },
    { id: 'sd25', t: 'karb', title: '3 YK Kinoa Salatası (Limonlu)', kcal: 135, a: [] },
    { id: 'sd26', t: 'karb', title: '3 YK Domatesli Bulgur Pilavı & Ayran', kcal: 145, a: ['gluten', 'sut'] },
    { id: 'sd27', t: 'karb', title: '1 Dilim Ekşi Mayalı Çavdar & Mevsim Salata', kcal: 130, a: ['gluten'] },
    { id: 'sd28', t: 'karb', title: '3 YK Tam Buğday Erişte & Yoğurt', kcal: 145, a: ['gluten', 'sut'] },
    { id: 'sd29', t: 'karb', title: '1 Küçük Haşlanmış Patates & Roka', kcal: 125, a: [] },
    { id: 'sd30', t: 'karb', title: '3 YK Fırınlanmış Tatlı Patates & Salata', kcal: 130, a: [] },
    { id: 'sd31', t: 'karb', title: '1 Dilim Tam Buğday Ekmeği & Ev Ayranı', kcal: 140, a: ['gluten', 'sut'] },
    { id: 'sd32', t: 'karb', title: '3 YK Şehriyeli Basmati Pilavı & Salata', kcal: 140, a: ['gluten'] },
    { id: 'sd33', t: 'icecek', title: '1 Su Bardağı Ev Yapımı Naneli Ayran & Salata', kcal: 115, a: ['sut'] },
    { id: 'sd34', t: 'icecek', title: '1 Su Bardağı Sade Kefir & Yeşil Salata', kcal: 125, a: ['sut'] },
    { id: 'sd35', t: 'icecek', title: '1 Kase Ev Yoğurdu & Çoban Salata', kcal: 130, a: ['sut'] },
    { id: 'sd36', t: 'icecek', title: '1 Su Bardağı Şalgam Suyu (Tuzsuz) & Roka', kcal: 85, a: [] }
  ];

  /* 4. ARA ÖĞÜN HAVUZU (48 BENZERSİZ SEÇENEK - KUŞLUK & İKİNDİ & GECE) */
  var SNACKS = [
    { id: 'sn01', title: '1 Su Bardağı Sade Kefir & 2 Tam Ceviz İçi', desc: 'Probiyotik destek ve omega-3 yağ asidi dengesi.', kcal: 135, a: ['sut', 'kuruyemis'] },
    { id: 'sn02', title: '1 Küçük Yeşil Elma, 10 Çiğ Badem & Tarçın', desc: 'Düşük glisemik indeksli lif ve E vitamini kaynağı.', kcal: 140, a: ['kuruyemis'] },
    { id: 'sn03', title: '1 Kase Probiyotik Yoğurt & 1 Avuç Yaban Mersini', desc: 'Antioksidan ve bağırsak dostu ara öğün.', kcal: 135, a: ['sut'] },
    { id: 'sn04', title: '2 Tam Buğday Kraker & 1 TK Şekersiz Fıstık Ezmesi', desc: 'Uzun süre tokluk sağlayan kompleks karbonhidrat + yağ.', kcal: 145, a: ['gluten', 'kuruyemis'] },
    { id: 'sn05', title: 'Lor Peynirli Salatalık Ruloları & 6 Çiğ Fındık', desc: 'Hafif protein ve sağlıklı tekli doymamış yağ.', kcal: 130, a: ['sut', 'kuruyemis'] },
    { id: 'sn06', title: '1 Su Bardağı Naneli Ayran & 2 Tam Tahıllı Galeta', desc: 'Mideyi rahatlatan geleneksel pratik ara öğün.', kcal: 135, a: ['sut', 'gluten'] },
    { id: 'sn07', title: '1 Çay Bardağı Sarı Leblebi & 2 Gün Kurusu Kayısı', desc: 'Bitkisel lif ve potasyum açısından zengin klasik ikili.', kcal: 140, a: ['baklagil'] },
    { id: 'sn08', title: 'Ev Yapımı Chia Puding (100g) & 5 Frambuaz', desc: 'Omega-3 ve yüksek çözünür lif desteği.', kcal: 135, a: ['sut'] },
    { id: 'sn09', title: '1 Orta Boy Armut & 8 Çiğ Kaju', desc: 'Pektin lifi ve mineral dengesi sağlayan meyve-kuruyemiş.', kcal: 145, a: ['kuruyemis'] },
    { id: 'sn10', title: '3 YK Süzme Yoğurt, 1 TK Keten Tohumu & Tarçın', desc: 'Kan şekerini dengede tutan yüksek proteinli kase.', kcal: 135, a: ['sut'] },
    { id: 'sn11', title: '2 Orta Boy Mandalina & 10 Çiğ Fındık', desc: 'C ve E vitamini sinerjisi sunan mevsimsel ara öğün.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn12', title: '1 Orta Boy Kivi & 2 Tam Ceviz İçi', desc: 'Yüksek C vitamini ve sindirim enzimi desteği.', kcal: 130, a: ['kuruyemis'] },
    { id: 'sn13', title: '1 Küçük Şeftali & 1 Su Bardağı Süt (Tarçınlı)', desc: 'Kalsiyum ve doğal meyve şekeri dengesi.', kcal: 140, a: ['sut'] },
    { id: 'sn14', title: '2 Hurma (İçi 1’er Çiğ Bademli) & Bitki Çayı', desc: 'Tatlı isteğini doğal yolla yöneten dengeli atıştırmalık.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn15', title: '1 Kase Ev Yoğurdu & 1 YK Çiğ Kabak Çekirdeği', desc: 'Magnezyum ve çinko zengini tokluk kasesi.', kcal: 145, a: ['sut', 'kuruyemis'] },
    { id: 'sn16', title: '10 Çilek & 2 YK Lor Peyniri (Tarçınlı)', desc: 'Düşük kalorili, yüksek antioksidanlı ara öğün.', kcal: 125, a: ['sut'] },
    { id: 'sn17', title: '1 Dilim Ananas & 10 Çiğ Badem', desc: 'Bromelain enzimi ile ödem atımını destekler.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn18', title: '1 Küçük Nar (Yarım) & 1 Su Bardağı Kefir', desc: 'Polifenol ve probiyotik birleşimi.', kcal: 140, a: ['sut'] },
    { id: 'sn19', title: '2 Kuru İncir (Yarım) & 2 Tam Ceviz İçi', desc: 'Yüksek kalsiyum ve doğal lif deposu.', kcal: 145, a: ['kuruyemis'] },
    { id: 'sn20', title: '1 Su Bardağı Ayran & 1 Küçük Avuç Beyaz Leblebi', desc: 'Pratik ve düşük yağlı ikindi seçeneği.', kcal: 130, a: ['sut', 'baklagil'] },
    { id: 'sn21', title: 'Havuç & Salatalık Çubukları + 2 YK Humus', desc: 'Çıtır sebze lifi ve nohut proteini.', kcal: 135, a: ['baklagil'] },
    { id: 'sn22', title: '1 Orta Boy Portakal & 8 Çiğ Badem', desc: 'Bağışıklık destekli C vitamini ara öğünü.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn23', title: '1 Kase Cacık & 1 Adet Tam Çavdar Etimek', desc: 'Ferahlatıcı ve düşük glisemik yüklü ara öğün.', kcal: 125, a: ['sut', 'gluten'] },
    { id: 'sn24', title: '1 Küçük Muz (Yarım) & 1 TK Fıstık Ezmesi', desc: 'Potasyum ve sağlıklı yağla hızlı enerji dengesi.', kcal: 145, a: ['kuruyemis'] },
    { id: 'sn25', title: '15 Adet Kiraz & 1 Kase Ev Yoğurdu', desc: 'Mevsimsel antioksidan ve uyku dostu melatonin.', kcal: 135, a: ['sut'] },
    { id: 'sn26', title: '1 Avuç Yaban Mersini & 2 Tam Ceviz İçi', desc: 'Zihin açıklığı ve antioksidan desteği.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn27', title: '1 Su Bardağı Tarçınlı Süt & 6 Çiğ Fındık', desc: 'Akşam açlığını yatıştıran sıcak/soğuk ara öğün.', kcal: 140, a: ['sut', 'kuruyemis'] },
    { id: 'sn28', title: '3 Kuru Erik & 10 Çiğ Badem', desc: 'Bağırsak hareketlerini destekleyen lif ikilisi.', kcal: 140, a: ['kuruyemis'] },
    { id: 'sn29', title: '1 Adet Karabuğday Patlağı & 2 YK Labne & Dereotu', desc: 'Glutensiz, hafif ve doyurucu atıştırmalık.', kcal: 130, a: ['sut'] },
    { id: 'sn30', title: '1 Küçük Greyfurt & 8 Çiğ Badem', desc: 'Düşük glisemik indeksli ferah ara öğün.', kcal: 130, a: ['kuruyemis'] },
    { id: 'sn31', title: '1 Kase Süzme Yoğurt (100g) & 1 TK Çörek Otu', desc: 'Kan şekeri dengesine destek olan sade protein.', kcal: 130, a: ['sut'] },
    { id: 'sn32', title: '2 Adet Mürdüm Eriği & 2 Tam Ceviz İçi', desc: 'Doğal lif ve omega-3 dengesi.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn33', title: '1 Su Bardağı Sade Kefir & 1 Küçük Yeşil Elma', desc: 'Probiyotik + pektin lifi kombinasyonu.', kcal: 145, a: ['sut'] },
    { id: 'sn34', title: '1 Dilim Az Tuzlu Beyaz Peynir & 4 Çeri Domates', desc: 'Sıfır şekerli, yüksek proteinli tuzlu ara öğün.', kcal: 125, a: ['sut'] },
    { id: 'sn35', title: '1 Avuç Çiğ Kabak Çekirdeği (15g) & Yeşil Çay', desc: 'Magnezyum ve kateşin destekli metabolik ara öğün.', kcal: 120, a: ['kuruyemis'] },
    { id: 'sn36', title: '1 Kase Ev Yoğurdu & 2 YK Nar Tanesi', desc: 'Ferahlatıcı ve düşük kalorili ara öğün.', kcal: 130, a: ['sut'] },
    { id: 'sn37', title: '1 Küçük Ayva (Yarım, Tarçınlı) & 8 Çiğ Fındık', desc: 'Yüksek çözünür lifli uzun tokluk sağlayan ikili.', kcal: 135, a: ['kuruyemis'] },
    { id: 'sn38', title: '2 YK Lor Peyniri, 1 TK Zeytinyağı & 1 Galeta', desc: 'Hafif Akdeniz usulü tuzlu ara öğün.', kcal: 140, a: ['sut', 'gluten'] },
    { id: 'sn39', title: '1 Su Bardağı Laktozsuz Süt & 2 Kuru Kayısı', desc: 'Sindirim dostu kalsiyum ve potasyum kaynağı.', kcal: 135, a: ['sut'] },
    { id: 'sn40', title: '12 Adet Böğürtlen & 2 Tam Ceviz İçi', desc: 'Düşük karbonhidratlı yüksek lifli ara öğün.', kcal: 130, a: ['kuruyemis'] },
    { id: 'sn41', title: '1 Adet Kırmızı Elma & 1 Su Bardağı Tarçınlı Kefir', desc: 'Doyurucu ve bağırsak dostu kuşluk.', kcal: 145, a: ['sut'] },
    { id: 'sn42', title: '2 Dilim Kavun (İnce) & 30g Beyaz Peynir', desc: 'Yaz aylarına uygun ferah protein-meyve dengesi.', kcal: 140, a: ['sut'] },
    { id: 'sn43', title: '1 YK Çiğ Antep Fıstığı (Kabuksuz) & 1 Küçük Armut', desc: 'Yüksek antioksidan ve lif birleşimi.', kcal: 145, a: ['kuruyemis'] },
    { id: 'sn44', title: '1 Kase Ev Yoğurdu & 1 TK Yulaf Kepeği & Tarçın', desc: 'Kolesterol ve tokluk yönetimine destek.', kcal: 130, a: ['sut'] },
    { id: 'sn45', title: '3 Adet Kuru Dut (1 YK) & 10 Çiğ Badem', desc: 'Demir ve E vitamini açısından dengeli ara öğün.', kcal: 140, a: ['kuruyemis'] },
    { id: 'sn46', title: '1 Su Bardağı Naneli Ayran & 1 Haşlanmış Yumurta', desc: 'Yüksek proteinli spor sonrası / ikindi seçeneği.', kcal: 145, a: ['sut', 'yumurta'] },
    { id: 'sn47', title: '1 Orta Boy Nektarin & 8 Çiğ Kaju', desc: 'Beta-karoten ve sağlıklı yağ dengesi.', kcal: 140, a: ['kuruyemis'] },
    { id: 'sn48', title: '1 Kase Probiyotik Yoğurt & 1 TK Chia Tohumu', desc: 'Gece açlığını önleyen hafif probiyotik kase.', kcal: 130, a: ['sut'] }
  ];

  var DETOX_WATERS = [
    { id: 'dw01', title: 'Limon, Taze Nane & Salatalık Detoks Suyu', time: 'Gün Boyu (1.5 L)', desc: '1 litre suya yarım limon, 5 dilim salatalık ve taze nane yaprakları.' },
    { id: 'dw02', title: 'Çubuk Tarçın & Yeşil Elma Suyu', time: 'Gün Boyu (1.5 L)', desc: '1 çubuk tarçın ve 4 ince dilim yeşil elma ile kan şekeri dostu infüzyon.' },
    { id: 'dw03', title: 'Taze Zencefil, Limon & Maydanoz Suyu', time: 'Gün Boyu (1.5 L)', desc: '2 ince dilim taze zencefil, 5 dal maydanoz ve limon dilimleri.' },
    { id: 'dw04', title: 'Hibiskus & Karanfil Soğuk Demleme', time: 'Gün Boyu (1 L)', desc: '1 YK kuru hibiskus ve 2 adet karanfil soğuk demleme.' },
    { id: 'dw05', title: 'Yeşil Çay, Limon & Salatalık İnfüzyonu', time: 'Öğleye Kadar (1 L)', desc: 'Demlenip soğutulmuş 1 fincan yeşil çay, limon ve salatalık.' },
    { id: 'dw06', title: 'Kiraz Sapı & Mısır Püskülü Bitkisel Su', time: 'Gün Boyu (1 L)', desc: 'Hafif ödem desteği için şekersiz ılık/soğuk bitkisel demleme.' },
    { id: 'dw07', title: 'Taze Fesleğen, Çilek & Limon Suyu', time: 'Gün Boyu (1.5 L)', desc: '3 dilim çilek, taze fesleğen yaprakları ve yarım limon.' },
    { id: 'dw08', title: 'Biberiye & Greyfurt İnfüzyonu', time: 'Gün Boyu (1 L)', desc: '1 küçük dal taze biberiye ve 2 ince dilim greyfurt.' }
  ];

  var HEALTHY_DESSERTS = [
    { id: 'hd01', title: 'Tarçınlı Fırın Elma (Yarım) & 1 Ceviz', kcal: 115, desc: 'Şekersiz, tarçın ve 1 tam cevizle fırınlanmış yarım elma.' },
    { id: 'hd02', title: 'Hurmalı & Kakaolu Enerji Topu (1 Adet)', kcal: 110, desc: 'Hurma, ham kakao, yulaf ve fındıkla şekersiz pratik top.' },
    { id: 'hd03', title: 'Chia & Frambuazlı Mini Kuplar', kcal: 120, desc: 'Süt, chia tohumu ve taze frambuazla rafine şekersiz tatlı.' },
    { id: 'hd04', title: 'Kakaolu Avokado Mousse (2 YK)', kcal: 125, desc: 'Olgun avokado, 1 TK ham kakao ve yarım hurma püresi.' },
    { id: 'hd05', title: 'Tarçınlı & Lorlu Kabak Tatlısı (1 İnce Dilim)', kcal: 115, desc: 'Şekersiz fırın bal kabağı üzerine 1 YK lor ve 1 ceviz.' },
    { id: 'hd06', title: 'Bitter Çikolatalı Çilek (2 Kare %70 Bitter)', kcal: 115, desc: '2 küçük kare %70 bitter çikolata ve 4 adet taze çilek.' },
    { id: 'hd07', title: 'Sütlü & Tarçınlı Yulaf Muhallebisi (Mini)', kcal: 120, desc: 'Yulaf unu, süt ve tarçınla pişirilmiş rafine şekersiz kase.' },
    { id: 'hd08', title: 'Yoğurtlu & Yaban Mersinli Dondurulmuş Bar', kcal: 110, desc: 'Süzme yoğurt ve taze meyveyle hazırlanan hafif tatlı.' }
  ];

  var lastGeneratedIds = new Set();

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function hasAllergen(item, blockedAllergens) {
    if (!blockedAllergens || !blockedAllergens.length || !item.a || !item.a.length) return false;
    for (var i = 0; i < blockedAllergens.length; i++) {
      if (item.a.indexOf(blockedAllergens[i]) >= 0) return true;
    }
    return false;
  }

  function pickOne(pool, usedWeekIds, blockedAllergens, predicate, avoidLastGen) {
    var candidates = [];
    for (var i = 0; i < pool.length; i++) {
      var it = pool[i];
      if (usedWeekIds.has(it.id)) continue;
      if (hasAllergen(it, blockedAllergens)) continue;
      if (avoidLastGen && lastGeneratedIds.has(it.id)) continue;
      if (predicate && !predicate(it)) continue;
      candidates.push(it);
    }
    if (!candidates.length && avoidLastGen) {
      return pickOne(pool, usedWeekIds, blockedAllergens, predicate, false);
    }
    if (!candidates.length && predicate) {
      return pickOne(pool, usedWeekIds, blockedAllergens, null, false);
    }
    if (!candidates.length) {
      for (var k = 0; k < pool.length; k++) {
        if (!hasAllergen(pool[k], blockedAllergens)) candidates.push(pool[k]);
      }
    }
    if (!candidates.length) candidates = pool;
    var picked = candidates[Math.floor(Math.random() * candidates.length)];
    usedWeekIds.add(picked.id);
    return picked;
  }

  function scaleMealsToTarget(meals, targetKcal) {
    var t = Number(targetKcal) || 1650;
    var sum = 0;
    for (var i = 0; i < meals.length; i++) sum += (meals[i].kcal || 0);
    if (sum <= 0) return meals;
    var ratio = t / sum;
    var running = 0;
    for (var j = 0; j < meals.length; j++) {
      if (j === meals.length - 1) {
        meals[j].kcal = Math.max(80, Math.round((t - running) / 5) * 5);
      } else {
        meals[j].kcal = Math.max(80, Math.round((meals[j].kcal * ratio) / 5) * 5);
        running += meals[j].kcal;
      }
    }
    return meals;
  }

  function generateWeek(opts) {
    opts = opts || {};
    var targetKcal = Number(opts.targetKcal) || 1650;
    var allergens = Array.isArray(opts.allergens) ? opts.allergens : [];
    var includeNight = Boolean(opts.includeNight);
    var usedWeekIds = new Set();
    var newWeekIds = new Set();
    var week = [];
    var prevDinnerGroup = '';
    var prevLunchGroup = '';

    var bfPool = shuffle(BREAKFASTS);
    var mainPool = shuffle(MAINS);
    var sidePool = shuffle(SIDES);
    var snackPool = shuffle(SNACKS);
    var dwPool = shuffle(DETOX_WATERS);
    var hdPool = shuffle(HEALTHY_DESSERTS);

    for (var d = 0; d < 7; d++) {
      var bf = pickOne(bfPool, usedWeekIds, allergens, null, true);
      var sn1 = pickOne(snackPool, usedWeekIds, allergens, null, true);

      // Lunch main: rotate protein group from previous day's lunch & dinner
      var lunchMain = pickOne(mainPool, usedWeekIds, allergens, function (m) {
        return m.g !== prevLunchGroup && m.g !== prevDinnerGroup;
      }, true);
      var lunchSide = pickOne(sidePool, usedWeekIds, allergens, null, true);

      var sn2 = pickOne(snackPool, usedWeekIds, allergens, function (s) {
        return s.id !== sn1.id;
      }, true);

      // Dinner main: strictly different protein group from lunch & previous day's dinner
      var dinnerMain = pickOne(mainPool, usedWeekIds, allergens, function (m) {
        return m.g !== lunchMain.g && m.g !== prevDinnerGroup;
      }, true);
      var dinnerSide = pickOne(sidePool, usedWeekIds, allergens, function (s) {
        return s.id !== lunchSide.id && s.t !== lunchSide.t;
      }, true);

      var sn3 = includeNight ? pickOne(snackPool, usedWeekIds, allergens, function (s) {
        return s.id !== sn1.id && s.id !== sn2.id;
      }, true) : null;

      var dw = pickOne(dwPool, usedWeekIds, allergens, null, false);
      var hd = pickOne(hdPool, usedWeekIds, allergens, null, false);

      [bf, sn1, lunchMain, lunchSide, sn2, dinnerMain, dinnerSide, sn3].forEach(function (x) {
        if (x && x.id) newWeekIds.add(x.id);
      });

      prevLunchGroup = lunchMain.g;
      prevDinnerGroup = dinnerMain.g;

      var dayMeals = [
        {
          id: bf.id,
          slot: 'KAHVALTI | 08:30',
          slotKey: 'breakfast',
          type: 'KAHVALTI (08:30)',
          typeClass: 'breakfast',
          title: bf.title,
          desc: bf.desc,
          kcal: bf.kcal
        },
        {
          id: sn1.id,
          slot: 'ARA ÖĞÜN | 11:00',
          slotKey: 'snack',
          type: '1. ARA / KUŞLUK (11:00)',
          typeClass: 'snack',
          title: sn1.title,
          desc: sn1.desc,
          kcal: sn1.kcal
        },
        {
          id: lunchMain.id + '+' + lunchSide.id,
          slot: 'ÖĞLE | 13:30',
          slotKey: 'lunch',
          type: 'ÖĞLE YEMEĞİ (13:30)',
          typeClass: 'lunch',
          title: lunchMain.title + ' & ' + lunchSide.title,
          desc: lunchMain.desc + ' Yanında ' + lunchSide.title.toLowerCase() + '.',
          kcal: lunchMain.kcal + lunchSide.kcal,
          group: lunchMain.g
        },
        {
          id: sn2.id,
          slot: 'İKİNDİ | 16:30',
          slotKey: 'snack',
          type: '2. ARA / İKİNDİ (16:30)',
          typeClass: 'snack',
          title: sn2.title,
          desc: sn2.desc,
          kcal: sn2.kcal
        },
        {
          id: dinnerMain.id + '+' + dinnerSide.id,
          slot: 'AKŞAM | 19:30',
          slotKey: 'dinner',
          type: 'AKŞAM YEMEĞİ (19:30)',
          typeClass: 'dinner',
          title: dinnerMain.title + ' & ' + dinnerSide.title,
          desc: dinnerMain.desc + ' Yanında ' + dinnerSide.title.toLowerCase() + '.',
          kcal: dinnerMain.kcal + dinnerSide.kcal,
          group: dinnerMain.g
        }
      ];

      if (includeNight && sn3) {
        dayMeals.push({
          id: sn3.id,
          slot: 'GECE | 21:30',
          slotKey: 'snack',
          type: '3. ARA / GECE (21:30)',
          typeClass: 'night',
          title: sn3.title,
          desc: sn3.desc,
          kcal: sn3.kcal
        });
      }

      scaleMealsToTarget(dayMeals, targetKcal);

      week.push({
        dayIndex: d,
        dayNum: d + 1,
        dayName: DAYS[d],
        detoxWater: dw,
        healthyDessert: hd,
        meals: dayMeals
      });
    }

    lastGeneratedIds = newWeekIds;
    return week;
  }

  function swapSingleSlot(slotKey, excludeTitles, allergens, targetKcal) {
    var ex = new Set((excludeTitles || []).map(function (t) { return String(t || '').toLowerCase(); }));
    var used = new Set();
    if (slotKey === 'breakfast') {
      var bf = pickOne(shuffle(BREAKFASTS), used, allergens, function (x) { return !ex.has(x.title.toLowerCase()); }, false);
      return { id: bf.id, title: bf.title, desc: bf.desc, kcal: targetKcal || bf.kcal };
    }
    if (slotKey === 'snack' || slotKey === 'snack1' || slotKey === 'snack2' || slotKey === 'night') {
      var sn = pickOne(shuffle(SNACKS), used, allergens, function (x) { return !ex.has(x.title.toLowerCase()); }, false);
      return { id: sn.id, title: sn.title, desc: sn.desc, kcal: targetKcal || sn.kcal };
    }
    var m = pickOne(shuffle(MAINS), used, allergens, function (x) { return !ex.has(x.title.toLowerCase()); }, false);
    var s = pickOne(shuffle(SIDES), used, allergens, null, false);
    return {
      id: m.id + '+' + s.id,
      title: m.title + ' & ' + s.title,
      desc: m.desc + ' Yanında ' + s.title.toLowerCase() + '.',
      kcal: targetKcal || (m.kcal + s.kcal)
    };
  }

  window.DKTurkishMealEngine = {
    DAYS: DAYS,
    counts: {
      breakfasts: BREAKFASTS.length,
      mains: MAINS.length,
      sides: SIDES.length,
      snacks: SNACKS.length,
      total: BREAKFASTS.length + MAINS.length + SIDES.length + SNACKS.length
    },
    generateWeek: generateWeek,
    swapSingleSlot: swapSingleSlot
  };
})();
