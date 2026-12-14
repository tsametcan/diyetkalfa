/* ========================================================================== */
/* DIYETKALFA - 15 KLİNİK ÇÖZÜM MOTORU, SONSUZ MENÜ ÜRETİCİ & AI SİMÜLATÖRÜ  */
/* ========================================================================== */

function toggleSolutionsMenu(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  var panel = document.getElementById('solutions-dropdown-panel');
  var btn = document.getElementById('btn-toggle-solutions');
  var chevron = document.getElementById('solutions-chevron');
  if (!panel) return;

  var isOpen = panel.classList.contains('dk-mega-open');
  if (isOpen) {
    panel.classList.remove('dk-mega-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.style.transform = 'rotate(0deg)';
  } else {
    panel.style.display = 'block';
    panel.offsetHeight; // force reflow for silky open transition
    panel.classList.add('dk-mega-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (chevron) chevron.style.transform = 'rotate(180deg)';
  }
}

document.addEventListener('click', function(e) {
  var container = document.querySelector('.dropdown-solutions-container');
  var panel = document.getElementById('solutions-dropdown-panel');
  var btn = document.getElementById('btn-toggle-solutions');
  var chevron = document.getElementById('solutions-chevron');
  if (panel && container && !container.contains(e.target)) {
    panel.classList.remove('dk-mega-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.style.transform = 'rotate(0deg)';
  }
});

// Silky once-only Scroll Reveal for Showcase Feature & Pricing Cards
document.addEventListener('DOMContentLoaded', function() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var targets = document.querySelectorAll('.dk-showcase-section, .feature-card, .bento-card, .pricing-card, .dk-reveal-card');
  if (!targets.length) return;
  var io = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('dk-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  targets.forEach(function(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      el.classList.add('dk-scroll-reveal');
      io.observe(el);
    }
  });
});

// ============================================================================
// SONSUZ VE TEKRARSIZ KLİNİK MENÜ HAVUZU (15+ YEMEK / ÖĞÜN KOMBİNASYONU)
// ============================================================================
var SOL_INFINITE_MEAL_POOLS = {
  breakfast: [
    "2 adet haşlanmış organik yumurta, 60g az tuzlu lor peyniri, bol roka-maydanoz (limonlu), 5 adet zeytin, 1 dilim ekşi mayalı siyez ekmeği",
    "Ispanaklı ve mantarlı 2 yumurtalı tava omlet (1 tatlı kaşığı sızma zeytinyağı ile), 40g keçi peyniri, 2 tam ceviz, 1 dilim karabuğday ekmeği",
    "4 yemek kaşığı yulaf ezmesi, 1 kase laktozsuz probiyotik yoğurt, 1 tatlı kaşığı chia tohumu, yarım yeşil elma ve Seylan tarçını",
    "Yarım olgun avokado ezmesi (limon & çörek otlu), 2 adet poşe yumurta, 50g Ezine peyniri, cherry domates, salatalık, 1 dilim tam çavdar ekmeği",
    "3 yemek kaşığı kinoa gevreği veya karabuğday patlağı, 200 ml badem sütü/kefir, 8 adet çiğ badem, 1 porsiyon yaban mersini",
    "Menemen (2 yumurta, bol kapya biber, domates, 1 tatlı kaşığı zeytinyağı), 45g tulum/lor peyniri, dereotu, 1 dilim tam buğday ekmeği",
    "2 adet yumurta ile dereotlu & lor peynirli krep (yulaf unundan), 6 adet yeşil zeytin, salatalık-biber söğüş, 1 fincan şekersiz yeşil çay",
    "Sebzeli fırın mücver (kabak, havuç, dereotu, 1 yumurta, lor peyniri), 2 tam ceviz içi, 1 su bardağı sade probiyotik kefir",
    "1 dilim kızarmış siyez ekmeği üzerine 2 yemek kaşığı şekersiz fıstık ezmesi veya tahin, yanında 2 haşlanmış yumurta ve bol yeşillik",
    "50g hindi füme + 2 yumurtalı sahanda yumurta, 40g süzme beyaz peynir, yarım avokado dilimleri, roka ve tere yaprakları",
    "Chia puding (200 ml Hindistan cevizi/laktozsuz süt, 2 yemek kaşığı chia, 5 adet çilek, 6 adet çiğ fındık) + 1 adet haşlanmış yumurta",
    "Çörek otlu lor salatası (80g lor, zeytinyağı, ceviz, kırmızı kapya biber, maydanoz), 1 adet rafadan yumurta, 1 dilim glütensiz karabuğday ekmeği",
    "2 yumurtalı kabaklı & taze soğanlı frittata, 5 adet siyah zeytin, 1 kase ev yoğurdu (üzerine keten tohumu ilaveli)",
    "3 yemek kaşığı haşlanmış karabuğdaylı & peynirli sıcak kahvaltı kasesi, 1 adet haşlanmış yumurta, 2 tam ceviz, bol taze nane-roka",
    "2 adet yumurta beyazı + 1 tam yumurtadan semizotlu omlet, 50g dil peyniri, 6 adet çiğ badem, 1 dilim ekşi mayalı tam tahıl ekmeği"
  ],
  snack1: [
    "1 fincan taze demlenmiş yeşil çay + 10 adet çiğ badem (E vitamini & antioksidan desteği)",
    "1 su bardağı sade probiyotik kefir + 1 çay kaşığı toz Seylan tarçını",
    "1 adet küçük boy yeşil elma (Granny Smith) + 2 tam ceviz içi (Glisemik dengeleme)",
    "1 fincan sade filtre kahve + 2 kare (%85 kakao) şekersiz bitter çikolata + 6 adet çiğ fındık",
    "1 kase doğranmış salatalık & kereviz sapı söğüş + 1 yemek kaşığı humus",
    "1 fincan tıbbi nane veya beyaz çay + 1 yemek kaşığı çiğ kabak çekirdeği içi (Çinko & Magnezyum)",
    "Yarım su bardağı yaban mersini veya böğürtlen + 8 adet çiğ kaju/badem",
    "1 adet kivi + 3 yemek kaşığı laktozsuz probiyotik yoğurt (C vitamini & kolajen sentezi)",
    "1 su bardağı tarçınlı & karanfilli ılık bitki çayı + 2 adet kuru kayısı + 2 tam ceviz",
    "1 ince dilim ananas + 1 tatlı kaşığı chia tohumlu 100g süzme yoğurt",
    "1 fincan matcha çayı + 1 adet ev yapımı şekersiz yulaflı hurmalı enerji topu",
    "1 avuç (25g) tuzsuz sarı leblebi + 6 adet çiğ badem + 1 fincan rezene çayı",
    "1 küçük boy armut + 1 dilim (30g) az tuzlu beyaz peynir (Lif + Protein eşleşmesi)",
    "1 şişe düşük sodyumlu doğal maden suyu (yarım limon sıkılmış) + 3 tam ceviz içi",
    "3 yemek kaşığı lor peynirli & dereotlu salatalık sandviçleri + 1 fincan zeytin yaprağı çayı"
  ],
  lunch: [
    "150g fırında levrek fileto, zeytinyağlı ızgara brokoli & 4 yemek kaşığı kinoa salatası",
    "160g ızgara tavuk göğsü (kekikli & zerdeçallı), 4 yemek kaşığı karabuğday (greçka) pilavı, bol mevsim salatası",
    "8 yemek kaşığı kıymalı yeşil mercimek yemeği, 1 kase sarımsaklı-naneli ev yoğurdu, roka salatası",
    "150g ızgara dana bonfile veya yağsız köfte, közlenmiş kapya biber & patlıcan söğüş, 1 kase semizotu cacığı",
    "160g fırında somon dilimi (kuşkonmaz ve dereotu yatağında), 1 büyük kase avokadolu Akdeniz salatası",
    "150g sote hindi kuşbaşı (mantar, renkli biber ve kabak ile), 4 yemek kaşığı siyez bulgur pilavı, ayran",
    "8 yemek kaşığı zeytinyağlı nohut yemeği, 3 yemek kaşığı haşlanmış esmer pirinç, turpsuz limonlu çoban salata",
    "Ton balıklı (120g suda) veya ızgara hellimli büyük kinoa & maş fasulyesi salatası (zeytinyağı-limon soslu)",
    "5 adet fırınlanmış kabaklı hindi köftesi, 1 kepçe zerdeçallı mercimek çorbası, mevsim yeşillikleri",
    "160g ızgara çipura, zeytinyağlı şevketibostan veya deniz börülcesi, 1 dilim tam çavdar ekmeği",
    "8 yemek kaşığı etli taze fasulye veya bamya yemeği, 1 kase probiyotik kefir, cevizli gavurdağı salatası",
    "150g ızgara kuzu küşleme veya yağsız biftek, fırınlanmış tatlı patates (100g), bol limonlu maydanoz salatası",
    "Falafel kasesi (5 adet fırınlanmış nohut köftesi, tahinli yoğurt sos, 3 kaşık karabuğday, mor lahana salatası)",
    "150g tavuk şiş, 1 kase naneli ayran aşı çorbası (buğday ve nohutlu), zeytinyağlı ızgara sebzeler",
    "8 yemek kaşığı kıymalı ıspanak veya pazı yemeği (üzerine 1 yumurta kırılmış), 1 kase sarımsaklı ev yoğurdu"
  ],
  snack2: [
    "1 kase laktozsuz probiyotik yoğurt + 1 tatlı kaşığı chia tohumu + toz tarçın",
    "1 adet orta boy yeşil elma + 1 tatlı kaşığı şekersiz yer fıstığı ezmesi",
    "1 su bardağı kefir + 5 adet çilek + 1 tatlı kaşığı öğütülmüş keten tohumu",
    "2 adet karabuğday patlağı üzerine 40g labne/lor peyniri ve çörek otu + 1 fincan yeşil çay",
    "1 porsiyon (12 adet) kiraz veya vişne + 8 adet çiğ badem + 1 fincan beyaz çay",
    "1 küçük kase (150g) yaban mersinli & cevizli süzme yoğurt kasesi",
    "1 adet haşlanmış yumurta beyazı + 40g dil peyniri + cherry domates & fesleğen",
    "1 su bardağı tarçınlı badem sütü (veya laktozsuz süt) + 6 adet çiğ fındık",
    "Yarım avokado (limon ve pul biberli) + 1 dilim etimek veya siyez galetası",
    "1 orta boy şeftali veya nektarin + 3 tam ceviz içi",
    "1 kase naneli-salatalıklı soğuk cacık + 1 yemek kaşığı çiğ ay çekirdeği içi",
    "1 fincan rooibos (kırmızı) çay + 1 adet kuru incir + 2 tam ceviz",
    "100g lor peyniri + yarım rendelenmiş yeşil elma + tarçın + 5 adet çiğ badem",
    "1 su bardağı yeşil detoks smoothie (ıspanak, salatalık, yarım yeşil elma, limon, zencefil, su)",
    "6 yemek kaşığı haşlanmış edamame veya nohut (kimyonlu & kırmızı biberli fırınlanmış)"
  ],
  dinner: [
    "Fırında Somon & Kuşkonmazlı Roka Salatası (Hafif akşam sindirimi, yüksek Omega-3)",
    "8 yemek kaşığı zeytinyağlı kabak kalye (dereotlu), 1 kase sarımsaklı-cevizli probiyotik yoğurt",
    "140g ızgara hindi bonfile, buharda pişmiş brokoli & karnabahar (zeytinyağı-limon-sarımsak soslu)",
    "1 büyük kase zerdeçallı & kemik sulu sebze çorbası + 120g ızgara tavuk dilimli Akdeniz salatası",
    "8 yemek kaşığı zeytinyağlı enginar veya kereviz yemeği, 1 kase naneli cacık, mevsim yeşillikleri",
    "150g fırında sarımsaklı & biberiyeli alabalık veya levrek, közlenmiş kırmızı biberli semizotu salatası",
    "8 yemek kaşığı zeytinyağlı pırasa veya taze fasulye, 1 kase kefir, 2 tam cevizli roka salatası",
    "Fırında lor peynirli & ıspanaklı mantar dolması (6 adet), 1 kase mercimek çorbası, yeşil salata",
    "140g ızgara köfte (4 adet), zeytinyağlı fırın brüksel lahanası ve havuç, 1 kase ev yoğurdu",
    "8 yemek kaşığı zeytinyağlı barbunya veya börülce (az yağlı), bol dereotlu-limonlu marul salatası",
    "Sebze spagetti (kabak ve havuçtan jülyen sote, üzerinde 100g yağsız kıyma sosu ve fesleğen)",
    "150g buğulama morina veya mezgit fileto, haşlanmış kuşkonmaz ve taze fasulye salatası",
    "8 yemek kaşığı zeytinyağlı bamya yemeği, 1 kase chia tohumlu yoğurt, çoban salata",
    "130g ızgara tavuk şiş, közlenmiş patlıcanlı & kapya biberli yoğurtlama, roka-tere söğüş",
    "Kinoalı & avokadolu ılık sebze kasesi (ızgara kabak, mantar, brokoli, 60g keçi peyniri, zeytinyağı)"
  ],
  night: [
    "1 bardak ılık rezene & papatya çayı (Melatonin, sindirim konforu ve uyku protokolü)",
    "1 fincan taze demlenmiş melisa & lavanta çayı (Gece kortizol düşürücü & parasempatik aktivasyon)",
    "1 litre alkali suya yarım demet maydanoz + yarım limon + 1 çubuk tarçın (Ertesi gün için gece detoks demlemesi)",
    "1 fincan taze zencefilli & limonlu ılık su (Sabah açlık kan şekeri regülasyonu için)",
    "1 fincan tıbbi nane (spearmint) & ıhlamur çayı (Hormonal denge ve derin uyku desteği)",
    "1 bardak ılık su + 1 tatlı kaşığı organik elma sirkesi (Yemekten 2 saat sonra glisemik denge kürü)",
    "1 fincan kiraz sapı & mısır püskülü & beyaz çay karışımı (Gece lenfatik ödem atım desteği)",
    "1 fincan zeytin yaprağı & tarçın çayı (Gece insülin duyarlılığı ve antioksidan onarım)"
  ]
};

window._solDietGenCounter = 1;
window._solLastMealPicks = [0, 0, 0, 0, 0, 0];
window._solDeckQueues = {};

// Her öğün havuzunun gerçekçi baz kalori tablosu (Türkomp standartları)
var SOL_MEAL_BASE_CALORIES = {
  breakfast: [380, 420, 340, 410, 330, 390, 360, 370, 430, 400, 320, 370, 380, 390, 350],
  snack1:    [140, 160, 150, 170,  95, 130, 140, 155, 165, 150, 135, 120, 145, 110, 125],
  lunch:     [510, 490, 520, 540, 560, 480, 470, 460, 495, 515, 485, 550, 505, 510, 490],
  snack2:    [150, 165, 170, 140, 130, 160, 140, 155, 135, 145, 125, 115, 150, 120, 135],
  dinner:    [440, 410, 430, 420, 395, 465, 400, 425, 470, 435, 450, 440, 395, 455, 420],
  night:     [0, 0, 0, 0, 0, 0, 0, 0]
};

var SOL_PROTO_TARGETS = {
  'insulin': 1680,
  'kilo': 1420,
  'sporcu': 2340,
  'pcos': 1560,
  'if': 1520,
  'hashimoto': 1620,
  'keto': 1850,
  'akdeniz': 1750
};

window._solCurrentMeals = [
  SOL_INFINITE_MEAL_POOLS.breakfast[0],
  SOL_INFINITE_MEAL_POOLS.snack1[0],
  SOL_INFINITE_MEAL_POOLS.lunch[0],
  SOL_INFINITE_MEAL_POOLS.snack2[0],
  SOL_INFINITE_MEAL_POOLS.dinner[0],
  SOL_INFINITE_MEAL_POOLS.night[0]
];

window._solCurrentMealKcals = [380, 140, 510, 150, 440, 0];

function getNextNonRepeatingPoolIndex(slotKey, poolLen, lastIdx) {
  if (poolLen <= 1) return 0;
  if (!window._solDeckQueues[slotKey] || window._solDeckQueues[slotKey].length === 0) {
    var indices = [];
    for (var i = 0; i < poolLen; i++) {
      indices.push(i);
    }
    // Fisher-Yates Shuffle
    for (var j = indices.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var tmp = indices[j];
      indices[j] = indices[r];
      indices[r] = tmp;
    }
    // Eğer yeni destenin ilk elemanı bir önceki seçilenle aynıysa sona al
    if (indices[0] === lastIdx && indices.length > 1) {
      var first = indices.shift();
      indices.push(first);
    }
    window._solDeckQueues[slotKey] = indices;
  }
  var nextIdx = window._solDeckQueues[slotKey].shift();
  if (nextIdx === lastIdx && window._solDeckQueues[slotKey].length > 0) {
    var altIdx = window._solDeckQueues[slotKey].shift();
    window._solDeckQueues[slotKey].push(nextIdx);
    return altIdx;
  }
  return nextIdx;
}

function getProtocolLabelAndMacros(protoKey, totalCal) {
  var cal = parseInt(totalCal) || 1680;
  var map = {
    'insulin': { name: 'İnsülin Direnci & Düşük GI Planı', pPct: 0.25, cPct: 0.40, fPct: 0.35, fiber: '34g' },
    'kilo': { name: 'Yağ Yakımı & Metabolik Defisit Menüsü', pPct: 0.30, cPct: 0.40, fPct: 0.30, fiber: '32g' },
    'sporcu': { name: 'Sporcu Hipertrofi & Yüksek Protein Menüsü', pPct: 0.35, cPct: 0.45, fPct: 0.20, fiber: '30g' },
    'pcos': { name: 'PCOS Anti-İnflamatuar Hormon Protokolü', pPct: 0.26, cPct: 0.38, fPct: 0.36, fiber: '35g' },
    'if': { name: 'Aralıklı Oruç (IF 16:8) Otofajik Beslenme', pPct: 0.28, cPct: 0.37, fPct: 0.35, fiber: '29g' },
    'hashimoto': { name: 'Hashimoto Tiroid Selenyum/Çinko Menüsü', pPct: 0.26, cPct: 0.42, fPct: 0.32, fiber: '31g' },
    'keto': { name: 'Klinik Ketojenik & Lipödem Menüsü', pPct: 0.23, cPct: 0.07, fPct: 0.70, fiber: '26g' },
    'akdeniz': { name: 'Akdeniz Longevity & Kardiyovasküler Menü', pPct: 0.22, cPct: 0.45, fPct: 0.33, fiber: '36g' }
  };
  var cfg = map[protoKey] || map['insulin'];
  return {
    title: cfg.name,
    cal: cal,
    prot: Math.round((cal * cfg.pPct) / 4),
    carb: Math.round((cal * cfg.cPct) / 4),
    fat: Math.round((cal * cfg.fPct) / 9),
    fiber: cfg.fiber
  };
}

function renderSolDietPreviewBox() {
  var box = document.getElementById('sol-diet-preview-box');
  if (!box) return;

  var protoEl = document.getElementById('sol-diet-proto');
  var protoKey = protoEl ? protoEl.value : 'insulin';

  // 5 öğünün toplamını dinamik olarak topla
  var sumCal = 0;
  for (var i = 0; i < 5; i++) {
    sumCal += (window._solCurrentMealKcals[i] || 0);
  }

  // Kalori inputunu gerçek dinamik toplam ile güncelle
  var calEl = document.getElementById('sol-diet-cal');
  if (calEl && document.activeElement !== calEl) {
    calEl.value = sumCal;
  }

  var meta = getProtocolLabelAndMacros(protoKey, sumCal);
  var slots = [
    { label: 'Kahvaltı (08:30)', kcal: window._solCurrentMealKcals[0], text: window._solCurrentMeals[0] },
    { label: '1. Ara Öğün (11:00)', kcal: window._solCurrentMealKcals[1], text: window._solCurrentMeals[1] },
    { label: 'Öğle Yemeği (13:30)', kcal: window._solCurrentMealKcals[2], text: window._solCurrentMeals[2] },
    { label: 'İkindi Ara Öğün (16:30)', kcal: window._solCurrentMealKcals[3], text: window._solCurrentMeals[3] },
    { label: 'Akşam Yemeği (19:30)', kcal: window._solCurrentMealKcals[4], text: window._solCurrentMeals[4] },
    { label: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>Gece & Detoks Kürü (21:30)', kcal: 0, text: window._solCurrentMeals[5] }
  ];

  var listHtml = slots.map(function(s, idx) {
    var calBadge = s.kcal > 0
      ? '<span style="color:#059669; background:#ecfdf5; border:1px solid #a7f3d0; font-weight:800; font-size:11.5px; padding:2px 8px; border-radius:6px; min-width:68px; text-align:center;">' + s.kcal + ' kcal</span>'
      : '<span style="color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; font-weight:800; font-size:11px; padding:2px 8px; border-radius:6px;">0 kcal • Detoks</span>';
    return '<li style="padding: 9px 0; border-bottom: 1px dashed #cbd5e1; display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;">' +
      '<div style="flex: 1;"><strong style="color:#0f172a;">' + s.label + ':</strong> <span style="color:#334155;">' + s.text + '</span></div>' +
      '<div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">' +
        calBadge +
        '<button type="button" onclick="swapSingleSolMeal(' + idx + ')" title="Sadece bu öğünü değiştir ve kaloriyi güncelle" style="background:#ecfdf5; color:#059669; border:1px solid #059669; border-radius:6px; padding:3px 8px; font-size:11px; font-weight:800; cursor:pointer; transition:all 0.15s;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>Değiştir</button>' +
      '</div>' +
    '</li>';
  }).join('');

  box.innerHTML =
    '<div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1.5px solid #e2e8f0;">' +
      '<div>' +
        '<span style="background: #0f172a; color: #34d399; font-size: 10.5px; font-weight: 900; padding: 2px 8px; border-radius: 999px; margin-right: 6px;">PLAN VARYASYONU #' + window._solDietGenCounter + '</span>' +
        '<strong style="color: #0f172a; font-size: 14px;">' + meta.title + '</strong>' +
      '</div>' +
      '<span id="sol-diet-summary-badge" style="background: linear-gradient(135deg, #ecfdf5 0%, #ecfdf5 100%); color: #065f46; font-size: 12px; font-weight: 900; padding: 4px 12px; border-radius: 8px; border: 1.5px solid #10b981; box-shadow: 0 2px 6px rgba(5, 150, 105, 0.16);">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:6px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' + meta.cal + ' kcal • P: ' + meta.prot + 'g | K: ' + meta.carb + 'g | Y: ' + meta.fat + 'g | Lif: ' + meta.fiber +
      '</span>' +
    '</div>' +
    '<ul style="font-size: 12.5px; line-height: 1.55; list-style: none; padding: 0; margin: 0;">' +
      listHtml +
    '</ul>' +
    '<div style="margin-top: 12px; padding-top: 8px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 11px; color: #059669; font-weight: 700;">' +
      '<span>✓ DSÖ 2024 & TÜBER Tam Uyumlu • Serbest Şeker %0 • Sodyum <2g</span>' +
      '<span style="color: #10b981;">✓ Menü değiştikçe toplam kalori ve makrolar anlık yeniden hesaplanır</span>' +
    '</div>';
}

function runSolDietGen() {
  window._solDietGenCounter = (window._solDietGenCounter || 1) + 1;
  var protoEl = document.getElementById('sol-diet-proto');
  var protoKey = protoEl ? protoEl.value : 'insulin';
  var targetBase = SOL_PROTO_TARGETS[protoKey] || 1680;
  var ratio = targetBase / 1680.0;

  var keys = ['breakfast', 'snack1', 'lunch', 'snack2', 'dinner', 'night'];
  for (var i = 0; i < keys.length; i++) {
    var pool = SOL_INFINITE_MEAL_POOLS[keys[i]];
    var newIdx = getNextNonRepeatingPoolIndex(keys[i], pool.length, window._solLastMealPicks[i]);
    window._solLastMealPicks[i] = newIdx;
    window._solCurrentMeals[i] = pool[newIdx];

    if (keys[i] === 'night') {
      window._solCurrentMealKcals[i] = 0;
    } else {
      var baseKcal = SOL_MEAL_BASE_CALORIES[keys[i]][newIdx] || 250;
      // Protokol oranına ve yemek çeşitliliğine göre hassas dinamik kalori
      var adjustedKcal = Math.round(baseKcal * ratio);
      window._solCurrentMealKcals[i] = adjustedKcal;
    }
  }

  var box = document.getElementById('sol-diet-preview-box');
  if (box) {
    box.style.transition = 'all 0.18s ease';
    box.style.transform = 'scale(0.985)';
    box.style.background = '#ecfdf5';
    renderSolDietPreviewBox();
    setTimeout(function() {
      box.style.transform = 'scale(1)';
      box.style.background = '#ffffff';
    }, 180);
  }
}

function swapSingleSolMeal(slotIndex) {
  var keys = ['breakfast', 'snack1', 'lunch', 'snack2', 'dinner', 'night'];
  var key = keys[slotIndex];
  if (!key) return;

  var protoEl = document.getElementById('sol-diet-proto');
  var protoKey = protoEl ? protoEl.value : 'insulin';
  var targetBase = SOL_PROTO_TARGETS[protoKey] || 1680;
  var ratio = targetBase / 1680.0;

  var pool = SOL_INFINITE_MEAL_POOLS[key];
  var newIdx = getNextNonRepeatingPoolIndex(key, pool.length, window._solLastMealPicks[slotIndex]);
  window._solLastMealPicks[slotIndex] = newIdx;
  window._solCurrentMeals[slotIndex] = pool[newIdx];

  if (key === 'night') {
    window._solCurrentMealKcals[slotIndex] = 0;
  } else {
    var baseKcal = SOL_MEAL_BASE_CALORIES[key][newIdx] || 250;
    window._solCurrentMealKcals[slotIndex] = Math.round(baseKcal * ratio);
  }

  window._solDietGenCounter = (window._solDietGenCounter || 1) + 1;
  renderSolDietPreviewBox();
}

// ============================================================================
// KLİNİĞİMDE BAŞLAT (0 TL) -> KAYIT OLMA & ÖMÜR BOYU ÜRETSİZ YÖNLENDİRİCİSİ
// ============================================================================
var SOLUTION_TO_PANEL_TAB = {
  'diet_program': 'diet',
  'ai_assistant': 'diet',
  'clinic_mgmt': 'diet',
  'client_tracking': 'inbody',
  'excel_tracking': 'excel',
  'online_diet': 'diet',
  'appointments': 'appointments',
  'randevu': 'appointments',
  'sms': 'appointments',
  'enabiz': 'lab',
  'anamnez': 'lab',
  'website': 'biolink',
  'calorie': 'diet',
  'branches': 'crm',
  'experts': 'crm',
  'blog': 'reels',
  'recipes': 'foods',
  'adisyon': 'crm',
  'stok': 'crm',
  'muhasebe': 'crm',
  'mobil': 'diet'
};

function startClinicTrialOrRegister(planName, explicitTab) {
  try {
    closeSolutionModal();
  } catch(e) {}

  var selectedPlan = planName || 'Profesyonel Paket';
  var targetTab = explicitTab || window.__dkActiveSolutionTab || '';
  try {
    localStorage.setItem('diyetkalfa_selected_trial_plan', selectedPlan);
  } catch(e) {}

  if (window.DiyetKalfaDB && typeof window.DiyetKalfaDB.getPanelAccessState === 'function') {
    var st = window.DiyetKalfaDB.getPanelAccessState();
    if (st.allowed) {
      window.location.href = targetTab ? ('panel.html?tab=' + encodeURIComponent(targetTab)) : 'panel.html';
      return;
    }
    if (st.reason === 'expired') {
      window.location.href = 'fiyatlar.html?expired=1';
      return;
    }
  }

  // Eğer zaten kayit.html sayfasındaysak doğrudan kayıt formuna kaydır ve odakla
  if (window.location.pathname.toLowerCase().indexOf('kayit.html') >= 0) {
    var regForm = document.getElementById('reg-form');
    var regName = document.getElementById('reg-name');
    var planSelect = document.getElementById('reg-package');
    if (planSelect) {
      if (planSelect.tagName === 'SELECT' && planSelect.options) {
        for (var i = 0; i < planSelect.options.length; i++) {
          if (planSelect.options[i].value.indexOf(selectedPlan) >= 0) {
            planSelect.selectedIndex = i;
            break;
          }
        }
      } else {
        planSelect.value = selectedPlan;
      }
    }
    if (regForm) regForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (regName) setTimeout(function() { regName.focus(); }, 300);
    return;
  }

  // Diğer tüm sayfalardan kayit.html sayfasına yönlendir
  window.location.href = 'kayit.html?trial=1&plan=' + encodeURIComponent(selectedPlan) +
    (targetTab ? ('&redirect_tab=' + encodeURIComponent(targetTab)) : '');
}

var SOLUTIONS_DATA = {
  'diet_program': {
    icon: '',
    title: 'Diyet Programı Hazırlama',
    desc: 'Kişiye özel 7 günlük beslenme planları, DSÖ 2024 referansları ve sonsuz akıllı besin değişim modeli',
    render: function() {
      setTimeout(renderSolDietPreviewBox, 20);
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px; margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
            <h4 style="font-size: 15px; font-weight: 800; color: #059669; margin: 0;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:6px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>Hızlı Beslenme Planı Simülatörü (Sonsuz Menü Motoru)</h4>
            <span style="font-size: 11px; background: #ecfdf5; color: #059669; font-weight: 800; padding: 3px 10px; border-radius: 999px;">Tekrarsız Kombinasyon</span>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 12px;">
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Hedef Beslenme Planı</label>
              <select id="sol-diet-proto" onchange="runSolDietGen()" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
                <option value="insulin">İnsülin Direnci (HOMA-IR > 2.5)</option>
                <option value="kilo">Kilo Verme & Yağ Yakımı</option>
                <option value="sporcu">Sporcu Hipertrofi (Yüksek Protein)</option>
                <option value="pcos">PCOS Hormonal Denge</option>
                <option value="if">Aralıklı Oruç (IF 16:8)</option>
                <option value="hashimoto">Hashimoto & Tiroid Protokolü</option>
                <option value="keto">Ketojenik & Lipödem Protokolü</option>
                <option value="akdeniz">Akdeniz Longevity Protokolü</option>
              </select>
            </div>
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Günlük Kalori Hedefi (kcal)</label>
              <input type="number" id="sol-diet-cal" value="1650" onchange="renderSolDietPreviewBox()" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
            </div>
          </div>
          <button type="button" onclick="runSolDietGen()" style="background: #059669; color: #ffffff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 12px rgba(5, 150, 105, 0.22);">
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></span>
            <span>Kişiselleştirilmiş Menü Üret / Sonsuz Yenile</span>
          </button>
          
          <div id="sol-diet-preview-box" style="margin-top: 14px; background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 14px;">
          </div>
        </div>
      `;
    }
  },

  'ai_assistant': {
    icon: '',
    title: 'Yapay Zeka Asistanı',
    desc: 'Beslenme planlama, besin etkileşimleri ve bilimsel literatür temelli diyetisyen destek asistanı',
    render: function() {
      return `
        <div style="background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 16px;">
          <div style="margin-bottom: 12px; display: flex; flex-wrap: wrap; gap: 6px;">
            <span style="font-size: 11px; font-weight: 800; color: #475569; width: 100%; margin-bottom: 2px;">ÖRNEK BESLENME SORULARI (Tıklayın veya Aşağıya Manuel Sorunuzu Yazın):</span>
            <button type="button" onclick="askAiAssistant('HOMA-IR 3.2 olan 34 yaş kadın danışana ara öğün ne yazmalıyım?')" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: #0f172a; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/></svg><span>HOMA-IR 3.2 Ara Öğün</span></button>
            <button type="button" onclick="askAiAssistant('Hashimoto tiroiditi olan danışanda brokoli ve karnabahar tüketimi nasıl olmalı?')" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: #0f172a; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg><span>Hashimoto Guatrojenler</span></button>
            <button type="button" onclick="askAiAssistant('80 kg maraton sporcusu için yarış öncesi glikojen yükleme makroları')" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: #0f172a; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg><span>Maratoncu Makroları</span></button>
            <button type="button" onclick="askAiAssistant('PCOS için en iyi inositol dozu ve kullanımı nasıldır?')" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: #0f172a; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg><span>PCOS İnositol Dozu</span></button>
            <button type="button" onclick="askAiAssistant('Demir eksikliği ve ferritin düşüklüğünde beslenme nasıl olmalı?')" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; color: #0f172a; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/></svg><span>Ferritin & Demir</span></button>
          </div>

          <div id="ai-chat-history" style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px; min-height: 170px; max-height: 260px; overflow-y: auto; font-size: 13px; margin-bottom: 12px;">
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-left: 3px solid #059669; border-radius: 10px; padding: 12px 14px; color: #1e293b; line-height: 1.65; margin-bottom: 8px;">
              <strong style="color: #059669;">DiyetKalfa Asistanı:</strong> Merhaba Meslektaşım! Beslenme planlama, besin etkileşimleri, kalori/makro hesaplamaları ve özel danışan senaryolarıyla ilgili sorularınızı yazabilirsiniz.
            </div>
          </div>

          <div style="display: flex; gap: 8px;">
            <input type="text" id="ai-sim-input" placeholder="Beslenme planlama ile ilgili bir soru yazın (Örn: İnsülin direncinde ara öğün planlaması)..." style="flex: 1; padding: 10px 14px; border-radius: 10px; border: 1.5px solid #cbd5e1; font-size: 13px; outline: none; color: #0f172a;" onkeydown="if(event.key==='Enter') sendLegacyAiSimulationMessage();">
            <button type="button" onclick="sendLegacyAiSimulationMessage()" style="background: #059669; color: #ffffff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer;">Gönder</button>
          </div>
        </div>
      `;
    }
  },

  'clinic_mgmt': {
    icon: '🏢',
    title: 'Klinik Yönetimi & White-Label',
    desc: 'Kliniğinizin adını, logosunu ve unvanını tüm beslenme planı ve PDF çıktılarında markalayın',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <h4 style="font-size: 15px; font-weight: 800; color: #0f172a; margin-bottom: 12px;">Kurumsal Marka ve White-Label Kimliği</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;">
            <div>
              <label style="font-size: 11.5px; font-weight: 700; color: #475569;">Klinik / Merkez Adı</label>
              <input type="text" id="demo-clinic-name" value="DiyetKalfa Sağlıklı Yaşam Merkezi" style="width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 13px; font-weight: 700;">
            </div>
            <div>
              <label style="font-size: 11.5px; font-weight: 700; color: #475569;">Yetkili Diyetisyen & Unvan</label>
              <input type="text" id="demo-dietitian-name" value="Uzm. Diyetisyen" style="width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 13px; font-weight: 700;">
            </div>
          </div>
          <div style="background: #ffffff; border: 1.5px dashed #059669; border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 14px;">
            <span style="font-size: 24px;">🏷️</span>
            <div style="font-size: 13px; font-weight: 800; color: #059669; margin-top: 4px;">Kendi Logonuzla PDF Plan ve WhatsApp Başlığı</div>
            <p style="font-size: 11.5px; color: #475569; margin: 2px 0 0;">Yazdırdığınız tüm beslenme planlarının ve WhatsApp mesajlarının başında kendi logonuz ve unvanınız yer alır.</p>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <button type="button" onclick="saveSolClinicBrandPreview()" style="background: #059669; color: #fff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer;">✓ Klinik Markasını Kaydet</button>
            <span id="sol-clinic-brand-saved-msg" style="font-size: 12px; font-weight: 800; color: #2563eb; display: none;">Marka kimliğiniz kaydedildi!</span>
          </div>
        </div>
      `;
    }
  },

  'client_tracking': {
    icon: '👥',
    title: 'Diyetisyen Danışan Takip Programı',
    desc: 'Danışanlarınızın kilo grafiği, vücut ölçümleri, tahlil geçmişi ve uyum puanı',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: #059669; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 900;">DK</div>
              <div>
                <strong style="font-size: 14px; color: #0f172a;">Klinik Danışan Dosyası #104 (32 Yaş)</strong>
                <div style="font-size: 11.5px; color: #475569;">Hedef: Kilo Verme & İnsülin Direnci • 4. Hafta</div>
              </div>
            </div>
            <span style="background: #ecfdf5; color: #059669; font-size: 12px; font-weight: 800; padding: 4px 10px; border-radius: 8px;">Uyum: %94</span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; text-align: center;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px;">
              <div style="font-size: 10.5px; color: #475569; font-weight: 700;">BAŞLANGIÇ</div>
              <div style="font-size: 16px; font-weight: 900; color: #0f172a;">88.5 kg</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px;">
              <div style="font-size: 10.5px; color: #475569; font-weight: 700;">GÜNCEL</div>
              <div style="font-size: 16px; font-weight: 900; color: #059669;">81.2 kg</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px;">
              <div style="font-size: 10.5px; color: #475569; font-weight: 700;">VERİLEN KİLO</div>
              <div style="font-size: 16px; font-weight: 900; color: #4f46e5;">-7.3 kg</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px;">
              <div style="font-size: 10.5px; color: #475569; font-weight: 700;">HEDEF</div>
              <div style="font-size: 16px; font-weight: 900; color: #0f172a;">75.0 kg</div>
            </div>
          </div>

          <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 12px; font-size: 12px; color: #475569;">
            <strong>📝 Son Seans Klinik Notu (21 Kasım):</strong> Açlık insülini 18'den 11'e geriledi. Akşam hafif menüsüne sadık kalındı. İkinci ay için porsiyonlar 1.700 kcal bandına revize edildi.
          </div>
        </div>
      `;
    }
  },

  'online_diet': {
    icon: '💻',
    title: 'Online Diyetisyen Programı',
    desc: 'Dünyanın her yerindeki danışanlarınıza uzaktan seans ve otomatik WhatsApp takibi',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <h4 style="font-size: 14.5px; font-weight: 800; color: #0f172a; margin-bottom: 12px;">Uzaktan Danışan & Video Seans Konsolu</h4>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong style="font-size: 13px; color: #0f172a;">Tek Tıkla WhatsApp Diyet Gönderimi</strong>
                <div style="font-size: 11.5px; color: #475569;">Hazırladığınız 7 günlük liste danışanın telefonuna şık formatta iletilir.</div>
              </div>
              <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 6px;">Aktif</span>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong style="font-size: 13px; color: #0f172a;">🎥 Google Meet / Zoom Entegrasyonu</strong>
                <div style="font-size: 11.5px; color: #475569;">Randevu saatinde danışana otomatik görüntülü görüşme linki SMS gider.</div>
              </div>
              <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 6px;">Aktif</span>
            </div>
          </div>
        </div>
      `;
    }
  },

  'excel_tracking': {
    icon: '',
    title: 'Excel Danışan Takip & Akıllı Tablo',
    desc: 'Excel dosyalarınızı doğrudan yükleyin, satır içi düzenleyin ve tek tıkla SMS gönderin',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <strong style="font-size: 14px; color: #0f172a;">Excel Danışan Çizelgesi (Önizleme)</strong>
            <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px;">Excel/CSV Uyumlu</span>
          </div>
          <div style="overflow-x: auto; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; margin-bottom: 10px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 11.5px;">
              <tr style="background: #059669; color: #fff; font-weight: 800;">
                <th style="padding: 6px 10px;">Danışan</th>
                <th style="padding: 6px 10px;">Telefon</th>
                <th style="padding: 6px 10px;">Başlangıç</th>
                <th style="padding: 6px 10px;">Güncel</th>
                <th style="padding: 6px 10px;">Fark</th>
                <th style="padding: 6px 10px;">Protokol</th>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 6px 10px; font-weight: 800; color: #059669;">Danışan Dosyası #101</td>
                <td style="padding: 6px 10px;">0555 123 45 67</td>
                <td style="padding: 6px 10px;">78.5 kg</td>
                <td style="padding: 6px 10px; font-weight: 800;">72.8 kg</td>
                <td style="padding: 6px 10px;"><span style="color:#059669; font-weight:800;">-5.7 kg </span></td>
                <td style="padding: 6px 10px;">HOMA-IR / Düşük GI</td>
              </tr>
              <tr>
                <td style="padding: 6px 10px; font-weight: 800; color: #059669;">Danışan Dosyası #102</td>
                <td style="padding: 6px 10px;">0555 987 65 43</td>
                <td style="padding: 6px 10px;">96.0 kg</td>
                <td style="padding: 6px 10px; font-weight: 800;">91.2 kg</td>
                <td style="padding: 6px 10px;"><span style="color:#059669; font-weight:800;">-4.8 kg </span></td>
                <td style="padding: 6px 10px;">Akdeniz & Defisit</td>
              </tr>
            </table>
          </div>
          <p style="font-size: 12px; color: #475569; line-height: 1.5; margin: 0;">
            Excel alışkanlığınızı bozmadan danışanlarınızı takip edebilir; tek tıkla seans takvimine randevu ekleyip danışanınıza otomatik SMS gönderebilirsiniz.
          </p>
        </div>
      `;
    }
  },

  'appointments': {
    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    title: 'Akıllı Randevu Takvimi & Otomatik SMS',
    desc: 'Haftalık seans ajandası, rehber bağlama ve danışana anında onay/hatırlatma SMS bildirimi',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <strong style="font-size: 14px; color: #0f172a;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Akıllı Randevu & Seans Ajandası</strong>
            <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px;">SMS Onayı Aktif</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="background: #ffffff; border-left: 4px solid #059669; border-radius: 8px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1;">
              <div>
                <strong style="font-size: 13px; color: #0f172a;">10:00 - Danışan #112 (Online)</strong>
                <div style="font-size: 11.5px; color: #475569;">2. Kontrol Seansı • SMS Bildirimi İletildi (✓)</div>
              </div>
              <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px;">SMS İletildi</span>
            </div>
            <div style="background: #ffffff; border-left: 4px solid #4f46e5; border-radius: 8px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #cbd5e1; border-right: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1;">
              <div>
                <strong style="font-size: 13px; color: #0f172a;">14:30 - Caner Demir (Yüz Yüze)</strong>
                <div style="font-size: 11.5px; color: #475569;">İlk Görüşme & Anamnez • Rehberden Aktarıldı</div>
              </div>
              <span style="background: #eef2ff; color: #4f46e5; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px;">Onay Bekliyor</span>
            </div>
          </div>
          <div style="margin-top: 10px; font-size: 11.5px; color: #059669; font-weight: 700;">
            Yeni randevu oluşturulduğunda danışanınızın cep telefonuna otomatik SMS gider.
          </div>
        </div>
      `;
    }
  },

  'enabiz': {
    icon: '',
    title: 'Biyokimya & HOMA-IR Değerlendirme Modülü',
    desc: 'Kan tahlili parametreleriyle HOMA-IR ve metabolik risk değerlendirmesi',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
            <h4 style="font-size: 15px; font-weight: 800; color: #059669; margin: 0;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px;"><path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>Biyokimya Verisi Değerlendirme &amp; HOMA-IR Simülatörü</h4>
            <span style="font-size: 11px; background: #ecfdf5; color: #059669; font-weight: 800; padding: 3px 10px; border-radius: 999px; border: 1px solid #a7f3d0;">✓ Klinik Parametre Uyumlu</span>
          </div>
          <p style="font-size: 12px; color: #475569; margin-bottom: 12px;">Danışanın kan tahlili sonuçlarını saniyeler içinde değerlendirir, HOMA-IR ve beslenme referans aralıklarını diyetisyen onayına sunar.</p>

          <!-- Hazır Klinik Vaka Seçicileri -->
          <div style="margin-bottom: 12px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
            <span style="font-size: 11px; font-weight: 800; color: #475569;">HAZIR VAKA SEÇ:</span>
            <button type="button" onclick="setEnabizPreset(108, 16.5)" style="background: #ffffff; border: 1px solid #059669; color: #059669; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; cursor: pointer;">Vaka 1: İnsülin Direnci (108/16.5)</button>
            <button type="button" onclick="setEnabizPreset(126, 22.0)" style="background: #ffffff; border: 1px solid #ef4444; color: #b91c1c; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; cursor: pointer;">Vaka 2: Pre-Diyabet (126/22.0)</button>
            <button type="button" onclick="setEnabizPreset(86, 5.8)" style="background: #ffffff; border: 1px solid #10b981; color: #047857; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; cursor: pointer;">Vaka 3: Optimal (86/5.8)</button>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
            <div>
              <label style="font-size: 11.5px; font-weight: 800; color: #334155;">Açlık Kan Glikozu (mg/dL)</label>
              <input type="number" id="sol-enabiz-glikoz" value="108" oninput="calcSolEnabizHoma()" style="width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 13.5px; font-weight: 800; outline: none; margin-top: 4px;">
            </div>
            <div>
              <label style="font-size: 11.5px; font-weight: 800; color: #334155;">Açlık İnsülini (µIU/mL)</label>
              <input type="number" id="sol-enabiz-insulin" value="16.5" step="0.5" oninput="calcSolEnabizHoma()" style="width: 100%; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 13.5px; font-weight: 800; outline: none; margin-top: 4px;">
            </div>
          </div>

          <div style="display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap;">
            <button type="button" id="btn-run-enabiz-analysis" onclick="calcSolEnabizHoma(true)" style="background: #059669; color: #ffffff; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 12px rgba(5, 150, 105, 0.22);">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:6px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span> <span>HOMA-IR Hesapla &amp; Değerlendir</span>
            </button>
            <button type="button" onclick="loadSimulatedLabReport()" style="background: #ffffff; color: #059669; border: 1.5px solid #059669; padding: 10px 16px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer;">
              <span></span> <span>Örnek Biyokimya Verisi Yükle</span>
            </button>
          </div>

          <div id="sol-enabiz-result" style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 16px; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05); transition: all 0.25s ease;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #e2e8f0; flex-wrap: wrap; gap: 8px;">
              <div>
                <span style="font-size: 11px; font-weight: 800; color: #64748b; text-transform: uppercase;">ANALİZ BULGUSU</span>
                <div style="font-size: 13.5px; font-weight: 900; color: #0f172a;">Matematiksel HOMA-IR ve Metabolik Skor</div>
              </div>
              <span id="sol-enabiz-homa-val" style="background: #fee2e2; color: #991b1b; font-weight: 900; font-size: 14px; padding: 5px 14px; border-radius: 8px; border: 1.5px solid #f87171;">4.40 (Yüksek İnsülin Direnci)</span>
            </div>

            <!-- Parametreler Grid -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; text-align: center;">
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px;">
                <div style="font-size: 10.5px; color: #64748b; font-weight: 700;">TAHMİNİ HbA1c</div>
                <div id="sol-enabiz-hba1c" style="font-size: 14px; font-weight: 900; color: #0f172a;">%5.4</div>
              </div>
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px;">
                <div style="font-size: 10.5px; color: #64748b; font-weight: 700;">GLİKOZ/İNSÜLİN</div>
                <div id="sol-enabiz-ratio" style="font-size: 14px; font-weight: 900; color: #0f172a;">6.55</div>
              </div>
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px;">
                <div style="font-size: 10.5px; color: #64748b; font-weight: 700;">METABOLİK RİSK</div>
                <div id="sol-enabiz-risk" style="font-size: 14px; font-weight: 900; color: #dc2626;">Yüksek Risk</div>
              </div>
            </div>

            <div id="sol-enabiz-comment" style="font-size: 12px; color: #334155; line-height: 1.55; background: #ecfdf5; border-left: 4px solid #059669; padding: 10px 12px; border-radius: 6px;">
              <strong>Beslenme Değerlendirme Özeti:</strong> HOMA-IR > 2.5 eşiği aşılmıştır. Danışanda belirgin hiperinsülinemi mevcuttur. Düşük glisemik indeksli fonksiyonel beslenme, kromdan zengin besinler ve akşam öğününde hafif sebze programı önerilir.
            </div>
          </div>
        </div>
      `;
    }
  },

  'anamnez': {
    icon: '',
    title: 'Dijital Onam ve Anamnez Formu',
    desc: 'Danışanların cep telefonundan tek tıkla doldurabileceği KVKK uyumlu anamnez formu',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <h4 style="font-size: 14.5px; font-weight: 800; color: #0f172a; margin-bottom: 12px;">Danışan Dijital Anamnez Formu</h4>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 12.5px; color: #0f172a;">1. Sağlık ve Tıbbi Geçmiş</strong>
              <div style="font-size: 11.5px; color: #475569; margin-top: 2px;">Tansiyon, tiroid, diyabet, gıda alerjileri ve kullanılan ilaçlar</div>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 12.5px; color: #0f172a;">2. Beslenme Alışkanlıkları & Uyku</strong>
              <div style="font-size: 11.5px; color: #475569; margin-top: 2px;">Su tüketimi, öğün saatleri, tatlı krizleri ve gastrointestinal şikayetler</div>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 12.5px; color: #0f172a;">3. KVKK & Açık Rıza Dijital İmzası</strong>
              <div style="font-size: 11.5px; color: #475569; margin-top: 2px;">SMS doğrulamalı zaman damgalı yasal onam belgesi</div>
            </div>
          </div>
        </div>
      `;
    }
  },

  'website': {
    icon: '',
    title: 'Diyetisyen Web Sitesi & BioLink',
    desc: 'Kliniğinize özel alan adı ile profesyonel web sitesi ve Instagram Bio linki',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <h4 style="font-size: 14.5px; font-weight: 800; color: #0f172a; margin-bottom: 12px;">Kliniğinize Özel Canlı BioLink Vitrini</h4>
          <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px; max-width: 380px; margin: 0 auto 14px; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div style="width: 64px; height: 64px; border-radius: 50%; background: #059669; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 26px; margin: 0 auto 10px;"></div>
            <h3 style="font-size: 16px; font-weight: 900; color: #0f172a; margin: 0;">Uzm. Dyt. Klinik Uzmanı</h3>
            <p style="font-size: 12px; color: #475569; margin: 4px 0 14px;">Klinik & Fonksiyonel Beslenme Uzmanı</p>
            
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <a href="javascript:void(0)" onclick="startClinicTrialOrRegister('Profesyonel Paket')" style="background: #ecfdf5; border: 1px solid #059669; color: #059669; padding: 10px; border-radius: 10px; text-decoration: none; font-weight: 800; font-size: 12.5px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Online Randevu Al</a>
              <a href="javascript:void(0)" onclick="toggleAiChat(); return false;" style="background: #eef2ff; border: 1px solid #e6d3c9; color: #4f46e5; padding: 10px; border-radius: 10px; text-decoration: none; font-weight: 800; font-size: 12.5px;">WhatsApp ile Danış</a>
              <a href="javascript:void(0)" onclick="openSolutionModal('diet_program')" style="background: #f4f7fb; border: 1px solid #cbd5e1; color: #0f172a; padding: 10px; border-radius: 10px; text-decoration: none; font-weight: 800; font-size: 12.5px;">7 Günlük Klinik Diyet Listesi</a>
            </div>
          </div>
        </div>
      `;
    }
  },

  'calorie': {
    icon: '🔢',
    title: 'Kalori ve Makro Hesaplama Motoru',
    desc: 'Dünya Sağlık Örgütü ve Mifflin-St Jeor bilimsel BMR & TDEE hesaplayıcısı',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; margin-bottom: 12px;">
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Cinsiyet</label>
              <select id="sol-calc-gender" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
                <option value="k">Kadın</option>
                <option value="e">Erkek</option>
              </select>
            </div>
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Yaş</label>
              <input type="number" id="sol-calc-age" value="30" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
            </div>
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Boy (cm)</label>
              <input type="number" id="sol-calc-height" value="168" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
            </div>
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Kilo (kg)</label>
              <input type="number" id="sol-calc-weight" value="68" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
            </div>
            <div>
              <label style="font-size: 11px; font-weight: 700; color: #475569;">Fiziksel Aktivite</label>
              <select id="sol-calc-pal" style="width: 100%; padding: 8px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
                <option value="1.2">Masa Başı (Sedanter 1.2)</option>
                <option value="1.375">Hafif Egzersiz (1.375)</option>
                <option value="1.55" selected>Orta Düzey (1.55)</option>
                <option value="1.725">Ağır Sporcu (1.725)</option>
              </select>
            </div>
          </div>

          <button type="button" onclick="runSolCalorieCalc()" style="background: #059669; color: #ffffff; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 800; font-size: 13px; cursor: pointer;">Metrikleri Hesapla</button>

          <div id="sol-calc-result" style="margin-top: 14px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; text-align: center;">
              <div style="font-size: 11px; font-weight: 700; color: #475569;">BAZAL METABOLİZMA (BMR)</div>
              <div id="sol-bmr-val" style="font-size: 20px; font-weight: 900; color: #059669; margin-top: 2px;">1.438 kcal</div>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; text-align: center;">
              <div style="font-size: 11px; font-weight: 700; color: #475569;">GÜNLÜK İHTİYAÇ (TDEE)</div>
              <div id="sol-tdee-val" style="font-size: 20px; font-weight: 900; color: #0f172a; margin-top: 2px;">2.229 kcal</div>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; text-align: center;">
              <div style="font-size: 11px; font-weight: 700; color: #475569;">KİLO VERME HEDEFİ</div>
              <div id="sol-diet-cal-val" style="font-size: 20px; font-weight: 900; color: #4f46e5; margin-top: 2px;">1.729 kcal</div>
            </div>
          </div>
        </div>
      `;
    }
  },

  'branches': {
    icon: '',
    title: 'DiyetKalfa Klinik: Diğer Branşlar',
    desc: 'Fonksiyonel tıp, sporcu beslenmesi, bariatrik cerrahi ve pediatrik beslenme modülleri',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 13px; color: #059669;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>Fonksiyonel Tıp & Eliminasyon</strong>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">Geçirgen bağırsak, SIBO, histamin intoleransı ve otoimmün hastalık protokolleri.</p>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 13px; color: #059669;">Sporcu Beslenmesi & Hipertrofi</strong>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">Antrenman öncesi/sonrası beslenme, kreatin/protein zamanlaması ve hidrasyon.</p>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 13px; color: #059669;">Bariatrik Cerrahi Beslenmesi</strong>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">Tüp mide ve gastrik bypass sonrası berrak sıvı, püre ve katı geçiş evreleri.</p>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <strong style="font-size: 13px; color: #059669;">Pediatri & Çocuk Beslenmesi</strong>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">Persentil eğrileri, okul çağı çocuklarda büyüme-gelişme ve iştahsızlık takibi.</p>
            </div>
          </div>
        </div>
      `;
    }
  },

  'experts': {
    icon: '',
    title: 'Akıllı Klinik Karar & AI Protokolü',
    desc: 'DSÖ 2024 ve Türkomp destekli klinik karar motoru',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: flex; gap: 8px; margin-bottom: 12px;">
            <input type="text" placeholder="Şehir veya Uzman Adı ile Arayın..." style="flex: 1; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 13px; outline: none;">
            <select style="padding: 9px; border-radius: 8px; border: 1.5px solid #94a3b8; font-size: 12.5px; font-weight: 700;">
              <option>Tüm Şehirler</option>
              <option>İstanbul</option>
              <option>Ankara</option>
              <option>İzmir</option>
            </select>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong style="font-size: 13px; color: #0f172a;">Uzm. Dyt. Klinik Uzmanı</strong>
                <div style="font-size: 11.5px; color: #475569;">İstanbul • Fonksiyonel Tıp & İnsülin Direnci</div>
              </div>
              <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 6px;">Doğrulanmış Klinik</span>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong style="font-size: 13px; color: #0f172a;">Sporcu Performans Protokolü</strong>
                <div style="font-size: 11.5px; color: #475569;">Ankara • Sporcu Beslenmesi & Vücut Geliştirme</div>
              </div>
              <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 6px;">Doğrulanmış Klinik</span>
            </div>
          </div>
        </div>
      `;
    }
  },

  'blog': {
    icon: '📚',
    title: 'Bilimsel Klinik Blog',
    desc: 'Dünya Sağlık Örgütü ve ESPEN kanıta dayalı klinik beslenme yayınları',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <span style="font-size: 10.5px; font-weight: 800; color: #4f46e5; text-transform: uppercase;">KLİNİK MAKALE • 2024</span>
              <h4 style="font-size: 14px; font-weight: 800; color: #0f172a; margin: 3px 0 5px;">HOMA-IR > 2.5 Vakalarında Krononütrisyon ve Sirkadiyen Ritim Yönetimi</h4>
              <p style="font-size: 12px; color: #475569; line-height: 1.5; margin: 0;">Son ESPEN kılavuzlarına göre akşam yemeğinde yüksek yağ ve basit karbonhidrat kısıtlaması, insülin duyarlılığını %34 oranında artırmaktadır.</p>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <span style="font-size: 10.5px; font-weight: 800; color: #059669; text-transform: uppercase;">DSÖ RAPORU</span>
              <h4 style="font-size: 14px; font-weight: 800; color: #0f172a; margin: 3px 0 5px;">Serbest Şeker Tüketiminin Günlük Kalorinin %5'i ile Sınırlandırılması</h4>
              <p style="font-size: 12px; color: #475569; line-height: 1.5; margin: 0;">DSÖ'nün kronik inflamasyon ve karaciğer yağlanmasını önleme yönergeleri çerçevesinde rafine şeker oranı 0 olan klinik beslenme modelleri.</p>
            </div>
          </div>
        </div>
      `;
    }
  },

  'recipes': {
    icon: '',
    title: 'Türkomp Referanslı Sağlıklı Tarifler',
    desc: 'Makroları ve porsiyon değişimleri bilimsel olarak hesaplanmış 100+ klinik tarif',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <strong style="font-size: 13px; color: #0f172a;">Fırında Somon & Kuşkonmaz</strong>
                <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">420 kcal</span>
              </div>
              <p style="font-size: 11.5px; color: #475569; margin: 0 0 4px;">P: 38g • K: 12g • Y: 24g</p>
              <div style="font-size: 11px; color: #4f46e5; font-weight: 700;">Değişim: 4 Et + 1 Sebze + 2 Yağ</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <strong style="font-size: 13px; color: #0f172a;">Chia & Yaban Mersinli Gece Lapası</strong>
                <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">280 kcal</span>
              </div>
              <p style="font-size: 11.5px; color: #475569; margin: 0 0 4px;">P: 14g • K: 32g • Y: 8g</p>
              <div style="font-size: 11px; color: #4f46e5; font-weight: 700;">Değişim: 1 Süt + 1 Meyve + 1 Ekmek</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <strong style="font-size: 13px; color: #0f172a;">Kinoa & Avokadolu Yeşil Detoks</strong>
                <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">340 kcal</span>
              </div>
              <p style="font-size: 11.5px; color: #475569; margin: 0 0 4px;">P: 11g • K: 36g • Y: 16g</p>
              <div style="font-size: 11px; color: #4f46e5; font-weight: 700;">Değişim: 2 Ekmek + 2 Yağ + 1 Sebze</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <strong style="font-size: 13px; color: #0f172a;">Mercimek & Zerdeçallı Çorba</strong>
                <span style="background: #ecfdf5; color: #059669; font-size: 11px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">210 kcal</span>
              </div>
              <p style="font-size: 11.5px; color: #475569; margin: 0 0 4px;">P: 13g • K: 30g • Y: 3g</p>
              <div style="font-size: 11px; color: #4f46e5; font-weight: 700;">Değişim: 1 Et + 1.5 Ekmek + İltihap Karşıtı</div>
            </div>
          </div>
        </div>
      `;
    }
  },

  'sms': {
    icon: '',
    title: 'Otomatik SMS & Seans Hatırlatma Yönetimi',
    desc: 'Randevu tarihinden 24 saat önce danışanlara başlık onaylı otomatik hatırlatma SMS gönderimi',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 14px;">
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px;">
              <div style="font-size: 11px; font-weight: 800; color: #059669; text-transform: uppercase;">OTOMATİK TETİKLEYİCİ</div>
              <div style="font-size: 15px; font-weight: 900; color: #0f172a; margin-top: 4px;">Randevudan 24 Saat Önce</div>
              <p style="font-size: 12px; color: #475569; margin: 6px 0 0;">Danışan unutmalarını ve seans iptallerini önemli ölçüde azaltır.</p>
            </div>
            <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px;">
              <div style="font-size: 11px; font-weight: 800; color: #16a34a; text-transform: uppercase;">KURUMSAL BAŞLIK</div>
              <div style="font-size: 15px; font-weight: 900; color: #0f172a; margin-top: 4px;">Kendi Klinik Adınızla</div>
              <p style="font-size: 12px; color: #475569; margin: 6px 0 0;">SMS başlığında doğrudan kliniğinizin resmi adı görünür.</p>
            </div>
          </div>
          <div style="background: #0f172a; color: #e2e8f0; border-radius: 12px; padding: 14px; font-size: 12.5px; line-height: 1.6; margin-bottom: 12px;">
            <div style="font-size: 11px; color: #10b981; font-weight: 800; margin-bottom: 4px;">CANLI SMS ŞABLONU ÖNİZLEME</div>
            "Sayın Danışanımız, yarın saat 14:30'daki Beslenme & InBody kontrol seansınızı hatırlatır, sağlıklı günler dileriz."
          </div>
          <button type="button" onclick="var b=this; b.textContent='✓ Test SMS Şablonu Kuyruğa Eklendi'; b.style.background='#059669';" style="background: #059669; color: #fff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer;">📩 Hatırlatma SMS Şablonunu Test Et</button>
        </div>
      `;
    }
  },

  'randevu': {
    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    title: 'Akıllı Randevu & Çoklu Branş Takvimi',
    desc: 'Diyet, Reformer Pilates, EMSlim ve ön görüşme seanslarını tek takvimde çakışmasız yönetin',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px;">
            <div style="background: #ecfdf5; border: 1.5px solid #059669; border-radius: 12px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 800; color: #1d4ed8;">09:30 • DİYET SEANSI</div>
              <div style="font-size: 13px; font-weight: 900; color: #0f172a; margin-top: 3px;">Dosya #104 • Kontrol</div>
              <div style="font-size: 11px; color: #475569; margin-top: 2px;">InBody + Menü Güncelleme</div>
            </div>
            <div style="background: #f0fdf4; border: 1.5px solid #22c55e; border-radius: 12px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 800; color: #15803d;">11:00 • REFORMER PİLATES</div>
              <div style="font-size: 13px; font-weight: 900; color: #0f172a; margin-top: 3px;">Dosya #208 • 6/12 Seans</div>
              <div style="font-size: 11px; color: #475569; margin-top: 2px;">Postür &amp; Egzersiz Programı</div>
            </div>
            <div style="background: #fffbeb; border: 1.5px solid #f59e0b; border-radius: 12px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 800; color: #b45309;">14:00 • VÜCUT ANALİZİ</div>
              <div style="font-size: 13px; font-weight: 900; color: #0f172a; margin-top: 3px;">Dosya #312 • 3/8 Seans</div>
              <div style="font-size: 11px; color: #475569; margin-top: 2px;">Vücut Analizi &amp; Ölçüm Seansı</div>
            </div>
          </div>
          <p style="font-size: 12.5px; color: #334155; margin: 0 0 12px;">Google Takvim senkronizasyonu, otomatik çakışma engelleme ve seans paketi düşümü tek tıkla çalışır.</p>
          <a href="kayit.html?trial=1&amp;redirect_tab=appointments" onclick="if(window.dkNavigateToPanel){window.dkNavigateToPanel('appointments');return false;}" style="display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Canlı Randevu Takvimini Panelde Gör →</a>
        </div>
      `;
    }
  },

  'adisyon': {
    icon: '',
    title: 'Tahsilat & Seans Paketi Takibi',
    desc: 'Diyetisyenlik, Reformer Pilates, EMSlim, G5 ve ön görüşme paketlerini tek tahsilat ve seans takibi ekranında yönetin',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin-bottom: 14px;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 800; color: #059669;">KLİNİK DİYET</div>
              <div style="font-size: 15px; font-weight: 900; color: #0f172a; margin-top: 4px;">4 / 8 / 12 Seans</div>
              <div style="font-size: 11px; color: #475569;">Otomatik kalan seans sayacı</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 800; color: #7c3aed;">REFORMER PİLATES</div>
              <div style="font-size: 15px; font-weight: 900; color: #0f172a; margin-top: 4px;">10'lu / 20'li Paket</div>
              <div style="font-size: 11px; color: #475569;">Tek tıkla -1 seans düşümü</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; font-weight: 800; color: #ea580c;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:6px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>EMSLİM & G5 CİHAZ</div>
              <div style="font-size: 15px; font-weight: 900; color: #0f172a; margin-top: 4px;">Kombine Paketler</div>
              <div style="font-size: 11px; color: #475569;">Yazdırılabilir tahsilat özeti</div>
            </div>
          </div>
          <p style="font-size: 12.5px; color: #334155; margin: 0 0 12px;">Her danışan için ödenen tutar, kalan bakiye ve seans hareketleri KVKK uyumlu kasa defterinde anlık saklanır.</p>
          <a href="kayit.html?trial=1&amp;redirect_tab=crm" onclick="if(window.dkNavigateToPanel){window.dkNavigateToPanel('crm');return false;}" style="display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px;">Tahsilat &amp; Seans Takibini Aç →</a>
        </div>
      `;
    }
  },

  'stok': {
    icon: '',
    title: 'Hizmet & Seans Paketi Kataloğu',
    desc: 'Diyet danışmanlığı, ölçüm analizi ve seans paketlerinizi tanımlayın; danışan bazlı paket kalan seanslarını tek ekrandan takip edin',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; text-align: center;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; color: #475569; font-weight: 700;">TANIMLI HİZMETLER</div>
              <div style="font-size: 20px; font-weight: 900; color: #0f172a; margin-top: 2px;">12 Paket</div>
            </div>
            <div style="background: #fff; border: 1px solid #22c55e; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; color: #15803d; font-weight: 700;">AKTİF SEANS TAKİBİ</div>
              <div style="font-size: 20px; font-weight: 900; color: #15803d; margin-top: 2px;">4 / 8 / 12</div>
            </div>
            <div style="background: #fffbeb; border: 1px solid #f59e0b; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; color: #b45309; font-weight: 700;">SON SEANS UYARISI</div>
              <div style="font-size: 20px; font-weight: 900; color: #b45309; margin-top: 2px;">Otomatik</div>
            </div>
          </div>
          <p style="font-size: 12.5px; color: #334155; margin: 0 0 12px;">Diyet danışmanlığı, ölçüm analizi ve çoklu seans paketlerinizi tanımlayın; her görüşmede kalan seanslar tek tıkla güncellensin.</p>
          <a href="kayit.html?trial=1&amp;redirect_tab=crm" onclick="if(window.dkNavigateToPanel){window.dkNavigateToPanel('crm');return false;}" style="display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px;">Hizmet &amp; Seans Kataloğunu Aç →</a>
        </div>
      `;
    }
  },

  'muhasebe': {
    icon: '',
    title: 'Klinik Muhasebe, Ciro & Finans Yönetimi',
    desc: 'Günlük tahsilat, aylık paket geliri, cihaz/pilates cirosu ve bekleyen bakiyeleri anlık takip edin',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; text-align: center;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; color: #475569; font-weight: 700;">AYLIK TAHSİLAT</div>
              <div style="font-size: 19px; font-weight: 900; color: #059669; margin-top: 2px;">₺142.800</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; color: #475569; font-weight: 700;">BEKLEYEN BAKİYE</div>
              <div style="font-size: 19px; font-weight: 900; color: #d97706; margin-top: 2px;">₺14.500</div>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 11px; color: #475569; font-weight: 700;">NET TAHSİLAT ORANI</div>
              <div style="font-size: 19px; font-weight: 900; color: #1d4ed8; margin-top: 2px;">%91</div>
            </div>
          </div>
          <p style="font-size: 12.5px; color: #334155; margin: 0 0 12px;">Nakit, kredi kartı ve havale kırılımlarıyla tüm klinik cironuzu Excel/PDF olarak dışa aktarın.</p>
          <a href="kayit.html?trial=1&amp;redirect_tab=crm" onclick="if(window.dkNavigateToPanel){window.dkNavigateToPanel('crm');return false;}" style="display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px;">Finans & Kasa Raporunu Aç →</a>
        </div>
      `;
    }
  },

  'mobil': {
    icon: '',
    title: 'Her Cihazdan Mobil Erişim',
    desc: 'Telefon, tablet ve bilgisayar tarayıcınız üzerinden kurulum gerektirmeden tüm danışan süreçlerini yönetin',
    render: function() {
      return `
        <div style="background: #f4f7fb; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 18px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin-bottom: 14px;">
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 13px; font-weight: 900; color: #0f172a;">Günlük Öğün Onayı</div>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">Danışan öğününü işaretlediğinde uyum yüzdesi tarayıcı panelinize anlık düşer.</p>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 13px; font-weight: 900; color: #0f172a;">Akıllı Su Takibi</div>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">250 ml bardak bildirimleriyle günlük su tüketimi kesintisiz izlenir.</p>
            </div>
            <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px;">
              <div style="font-size: 13px; font-weight: 900; color: #0f172a;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Online Randevu & PDF</div>
              <p style="font-size: 11.5px; color: #475569; margin: 4px 0 0;">Haftalık beslenme planları, pazar listesi ve seans saatleri her cihazda hazır.</p>
            </div>
          </div>
          <a href="demo.html" style="display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 13px;">Mobil Uyumlu Panel Demosunu İncele →</a>
        </div>
      `;
    }
  }
};

function saveSolClinicBrandPreview() {
  var cEl = document.getElementById('demo-clinic-name');
  var dEl = document.getElementById('demo-dietitian-name');
  var msgEl = document.getElementById('sol-clinic-brand-saved-msg');
  try {
    if (cEl && cEl.value) localStorage.setItem('diyetkalfa_clinic_name', cEl.value.trim());
    if (dEl && dEl.value) localStorage.setItem('diyetkalfa_dietitian_name', dEl.value.trim());
  } catch(e) {}
  if (msgEl) {
    msgEl.style.display = 'inline';
    setTimeout(function() { msgEl.style.display = 'none'; }, 3500);
  }
}

function openSolutionModal(key) {
  var panel = document.getElementById('solutions-dropdown-panel');
  if (panel) panel.style.display = 'none';

  if (key === 'clinic_management') key = 'clinic_mgmt';
  var data = SOLUTIONS_DATA[key];
  if (!data) return;
  window.__dkActiveSolutionTab = SOLUTION_TO_PANEL_TAB[key] || 'diet';

  var modal = document.getElementById('modal-solution-viewer');
  if (!modal) return;

  var iconBadge = document.getElementById('sol-modal-icon-badge');
  var title = document.getElementById('sol-modal-title');
  var desc = document.getElementById('sol-modal-desc');
  var body = document.getElementById('sol-modal-body');

  if (iconBadge) {
    iconBadge.textContent = data.icon;
    if (window.DiyetKalfaLuxuryUI && window.DiyetKalfaLuxuryUI.SVG_ICONS) {
      var mapKey = {
        'diet_program': 'diet', 'ai_assistant': 'ai', 'clinic_mgmt': 'clinic',
        'client_tracking': 'users', 'excel_tracking': 'excel', 'online_diet': 'demo',
        'appointments': 'calendar', 'enabiz': 'lab', 'anamnez': 'doc',
        'website': 'globe', 'calorie': 'calc', 'branches': 'shield',
        'experts': 'features', 'blog': 'doc', 'recipes': 'diet',
        'sms': 'contact', 'randevu': 'calendar', 'adisyon': 'excel',
        'stok': 'cart', 'muhasebe': 'calc', 'mobil': 'demo'
      }[key] || 'features';
      iconBadge.innerHTML = window.DiyetKalfaLuxuryUI.SVG_ICONS[mapKey];
      iconBadge.style.background = '#ecfdf5';
      iconBadge.style.color = '#059669'; iconBadge.style.border = '1px solid rgba(5, 150, 105, 0.18)';
      iconBadge.style.boxShadow = 'none'; iconBadge.style.width = '44px'; iconBadge.style.height = '44px'; iconBadge.style.borderRadius = '12px';
    }
  }
  if (title) title.textContent = data.title;
  if (desc) desc.textContent = data.desc;
  if (body) {
    body.innerHTML = data.render();
    body.scrollTop = 0;
  }

  modal.style.setProperty('display', 'flex', 'important');
  document.body.style.overflow = 'hidden';
  if (window.DiyetKalfaLuxuryUI && typeof window.DiyetKalfaLuxuryUI.upgradeButtonsAndIconsTo3DEmbossed === 'function') {
    window.DiyetKalfaLuxuryUI.upgradeButtonsAndIconsTo3DEmbossed();
  }
}

function closeSolutionModal() {
  var modal = document.getElementById('modal-solution-viewer');
  if (modal) {
    modal.style.setProperty('display', 'none', 'important');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    var m = document.getElementById('modal-solution-viewer');
    if (m && m.style.display !== 'none') closeSolutionModal();
  }
});

function runSolCalorieCalc() {
  var gender = document.getElementById('sol-calc-gender') ? document.getElementById('sol-calc-gender').value : 'k';
  var age = parseFloat(document.getElementById('sol-calc-age').value) || 30;
  var height = parseFloat(document.getElementById('sol-calc-height').value) || 168;
  var weight = parseFloat(document.getElementById('sol-calc-weight').value) || 68;
  var pal = parseFloat(document.getElementById('sol-calc-pal').value) || 1.55;

  var bmr = (10 * weight) + (6.25 * height) - (5 * age);
  bmr = (gender === 'e') ? (bmr + 5) : (bmr - 161);
  var tdee = Math.round(bmr * pal);
  var dietCal = Math.round(tdee - 500);

  var bmrEl = document.getElementById('sol-bmr-val');
  var tdeeEl = document.getElementById('sol-tdee-val');
  var dietEl = document.getElementById('sol-diet-cal-val');

  if (bmrEl) bmrEl.textContent = Math.round(bmr) + " kcal";
  if (tdeeEl) tdeeEl.textContent = tdee + " kcal";
  if (dietEl) dietEl.textContent = dietCal + " kcal";
}

function setEnabizPreset(glikoz, insulin) {
  var gEl = document.getElementById('sol-enabiz-glikoz');
  var iEl = document.getElementById('sol-enabiz-insulin');
  if (gEl) gEl.value = glikoz;
  if (iEl) iEl.value = insulin;
  calcSolEnabizHoma(true);
}

function loadSimulatedLabReport() {
  var sampleCases = [
    { g: 114, ins: 18.2, label: 'Biyokimya Paneli #94821 (Açlık Glukoz & İnsülin)' },
    { g: 132, ins: 24.5, label: 'Biyokimya Paneli #77103 (Metabolik Değerlendirme)' },
    { g: 91,  ins: 6.2,  label: 'Biyokimya Paneli #33149 (Rutin Kontrol)' }
  ];
  var chosen = sampleCases[Math.floor(Math.random() * sampleCases.length)];
  setEnabizPreset(chosen.g, chosen.ins);
}

function calcSolEnabizHoma(isUserAction) {
  var gEl = document.getElementById('sol-enabiz-glikoz');
  var iEl = document.getElementById('sol-enabiz-insulin');
  var g = parseFloat(gEl ? gEl.value : 108) || 108;
  var ins = parseFloat(iEl ? iEl.value : 16.5) || 16.5;
  var homa = (g * ins) / 405.0;
  var homaFormatted = homa.toFixed(2);

  // Tahmini HbA1c ve Glikoz/İnsülin oranı
  var estHbA1c = ((g + 46.7) / 28.7).toFixed(1);
  var giRatio = (g / (ins || 1)).toFixed(2);

  var resBox = document.getElementById('sol-enabiz-homa-val');
  var hba1cBox = document.getElementById('sol-enabiz-hba1c');
  var ratioBox = document.getElementById('sol-enabiz-ratio');
  var riskBox = document.getElementById('sol-enabiz-risk');
  var commentBox = document.getElementById('sol-enabiz-comment');
  var mainResult = document.getElementById('sol-enabiz-result');

  if (hba1cBox) hba1cBox.textContent = '%' + estHbA1c;
  if (ratioBox) ratioBox.textContent = giRatio;

  if (resBox && riskBox && commentBox) {
    if (homa >= 3.5) {
      resBox.textContent = homaFormatted + ' (Ciddi İnsülin Direnci)';
      resBox.style.background = '#fee2e2';
      resBox.style.color = '#991b1b';
      resBox.style.borderColor = '#f87171';
      riskBox.textContent = 'Yüksek Risk';
      riskBox.style.color = '#dc2626';
      commentBox.innerHTML = '<strong>Beslenme Değerlendirme Özeti:</strong> HOMA-IR (' + homaFormatted + ') kritik eşiğin oldukça üzerindedir. Ciddi periferik doku insülin direnci ve kompansatuvar hiperinsülinemi mevcuttur. <strong>Önerilen Beslenme Yaklaşımı:</strong> Rafine karbonhidratlar tamamen sıfırlanmalı, 16:8 Aralıklı Oruç protokolü uygulanmalı, öğünlerde çözünür lif (chia, yulaf kepeği), kromdan zengin besinler ve akşam öğününde hafif sebze programı ile hekim değerlendirmesi önerilir.';
      commentBox.style.background = '#fef2f2';
      commentBox.style.borderLeftColor = '#ef4444';
    } else if (homa > 2.5) {
      resBox.textContent = homaFormatted + ' (Orta Düzey İnsülin Direnci)';
      resBox.style.background = '#fef3c7';
      resBox.style.color = '#92400e';
      resBox.style.borderColor = '#fcd34d';
      riskBox.textContent = 'Orta Risk';
      riskBox.style.color = '#d97706';
      commentBox.innerHTML = '<strong>Beslenme Değerlendirme Özeti:</strong> HOMA-IR (' + homaFormatted + ') 2.5 sınırını aşmıştır. Erken evre insülin duyarsızlığı başlamıştır. <strong>Önerilen Beslenme Yaklaşımı:</strong> Düşük glisemik indeksli Akdeniz modeli, akşam yemeklerinin hafif sebze ve balık ağırlıklı kurgulanması, yemek sonrası 20 dakikalık tempolu yürüyüş protokolü tavsiye edilir.';
      commentBox.style.background = '#fffbeb';
      commentBox.style.borderLeftColor = '#f59e0b';
    } else {
      resBox.textContent = homaFormatted + ' (Optimal / Sağlıklı)';
      resBox.style.background = '#ecfdf5';
      resBox.style.color = '#065f46';
      resBox.style.borderColor = '#6ee7b7';
      riskBox.textContent = 'Normal';
      riskBox.style.color = '#10b981';
      commentBox.innerHTML = '<strong>Beslenme Değerlendirme Özeti:</strong> HOMA-IR (' + homaFormatted + ') ve açlık glikoz metabolizması tam fizyolojik referans aralığındadır. Hücresel insülin duyarlılığı yüksektir. Mevcut dengeli beslenme modeli ve sirkadiyen ritim korunmalıdır.';
      commentBox.style.background = '#f0fdf4';
      commentBox.style.borderLeftColor = '#10b981';
    }
  }

  // Tıklama görsel geribildirimi
  if (isUserAction && mainResult) {
    mainResult.style.transform = 'scale(0.98)';
    setTimeout(function() {
      mainResult.style.transform = 'scale(1)';
    }, 150);
  }
}

// ============================================================================
// ÇÖZÜMLER -> YAPAY ZEKA ASİSTANI MODALI (DİYETKALFA AI ENGINE İLE TAM ENTEGRE)
// ============================================================================
function askAiAssistant(question) {
  var inp = document.getElementById('ai-sim-input');
  if (inp) inp.value = question;
  sendLegacyAiSimulationMessage();
}

async function sendLegacyAiSimulationMessage() {
  var inp = document.getElementById('ai-sim-input');
  if (!inp || !inp.value.trim()) return;
  var q = inp.value.trim();
  inp.value = '';

  var hist = document.getElementById('ai-chat-history');
  if (!hist) return;

  var userMsg = document.createElement('div');
  userMsg.style.cssText = "background: #e2e8f0; border-radius: 10px; padding: 8px 12px; color: #0f172a; margin-bottom: 8px; text-align: right; font-weight: 700;";
  userMsg.textContent = "Siz: " + q;
  hist.appendChild(userMsg);

  var aiThinking = document.createElement('div');
  aiThinking.style.cssText = "background: #f8fafc; border: 1px solid #e2e8f0; border-left: 3px solid #059669; border-radius: 10px; padding: 12px 14px; color: #1e293b; line-height: 1.65; margin-bottom: 8px;";
  aiThinking.innerHTML = "<strong style='color:#059669;'>DiyetKalfa Asistanı:</strong> <em>Sorunuz analiz ediliyor...</em>";
  hist.appendChild(aiThinking);
  hist.scrollTop = hist.scrollHeight;

  try {
    var replyHtml = '';
    if (window.DiyetKalfaAI && typeof window.DiyetKalfaAI.getAiResponseAsync === 'function') {
      replyHtml = await window.DiyetKalfaAI.getAiResponseAsync(q);
    } else if (typeof window.getAiResponse === 'function') {
      replyHtml = window.getAiResponse(q);
    }
    aiThinking.innerHTML = '<div style="margin-bottom:4px;color:#059669;"><strong>DiyetKalfa Asistanı:</strong></div><div style="color:#1e293b;line-height:1.65;">' + replyHtml + '</div>';
    hist.scrollTop = hist.scrollHeight;
  } catch (err) {
    var fallback = (window.DiyetKalfaAI && window.DiyetKalfaAI.getNativeClinicalAiResponse) ? window.DiyetKalfaAI.getNativeClinicalAiResponse(q) : 'Sorunuz analiz edildi.';
    aiThinking.innerHTML = '<div style="margin-bottom:4px;color:#059669;"><strong>DiyetKalfa Asistanı:</strong></div><div style="color:#1e293b;line-height:1.65;">' + fallback + '</div>';
    hist.scrollTop = hist.scrollHeight;
  }
}


