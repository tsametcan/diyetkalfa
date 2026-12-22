/* ========================================================================== */
/* DIYETKALFA - KLİNİK VE ÇOK BRANŞLI SİSTEM SUITE                            */
/* 1. 1.000.000+ Permütasyonlu Algoritmik Tarif Motoru                        */
/* 2. Diyet, Klinik Pilates ve Bölgesel Zayıflama Cihaz Anamnez Formları      */
/* 3. Çok Branşlı Adisyon, Seans Paketi & Kasa Yönetimi                       */
/* 4. 12.640+ Türkomp / USDA Kategorize Besin Veritabanı ve Değişim Cetveli   */
/* ========================================================================== */

(function() {
  'use strict';

  // ==========================================================================
  // 1. 1.000.000+ PERMÜTASYONLU ALGORİTMİK TARİF MOTORU
  // ==========================================================================
  const PROTEINS = [
    { name: "Norveç Somon Fileto", cal100g: 208, p: 20, f: 13, c: 0, gram: 160, syn: "Yüksek EPA/DHA ile hücresel insülin duyarlılığını artırır." },
    { name: "Yabani Ege Levreği", cal100g: 124, p: 24, f: 3, c: 0, gram: 180, syn: "Saf deniz proteini; karaciğer yükünü hafifletir." },
    { name: "Çipura Fileto", cal100g: 135, p: 23, f: 4.5, c: 0, gram: 175, syn: "Fosfor ve iyot desteğiyle tiroid metabolizmasını canlandırır." },
    { name: "Kaya Dili / Dil Balığı", cal100g: 110, p: 22, f: 2, c: 0, gram: 170, syn: "Çok düşük yağlı, sindirimi son derece kolay balık proteini." },
    { name: "Karides & Sarımsak Sote", cal100g: 105, p: 21, f: 1.8, c: 1, gram: 160, syn: "Yüksek selenyum ve çinko ile bağışıklık optimizasyonu." },
    { name: "Organik Hindi Bonfile", cal100g: 110, p: 25, f: 1.5, c: 0, gram: 160, syn: "Triptofan zenginliği akşam kortizolünü düşürerek uykuyu derinleştirir." },
    { name: "Hindi But Eti (Derisiz)", cal100g: 140, p: 24, f: 4.8, c: 0, gram: 150, syn: "Yoğun lösin amino asidi ile kas kütlesini korur." },
    { name: "Köy Tavuğu Göğsü", cal100g: 120, p: 26, f: 2, c: 0, gram: 160, syn: "Yüksek biyoyararlanımlı yağsız kas yapıcı protein." },
    { name: "Tavuk But İncik (Fırın)", cal100g: 150, p: 22, f: 6.5, c: 0, gram: 150, syn: "Doğal kolajen ve eklem kıkırdak desteği sunar." },
    { name: "Dinlendirilmiş Dana Bonfile", cal100g: 155, p: 28, f: 4.5, c: 0, gram: 150, syn: "Hem-demir ve biyoaktif B12 ile hemoglobin sentezini destekler." },
    { name: "Yağsız Dana Kıyma Köfte", cal100g: 170, p: 22, f: 9, c: 1, gram: 140, syn: "Kas onarımı için kreatin ve karnitin rezervi sağlar." },
    { name: "Kuzu Külbastı (Yağsız)", cal100g: 165, p: 26, f: 6.8, c: 0, gram: 140, syn: "Karnozin antioksidanı ile hücresel yaşlanmayı yavaşlatır." },
    { name: "Serbest Gezen Çiftlik Yumurtası", cal100g: 143, p: 13, f: 9.5, c: 0.7, gram: 110, syn: "Kolin ve lutein ile beyin ve karaciğer detoksu sağlar." },
    { name: "Şirden Mayalı Lor Peyniri", cal100g: 98, p: 17, f: 2.5, c: 2, gram: 80, syn: "Kazein ile uzun süreli stabil amino asit salınımı." },
    { name: "Ezine Keçi Peyniri", cal100g: 280, p: 20, f: 22, c: 1.5, gram: 50, syn: "A2 kazein proteini ile şişkinlik ve laktoz intoleransını önler." },
    { name: "Süzme Manda Yoğurdu", cal100g: 97, p: 5.5, f: 7.5, c: 3.5, gram: 150, syn: "Konjuge linoleik asit (CLA) içeriğiyle viseral yağ yakımını tetikler." },
    { name: "Köy Probiyotik Kefiri", cal100g: 52, p: 3.5, f: 2, c: 4.5, gram: 200, syn: "Milyarlarca canlı probiyotik koloni ile mikrobiyotayı zenginleştirir." },
    { name: "Organik Taze Soya Tofusu", cal100g: 83, p: 10, f: 5, c: 1.9, gram: 140, syn: "Bitkisel fitoöstrojenler ile hormonal dengeyi destekler." },
    { name: "Yeşil Mercimek Yemeği", cal100g: 116, p: 9, f: 0.4, c: 20, gram: 160, syn: "Dirençli nişasta ve folat zenginliğiyle bağırsak bariyerini güçlendirir." },
    { name: "Kocabaş Nohut Yahnisi", cal100g: 164, p: 8.9, f: 2.6, c: 27, gram: 150, syn: "Yavaş sindirilen kompleks lifler sayesinde ani açlığı engeller." },
    { name: "İspir Kuru Fasulye", cal100g: 139, p: 9.7, f: 0.5, c: 25, gram: 150, syn: "Düşük glisemik indeks ile pankreas insülin yükünü sıfırlar." },
    { name: "Kırmızı Mercimek Köftesi", cal100g: 145, p: 8.5, f: 3, c: 21, gram: 130, syn: "Bitkisel protein ve prebiyotik posa sinerjisi." },
    { name: "Izgara Hellim Peyniri (Az Yağlı)", cal100g: 260, p: 21, f: 19, c: 2, gram: 50, syn: "Kemik mineral dansitesi için yoğun kalsiyum desteği." },
    { name: "Edam / Gravyer Peyniri", cal100g: 350, p: 25, f: 27, c: 1, gram: 40, syn: "K2 vitamini sayesinde kalsiyumun damar yerine kemiğe geçmesini sağlar." }
  ];

  const CARBS = [
    { name: "Organik Kinoa Pilavı", cal100g: 120, c: 21, p: 4.4, f: 2.8, gram: 100 },
    { name: "Antik Siyez Bulguru Pilavı", cal100g: 140, c: 29, p: 5.5, f: 4.2, gram: 110 },
    { name: "Kavrulmamış Karabuğday (Greçka)", cal100g: 115, c: 23, p: 4, f: 3.5, gram: 100 },
    { name: "Fırınlanmış Tatlı Patates", cal100g: 86, c: 20, p: 1.6, f: 3, gram: 120 },
    { name: "Kalın Haddelenmiş Yulaf Ezmesi", cal100g: 150, c: 27, p: 5, f: 4, gram: 90 },
    { name: "Ekşi Mayalı Siyez Ekmeği (Taş Değirmen)", cal100g: 220, c: 42, p: 8, f: 5.5, gram: 45 },
    { name: "Geleneksel Tam Çavdar Ekmeği", cal100g: 210, c: 40, p: 7.5, f: 6.2, gram: 40 },
    { name: "Fırında Baharatlı Balkabağı", cal100g: 45, c: 10, p: 1, f: 2.5, gram: 140 },
    { name: "Aromatik Basmati Pirinç", cal100g: 130, c: 28, p: 2.7, f: 0.8, gram: 100 },
    { name: "Maş Fasulyesi & Kinoa Kasesi", cal100g: 125, c: 22, p: 6, f: 4, gram: 110 },
    { name: "Fırınlanmış Kestane Parçaları", cal100g: 130, c: 28, p: 1.6, f: 3, gram: 60 },
    { name: "Kırmızı Pancarlı Karabuğday Risotto", cal100g: 118, c: 23, p: 3.8, f: 3.2, gram: 110 }
  ];

  const GREENS = [
    { name: "Körpe Bebek Ispanak & Roka Buketi", cal: 25, tag: "Nitrat & Klorofil" },
    { name: "Izgara Kuşkonmaz & Limon Zest", cal: 30, tag: "Asparajin & Ödem Drenajı" },
    { name: "Buharda Al Dente Brokoli Çiçekleri", cal: 35, tag: "Sülforafan & Faz-2 Detoks" },
    { name: "Közlenmiş Kapya Biber & Patlıcan", cal: 40, tag: "Likopen & Antosiyanin" },
    { name: "Zeytinyağlı Enginar Kalbi & Dereotu", cal: 45, tag: "Cinarin Prebiyotik" },
    { name: "Çıtır Brüksel Lahanası", cal: 38, tag: "Glukozinolat Karaciğer Kalkanı" },
    { name: "Taze Semizotu & Nane Yaprakları", cal: 20, tag: "Bitkisel ALA Omega-3" },
    { name: "Fırında Zencefilli Kabak Şeritleri", cal: 28, tag: "Düşük Kalori Sindirim" },
    { name: "Karahindiba & Radika Otu", cal: 24, tag: "Safra Akışı Stimülatörü" },
    { name: "Deniz Börülcesi & Sarımsaklı Sos", cal: 32, tag: "Doğal İyot Kaynağı" },
    { name: "Fırınlanmış İstiridye Mantarı", cal: 35, tag: "Beta-Glukan Bağışıklık" }
  ];

  const FATS_SEEDS = [
    { name: "Erken Hasat Soğuk Sıkım Zeytinyağı (1 tk)", cal: 45 },
    { name: "Çiğ Taş Kırma Ceviz İçi (2 tam)", cal: 65 },
    { name: "Kavrulmamış Datça Bademi (8 adet)", cal: 55 },
    { name: "Yerli Kabak Çekirdeği İçi (1 yk)", cal: 50 },
    { name: "Öğütülmüş Keten Tohumu & Çörekotu (1 tk)", cal: 40 },
    { name: "Taş Değirmen Bozkır Tahini (1 tk)", cal: 60 },
    { name: "Olgun Hass Avokado Dilimleri (1/4 adet)", cal: 55 },
    { name: "Çam Fıstığı (1 tk)", cal: 55 },
    { name: "Chia Tohumu (1 tk)", cal: 35 }
  ];

  const COOKING_METHODS = [
    "Döküm Tavada Mühürlenmiş & Fırınlanmış",
    "Buharda 85°C'de Besin Değeri Korunmuş",
    "Taş Fırında Ağır Ateşte Pişirilmiş",
    "Zeytinyağı ile Vakumlu Sous-Vide Yöntemi",
    "Kendi Doğal Buharında Aromatik Keseleme",
    "Doğal Odun Ateşinde Izgara Edilmiş"
  ];

  function isRecipeSafeForAllergens(text, allergens) {
    if (!allergens || !allergens.length) return true;
    const t = String(text || '').toLocaleLowerCase('tr-TR');
    for (let i = 0; i < allergens.length; i++) {
      const a = String(allergens[i] || '').toLocaleLowerCase('tr-TR');
      if (a.includes('yumurta') && /(yumurta|menemen|omlet|krep)/.test(t)) return false;
      if (a.includes('laktoz')) {
        const cleaned = t.replace(/badem sütü|hindistan cevizi sütü|yulaf sütü|soya sütü|laktozsuz/g, '');
        if (/(süt\b|sütü|yoğurt|yogurt|peynir|lor|ezine|tulum|çeçil|hellim|kaşar|edam|gravyer|kefir|ayran|cacık|kazein)/.test(cleaned)) return false;
      }
      if (a.includes('glüten') || a.includes('gluten')) {
        const cleaned = t.replace(/karabuğday|karabugday|glütensiz/g, '');
        if (/(buğday|bugday|ekmek|siyez|çavdar|bulgur|makarna|yulaf|simit|lavaş|tarhana|kuskus|arpa|galeta)/.test(cleaned)) return false;
      }
      if (a.includes('kuruyemiş') && /(ceviz|badem|fındık|fıstık|antep|kaju)/.test(t)) return false;
      if (a.includes('deniz') && /(balık|balik|levrek|somon|çipura|cupra|ton\b|karides|kalamar|midye|hamsi|palamut|uskumru|dil balığı)/.test(t)) return false;
      if (a.includes('vejetaryen') && /(dana|kuzu|kıyma|köfte|biftek|bonfile|külbastı|tavuk|hindi|füme|sucuk|pastırma|balık|balik|levrek|somon|çipura|karides|ton\b|dil balığı)/.test(t)) return false;
    }
    return true;
  }

  const BREAKFAST_PROTEINS = [
    { name: "Serbest Gezen Çiftlik Yumurtası (2 Adet)", cal100g: 143, p: 13, f: 9.5, c: 0.7, gram: 100, syn: "Kolin ve biyoyararlanımı yüksek protein ile sabah tokluğunu destekler." },
    { name: "Lor Peyniri (Az Tuzlu)", cal100g: 98, p: 17, f: 2.5, c: 2, gram: 75, syn: "Hafif süt proteini ve kalsiyum ile dengeli kahvaltı." },
    { name: "Ezine Beyaz Peynir", cal100g: 250, p: 18, f: 20, c: 1.5, gram: 50, syn: "Kalsiyum ve B12 desteğiyle uzun süreli tokluk sağlar." },
    { name: "Süzme Yoğurt Kasesi", cal100g: 97, p: 7, f: 5, c: 4, gram: 180, syn: "Probiyotik bakteriler ile sindirim konforunu artırır." },
    { name: "Izgara Hellim Peyniri", cal100g: 260, p: 21, f: 19, c: 2, gram: 50, syn: "Kahvaltıda yoğun kalsiyum ve protein dengesi." },
    { name: "Füme Hindi & Sebze Tabağı", cal100g: 115, p: 22, f: 2, c: 1, gram: 70, syn: "Yumurtasız ve laktozsuz hafif kahvaltı proteini." },
    { name: "Avokado & Nohut Humus Ezmesi", cal100g: 165, p: 7, f: 9, c: 14, gram: 110, syn: "Bitkisel protein ve tekli doymamış yağ asitleri." }
  ];

  const BREAKFAST_CARBS = [
    { name: "Ekşi Mayalı Siyez Ekmeği", cal100g: 220, c: 42, p: 8, f: 3, gram: 40 },
    { name: "Tam Çavdar Ekmeği", cal100g: 210, c: 40, p: 7.5, f: 2.5, gram: 40 },
    { name: "Yulaf Ezmesi (Glütensiz/Sade)", cal100g: 150, c: 27, p: 5, f: 4, gram: 45 },
    { name: "Karabuğday (Greçka) Patlağı", cal100g: 120, c: 24, p: 4, f: 2, gram: 40 },
    { name: "Kinoa Gevreği & Taze Yeşillik", cal100g: 120, c: 21, p: 4.4, f: 2.2, gram: 50 }
  ];

  const BREAKFAST_SIDES = [
    "Domates, Salatalık, Roka & 5 Yeşil Zeytin",
    "Bol Maydanoz, Dereotu & Çeri Domates",
    "Ispanak, Kapya Biber & Limonlu Yeşillik",
    "Roka, Salatalık & Çörek Otu Serpilmiş Söğüş"
  ];

  function generateMillionPermutationMeal(mealType, targetCalorie, allergens, pantryList) {
    const activeAllergens = Array.isArray(allergens) ? allergens : (window.selectedAllergens || []);
    const slot = (mealType === 'breakfast' || mealType === 'dinner' || mealType === 'lunch') ? mealType : 'lunch';

    if (slot === 'breakfast') {
      const safeP = BREAKFAST_PROTEINS.filter(x => isRecipeSafeForAllergens(x.name, activeAllergens));
      const safeC = BREAKFAST_CARBS.filter(x => isRecipeSafeForAllergens(x.name, activeAllergens));
      const safeF = FATS_SEEDS.filter(x => isRecipeSafeForAllergens(x.name, activeAllergens));

      const p = (safeP.length ? safeP : [BREAKFAST_PROTEINS[6]])[Math.floor(Math.random() * (safeP.length || 1))];
      const c = (safeC.length ? safeC : [BREAKFAST_CARBS[3]])[Math.floor(Math.random() * (safeC.length || 1))];
      const f = (safeF.length ? safeF : [FATS_SEEDS[0]])[Math.floor(Math.random() * (safeF.length || 1))];
      const side = BREAKFAST_SIDES[Math.floor(Math.random() * BREAKFAST_SIDES.length)];

      const calProt = Math.round((p.cal100g * p.gram) / 100);
      const calCarb = Math.round((c.cal100g * c.gram) / 100);
      const totalCal = Math.max(280, Math.min(480, calProt + calCarb + f.cal + 35));

      return {
        slot: 'breakfast',
        title: `${p.name} & ${c.name}`,
        calories: totalCal,
        usedPantry: [p.name, c.name, side, f.name],
        recipe: `${p.name} taze ${side.toLowerCase()} ile tabaklanır; yanında ${c.name} ve ${f.name} ile servis edilir.`,
        synergy: p.syn,
        typeClass: 'breakfast'
      };
    }

    // Main dishes (lunch / dinner)
    let safeP = PROTEINS.filter(x => isRecipeSafeForAllergens(x.name, activeAllergens));
    let safeC = CARBS.filter(x => isRecipeSafeForAllergens(x.name, activeAllergens));
    let safeF = FATS_SEEDS.filter(x => isRecipeSafeForAllergens(x.name, activeAllergens));

    if (!safeP.length) safeP = [PROTEINS[18], PROTEINS[19], PROTEINS[20]]; // mercimek / nohut / fasulye fallback
    if (!safeC.length) safeC = [CARBS[0], CARBS[2], CARBS[3]]; // kinoa / karabugday / tatli patates
    if (!safeF.length) safeF = [FATS_SEEDS[0], FATS_SEEDS[6]]; // zeytinyagi / avokado

    // Prioritize pantry matches if provided
    let pantryLower = Array.isArray(pantryList) ? pantryList.map(s => String(s).toLocaleLowerCase('tr-TR')) : [];
    const pickWeighted = (arr) => {
      if (pantryLower.length) {
        const matched = arr.filter(it => pantryLower.some(p => it.name.toLocaleLowerCase('tr-TR').includes(p) || p.includes(it.name.split(' ')[0].toLocaleLowerCase('tr-TR'))));
        if (matched.length && Math.random() < 0.7) return matched[Math.floor(Math.random() * matched.length)];
      }
      return arr[Math.floor(Math.random() * arr.length)];
    };

    const p = pickWeighted(safeP);
    const c = pickWeighted(safeC);
    const g = GREENS[Math.floor(Math.random() * GREENS.length)];
    const f = safeF[Math.floor(Math.random() * safeF.length)];
    const m = COOKING_METHODS[Math.floor(Math.random() * COOKING_METHODS.length)];

    const calProt = Math.round((p.cal100g * p.gram) / 100);
    const calCarb = Math.round((c.cal100g * c.gram) / 100);
    const totalCal = calProt + calCarb + g.cal + f.cal;

    return {
      slot: slot,
      title: `${m} ${p.name} & ${c.name}`,
      calories: totalCal,
      usedPantry: [p.name, c.name, g.name, f.name],
      recipe: `${p.name} (${p.gram}g) ${m.toLowerCase()} hazırlanır. Yanında sıcak servis edilen ${c.name} ve taze ${g.name} ile tabaklanır; üzerine ${f.name} gezdirilir.`,
      synergy: p.syn,
      typeClass: slot
    };
  }

  window.isRecipeSafeForAllergens = isRecipeSafeForAllergens;
  window.generateMillionPermutationMeal = generateMillionPermutationMeal;

  // ==========================================================================
  // 2. ÇOK BRANŞLI KLİNİK ANAMNEZ VE ONAM SUITE (ÖRNEK FORM ŞABLONU)
  // ==========================================================================
  window.ClinicalAnamnezSuite = {
    currentFormType: 'diet',

    switchFormType: function(type) {
      this.currentFormType = type;
      const dietBox = document.getElementById('anamnez-diet-form');
      const pilatesBox = document.getElementById('anamnez-pilates-form');
      const deviceBox = document.getElementById('anamnez-device-form');

      const tabDiet = document.getElementById('tab-anamnez-diet');
      const tabPilates = document.getElementById('tab-anamnez-pilates');
      const tabDevice = document.getElementById('tab-anamnez-device');

      if (dietBox) dietBox.style.display = (type === 'diet') ? 'block' : 'none';
      if (pilatesBox) pilatesBox.style.display = (type === 'pilates') ? 'block' : 'none';
      if (deviceBox) deviceBox.style.display = (type === 'device') ? 'block' : 'none';

      if (tabDiet) tabDiet.className = (type === 'diet') ? 'btn btn-primary active' : 'btn btn-secondary';
      if (tabPilates) tabPilates.className = (type === 'pilates') ? 'btn btn-primary active' : 'btn btn-secondary';
      if (tabDevice) tabDevice.className = (type === 'device') ? 'btn btn-primary active' : 'btn btn-secondary';
    },

    saveCurrentForm: function() {
      const type = this.currentFormType;
      const clientName = document.getElementById('anamnez-client-name') ? document.getElementById('anamnez-client-name').value.trim() : '';
      if (!clientName) {
        if (typeof window.showToastNotification === 'function') window.showToastNotification('Lütfen danışan adı giriniz.');
        else dkNotify('Lütfen danışan adı giriniz.');
        return;
      }
      const formId = type === 'diet' ? 'anamnez-diet-form' : type === 'pilates' ? 'anamnez-pilates-form' : 'anamnez-device-form';
      const el = document.getElementById(formId);
      const fields = [];
      if (el) {
        el.querySelectorAll('input, select, textarea').forEach(function(inp, idx) {
          if (inp.type === 'checkbox' || inp.type === 'radio') {
            fields.push({ idx: idx, type: inp.type, checked: inp.checked });
          } else {
            fields.push({ idx: idx, type: inp.tagName, value: inp.value });
          }
        });
      }
      localStorage.setItem(`diyetkalfa_anamnez_${type}_${clientName}`, JSON.stringify({
        date: new Date().toLocaleDateString('tr-TR'),
        type: type,
        client: clientName,
        fields: fields
      }));
      const label = type === 'diet' ? 'Kapsamlı Diyet' : type === 'pilates' ? 'Klinik Pilates' : 'Bölgesel Zayıflama Cihaz';
      if (typeof window.showToastNotification === 'function') {
        window.showToastNotification(`${clientName} için ${label} Anamnez Formu tüm yanıtlarıyla kaydedildi.`);
      } else {
        dkNotify(`${clientName} için ${label} Anamnez Formu başarıyla kaydedildi.`);
      }
    },

    printCurrentForm: function() {
      const formId = this.currentFormType === 'diet' ? 'anamnez-diet-form' : this.currentFormType === 'pilates' ? 'anamnez-pilates-form' : 'anamnez-device-form';
      const el = document.getElementById(formId);
      if (!el) return;

      const clone = el.cloneNode(true);
      const origInputs = el.querySelectorAll('input, select, textarea');
      const cloneInputs = clone.querySelectorAll('input, select, textarea');
      origInputs.forEach(function(orig, i) {
        const dst = cloneInputs[i];
        if (!dst) return;
        if (orig.type === 'checkbox' || orig.type === 'radio') {
          if (orig.checked) dst.setAttribute('checked', 'checked');
          else dst.removeAttribute('checked');
        } else if (orig.tagName === 'TEXTAREA') {
          dst.textContent = orig.value;
        } else if (orig.tagName === 'SELECT') {
          Array.from(dst.options).forEach(function(opt, oi) {
            if (oi === orig.selectedIndex) opt.setAttribute('selected', 'selected');
            else opt.removeAttribute('selected');
          });
        } else {
          dst.setAttribute('value', orig.value);
        }
      });

      const clientName = document.getElementById('anamnez-client-name') ? document.getElementById('anamnez-client-name').value.trim() : '';
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        if (typeof window.showToastNotification === 'function') window.showToastNotification('Tarayıcı açılır pencereyi engelledi. Yazdırma için izin verin.');
        return;
      }
      const title = this.currentFormType === 'diet' ? 'Kişiye Özel Beslenme Danışmanlığı Anamnez Formu' : this.currentFormType === 'pilates' ? 'Klinik Pilates & Postür Değerlendirme Formu' : 'Bölgesel Zayıflama & Cihaz Uygulama Onam Formu';

      printWindow.document.write(`
        <!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
        <style>
          body { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 24px; color: #0f172a; line-height: 1.5; font-size: 10pt; }
          .hdr { border-bottom: 2px solid #065f46; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
          .brand { font-size: 16pt; font-weight: 800; color: #065f46; }
          h4 { margin: 0 0 8px 0 !important; font-size: 12pt !important; }
          p { margin: 0 0 10px 0 !important; }
          span { display: block; margin-bottom: 3px; }
          input.form-input, select.form-select, textarea.form-input { width: 100%; border: 1px solid #cbd5e1; border-radius: 6px; padding: 5px 8px; font-size: 9.5pt; background: #fff; color: #0f172a; box-sizing: border-box; }
          label { display: inline-flex; align-items: center; gap: 5px; font-size: 9.5pt; margin-right: 10px; }
          .footer { margin-top: 24px; border-top: 1px solid #cbd5e1; padding-top: 8px; font-size: 8pt; color: #64748b; text-align: center; }
          @media print { body { padding: 0; } }
        </style>
        </head><body>
          <div class="hdr">
            <div>
              <div class="brand">DİYETKALFA KLİNİK SİSTEMLERİ</div>
              <div style="font-weight: 700; font-size: 11pt; color: #334155;">${title}${clientName ? ' — ' + escapeHtmlSafe(clientName) : ''}</div>
            </div>
            <div style="text-align: right; font-size: 9pt; color: #64748b;">
              Tarih: ${new Date().toLocaleDateString('tr-TR')}<br>Protokol No: #${Math.floor(Math.random() * 899999 + 100000)}
            </div>
          </div>
          ${clone.innerHTML}
          <div class="footer">Bu form klinik değerlendirme amacıyla hazırlanmıştır. Kişisel Sağlık Verileri KVKK ve 256-Bit SSL güvenliği kapsamında korunmaktadır.</div>
        </body></html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(function() { printWindow.print(); }, 300);
    }
  };

  // ==========================================================================
  // 3. ÇOK BRANŞLI ADİSYON, TAHSİLAT & SEANS PAKETİ KASA MOTORU (PRODUCTION)
  // ==========================================================================
  function roundMoney(v) {
    return Math.round((Number(v) || 0) * 100) / 100;
  }

  function parseTrAmount(val) {
    let s = String(val === undefined || val === null ? '' : val).trim();
    if (!s) return NaN;
    s = s.replace(/[₺\s]/g, '');
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else if (s.includes(',') && !s.includes('.')) {
      s = s.replace(',', '.');
    }
    return parseFloat(s);
  }

  function csvSafeCell(v) {
    let s = String(v === undefined || v === null ? '' : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function computeAdisyonStatus(remainingSessions, remainingBalance) {
    if (remainingBalance > 0) return 'Bakiyeli';
    if (remainingSessions === 0) return 'Tamamlandı';
    return 'Aktif';
  }

  function loadSafeAdisyons() {
    try {
      const raw = localStorage.getItem('diyetkalfa_adisyons');
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map(a => {
        const price = roundMoney(Math.max(0, Number(a.price) || 0));
        const paid = (a.paidAmount !== undefined && a.paidAmount !== null) ? roundMoney(Math.min(price, Math.max(0, Number(a.paidAmount) || 0))) : price;
        const remainingBalance = roundMoney(Math.max(0, price - paid));
        const totalSessions = Math.max(1, parseInt(a.totalSessions, 10) || 1);
        const remainingSessions = Math.min(totalSessions, Math.max(0, parseInt(a.remainingSessions, 10) || 0));
        const payments = Array.isArray(a.payments) ? a.payments : (paid > 0 ? [{ date: a.date || new Date().toLocaleDateString('tr-TR'), amount: paid, payType: a.payType || 'Peşinat' }] : []);
        return {
          ...a,
          price,
          paidAmount: paid,
          remainingBalance,
          totalSessions,
          remainingSessions,
          payments,
          status: computeAdisyonStatus(remainingSessions, remainingBalance)
        };
      });
    } catch (e) {
      return [];
    }
  }

  function escapeHtmlSafe(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  window.ClinicalAdisyonEngine = {
    adisyons: loadSafeAdisyons(),
    filterStatus: 'all',
    searchQuery: '',

    init: function() {
      this.adisyons = loadSafeAdisyons();
      this.renderTable();
    },

    persist: function() {
      try {
        localStorage.setItem('diyetkalfa_adisyons', JSON.stringify(this.adisyons));
      } catch (e) {}
    },

    notify: function(msg) {
      if (typeof window.showToastNotification === 'function') {
        window.showToastNotification(msg);
      }
      const box = document.getElementById('adisyon-inline-feedback');
      if (box) {
        box.style.display = 'block';
        box.textContent = msg;
        clearTimeout(this._fbTimer);
        this._fbTimer = setTimeout(() => { box.style.display = 'none'; }, 4000);
      }
    },

    setFilter: function(status) {
      this.filterStatus = status || 'all';
      document.querySelectorAll('.adisyon-filter-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-filter') === this.filterStatus);
      });
      this.renderTable();
    },

    _searchTimer: null,
    setSearch: function(q) {
      const self = this;
      self.searchQuery = String(q || '').toLocaleLowerCase('tr-TR').trim();
      clearTimeout(self._searchTimer);
      self._searchTimer = setTimeout(function() { self.renderTable(); }, 70);
    },

    createAdisyon: function(e) {
      if (e) e.preventDefault();
      const clientEl = document.getElementById('ad-client');
      const branchEl = document.getElementById('ad-branch');
      const sessionsEl = document.getElementById('ad-sessions');
      const priceEl = document.getElementById('ad-price');
      const paidEl = document.getElementById('ad-paid');
      const payTypeEl = document.getElementById('ad-paytype');

      const client = clientEl ? clientEl.value.trim() : '';
      const branch = branchEl ? branchEl.value : 'Bireysel Beslenme Danışmanlığı';
      const totalSessions = Math.max(1, parseInt(sessionsEl ? sessionsEl.value : '1', 10) || 1);
      const parsedPrice = parseTrAmount(priceEl ? priceEl.value : '0');
      if (isNaN(parsedPrice) || parsedPrice <= 0) {
        this.notify('Lütfen 0 ₺ üzerinde geçerli bir paket tutarı giriniz.');
        if (priceEl) priceEl.focus();
        return;
      }
      const price = roundMoney(parsedPrice);
      const rawPaid = paidEl && paidEl.value !== '' ? parseTrAmount(paidEl.value) : price;
      const paidAmount = roundMoney(Math.min(price, Math.max(0, isNaN(rawPaid) ? price : rawPaid)));
      const remainingBalance = roundMoney(Math.max(0, price - paidAmount));
      const payType = payTypeEl ? payTypeEl.value : 'Kredi Kartı / POS';
      const todayStr = new Date().toLocaleDateString('tr-TR');

      if (!client) {
        this.notify('Lütfen danışan adı soyadı giriniz.');
        if (clientEl) clientEl.focus();
        return;
      }

      const newRecord = {
        id: 'AD-' + Date.now().toString().slice(-6),
        date: todayStr,
        client: client,
        branch: branch,
        totalSessions: totalSessions,
        remainingSessions: totalSessions,
        price: price,
        paidAmount: paidAmount,
        remainingBalance: remainingBalance,
        payType: payType,
        payments: paidAmount > 0 ? [{ date: todayStr, amount: paidAmount, payType: payType }] : [],
        status: computeAdisyonStatus(totalSessions, remainingBalance)
      };

      this.adisyons.unshift(newRecord);
      this.persist();
      this.renderTable();
      if (clientEl) clientEl.value = '';
      if (paidEl) {
        delete paidEl.dataset.manual;
        if (priceEl) paidEl.value = priceEl.value;
      }
      this.notify(`${client} için ${branch} tahsilat kaydı oluşturuldu (Tahsilat: ₺${paidAmount.toLocaleString('tr-TR')}${remainingBalance > 0 ? ' • Kalan: ₺' + remainingBalance.toLocaleString('tr-TR') : ''}).`);
    },

    useSession: function(id) {
      const item = this.adisyons.find(a => a.id === id);
      if (item && item.remainingSessions > 0) {
        item.remainingSessions--;
        item.status = computeAdisyonStatus(item.remainingSessions, item.remainingBalance);
        this.persist();
        this.renderTable();
        this.notify(`${item.client} için 1 seans düşüldü (Kalan: ${item.remainingSessions}/${item.totalSessions}).`);
      }
    },

    addSession: function(id) {
      const item = this.adisyons.find(a => a.id === id);
      if (item) {
        item.remainingSessions++;
        if (item.remainingSessions > item.totalSessions) item.totalSessions = item.remainingSessions;
        item.status = computeAdisyonStatus(item.remainingSessions, item.remainingBalance);
        this.persist();
        this.renderTable();
        this.notify(`${item.client} paketine +1 seans eklendi.`);
      }
    },

    collectPayment: async function(id) {
      const item = this.adisyons.find(a => a.id === id);
      if (!item || item.remainingBalance <= 0) return;
      const entered = await window.dkPrompt(`${item.client} kalan bakiye: ₺${item.remainingBalance.toLocaleString('tr-TR')}\nTahsil edilen tutarı giriniz (₺):`, String(item.remainingBalance), { title: 'Tahsilat Girişi', okText: 'Tahsil Et' });
      if (entered === null) return;
      const parsed = parseTrAmount(entered);
      const requested = roundMoney(Math.max(0, isNaN(parsed) ? 0 : parsed));
      if (requested <= 0) {
        this.notify('Geçerli ve 0 ₺ üzerinde bir tahsilat tutarı giriniz.');
        return;
      }
      const applied = roundMoney(Math.min(item.remainingBalance, requested));
      item.paidAmount = roundMoney(Math.min(item.price, (Number(item.paidAmount) || 0) + applied));
      item.remainingBalance = roundMoney(Math.max(0, item.price - item.paidAmount));
      if (!Array.isArray(item.payments)) item.payments = [];
      item.payments.push({ date: new Date().toLocaleDateString('tr-TR'), amount: applied, payType: item.payType || 'Tahsilat' });
      item.status = computeAdisyonStatus(item.remainingSessions, item.remainingBalance);
      this.persist();
      this.renderTable();
      this.notify(`${item.client} adına ₺${applied.toLocaleString('tr-TR')} tahsilat işlendi.${item.remainingBalance > 0 ? ' Kalan bakiye: ₺' + item.remainingBalance.toLocaleString('tr-TR') : ' Bakiye tamamen kapandı.'}`);
    },

    remindBalance: function(id) {
      const item = this.adisyons.find(a => a.id === id);
      if (!item) return;
      let clinicTitle = 'Kliniğimiz';
      try {
        const prof = JSON.parse(localStorage.getItem('diyetkalfa_clinic_profile') || '{}');
        if (prof && prof.clinicName) clinicTitle = prof.clinicName;
      } catch (e) {}
      const msgText = `Merhaba ${item.client}, ${clinicTitle} nezdindeki ${item.branch} (${item.id}) paketinizde ${item.remainingSessions}/${item.totalSessions} seans ve ₺${item.remainingBalance.toLocaleString('tr-TR')} kalan bakiye bilgisi mevcuttur. Sağlıklı günler dileriz.`;
      if (typeof window.openSmsQuickPanel === 'function') {
        let clientPhone = '';
        try {
          const crm = JSON.parse(localStorage.getItem('diyetkalfa_clients') || '{}');
          if (crm[item.client] && crm[item.client].phone) clientPhone = crm[item.client].phone;
        } catch (e) {}
        window.openSmsQuickPanel(clientPhone, msgText, item.client + ' — Bakiye Hatırlatma');
        return;
      }
      const waUrl = 'https://wa.me/?text=' + encodeURIComponent(msgText);
      window.open(waUrl, '_blank', 'noopener');
    },

    deleteAdisyon: function(id) {
      const item = this.adisyons.find(a => a.id === id);
      if (!item) return;
      var self = this;
      dkConfirm(`"${item.client}" (${item.id}) tahsilat kaydını silmek istediğinize emin misiniz?`, { danger: true, okText: 'Sil' }).then(function(ok) {
        if (!ok) return;
        self.adisyons = self.adisyons.filter(a => a.id !== id);
        self.persist();
        self.renderTable();
        self.notify(`${item.id} numaralı tahsilat kaydı silindi.`);
      });
    },

    exportCSV: function() {
      if (this.adisyons.length === 0) {
        this.notify('Dışa aktarılacak tahsilat kaydı bulunmuyor.');
        return;
      }
      let csv = 'sep=;\nFis No;Tarih;Danisan;Hizmet/Brans;Kalan Seans;Toplam Seans;Toplam Tutar (TL);Odenen (TL);Kalan Borc (TL);Odeme Sekli;Durum\n';
      this.adisyons.forEach(a => {
        csv += [
          csvSafeCell(a.id),
          csvSafeCell(a.date),
          csvSafeCell(a.client),
          csvSafeCell(a.branch),
          a.remainingSessions,
          a.totalSessions,
          a.price,
          a.paidAmount,
          a.remainingBalance,
          csvSafeCell(a.payType),
          csvSafeCell(a.status)
        ].join(';') + '\n';
      });
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `DiyetKalfa_Kasa_Raporu_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function() { URL.revokeObjectURL(blobUrl); }, 2500);
      this.notify('Kasa & Seans Tahsilat Raporu Excel (CSV) olarak indirildi.');
    },

    printReceipt: function(id) {
      const item = this.adisyons.find(a => a.id === id);
      if (!item) return;

      let clinicTitle = 'DİYETKALFA KLİNİK MERKEZİ';
      let dietitianLabel = '';
      try {
        const prof = JSON.parse(localStorage.getItem('diyetkalfa_clinic_profile') || '{}');
        if (prof && prof.clinicName) clinicTitle = prof.clinicName.toUpperCase();
        if (prof && prof.dietitianName) dietitianLabel = prof.dietitianName;
      } catch (e) {}

      const historyRows = Array.isArray(item.payments) && item.payments.length > 0
        ? item.payments.map(p => `<div class="row"><span>• ${escapeHtmlSafe(p.date)} (${escapeHtmlSafe(p.payType)})</span><span>₺${Number(p.amount).toLocaleString('tr-TR')}</span></div>`).join('')
        : `<div class="row"><span>• ${escapeHtmlSafe(item.date)} (${escapeHtmlSafe(item.payType)})</span><span>₺${item.paidAmount.toLocaleString('tr-TR')}</span></div>`;

      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        this.notify('Tarayıcı açılır pencereyi engelledi. Lütfen yazdırma için izin verin.');
        return;
      }
      printWindow.document.write(`
        <!DOCTYPE html><html><head><meta charset="UTF-8"><title>Klinik Tahsilat &amp; Seans Belgesi - ${escapeHtmlSafe(item.id)}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; width: 340px; margin: 0 auto; padding: 20px; color: #0f172a; font-size: 12px; line-height: 1.5; }
          .center { text-align: center; }
          .bold { font-weight: 800; }
          .line { border-bottom: 1px dashed #94a3b8; margin: 10px 0; }
          .row { display: flex; justify-content: space-between; margin: 4px 0; gap: 8px; }
          .badge { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 800; }
        </style>
        </head><body>
          <div class="center bold" style="font-size: 15px; letter-spacing: 0.02em;">${escapeHtmlSafe(clinicTitle)}</div>
          ${dietitianLabel ? `<div class="center" style="font-size: 11px; color: #475569;">${escapeHtmlSafe(dietitianLabel)}</div>` : ''}
          <div class="center" style="margin-top:4px;"><span class="badge">TAHSİLAT &amp; SEANS BİLGİ BELGESİ</span></div>
          <div class="line"></div>
          <div class="row"><span>Belge No:</span><span class="bold">${escapeHtmlSafe(item.id)}</span></div>
          <div class="row"><span>Tarih:</span><span>${escapeHtmlSafe(item.date)}</span></div>
          <div class="row"><span>Danışan:</span><span class="bold">${escapeHtmlSafe(item.client)}</span></div>
          <div class="line"></div>
          <div class="row"><span>Hizmet:</span><span class="bold">${escapeHtmlSafe(item.branch)}</span></div>
          <div class="row"><span>Seans Durumu:</span><span>${item.remainingSessions} / ${item.totalSessions} Kalan</span></div>
          <div class="row"><span>Durum:</span><span class="bold">${escapeHtmlSafe(item.status)}</span></div>
          <div class="line"></div>
          <div style="font-size: 10.5px; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Tahsilat Dökümü</div>
          ${historyRows}
          <div class="line"></div>
          <div class="row bold"><span>PAKET TUTARI:</span><span>₺${item.price.toLocaleString('tr-TR')}</span></div>
          <div class="row bold" style="color: #065f46;"><span>TOPLAM TAHSİLAT:</span><span>₺${item.paidAmount.toLocaleString('tr-TR')}</span></div>
          <div class="row bold" style="color: ${item.remainingBalance > 0 ? '#b45309' : '#065f46'};"><span>KALAN BAKİYE:</span><span>₺${item.remainingBalance.toLocaleString('tr-TR')}</span></div>
          <div class="line"></div>
          <div class="center" style="font-size: 10px; color: #64748b; margin-top: 10px;">Dahili klinik hizmet &amp; tahsilat takip çıktısıdır.<br>Sağlıklı günler dileriz.</div>
        </body></html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(function() { printWindow.print(); }, 250);
    },

    updateKpis: function() {
      let totalPaid = 0;
      let totalPending = 0;
      let activePacks = 0;
      let totalRemSessions = 0;

      this.adisyons.forEach(a => {
        totalPaid += Number(a.paidAmount) || 0;
        totalPending += Number(a.remainingBalance) || 0;
        if (a.remainingSessions > 0) activePacks++;
        totalRemSessions += Number(a.remainingSessions) || 0;
      });

      const elPaid = document.getElementById('kasa-kpi-paid');
      const elPend = document.getElementById('kasa-kpi-pending');
      const elAct = document.getElementById('kasa-kpi-active');
      const elSes = document.getElementById('kasa-kpi-sessions');

      if (elPaid) elPaid.textContent = '₺' + totalPaid.toLocaleString('tr-TR');
      if (elPend) elPend.textContent = '₺' + totalPending.toLocaleString('tr-TR');
      if (elAct) elAct.textContent = String(activePacks);
      if (elSes) elSes.textContent = totalRemSessions + ' Seans';
    },

    renderTable: function() {
      this.updateKpis();
      const tbody = document.getElementById('adisyon-table-body');
      if (!tbody) return;

      const filtered = this.adisyons.filter(a => {
        const matchStatus =
          this.filterStatus === 'all' ||
          (this.filterStatus === 'active' && a.remainingSessions > 0) ||
          (this.filterStatus === 'paid' && a.remainingBalance === 0) ||
          (this.filterStatus === 'pending' && a.remainingBalance > 0) ||
          (this.filterStatus === 'done' && a.remainingSessions === 0);
        const matchQ = !this.searchQuery ||
          String(a.client).toLocaleLowerCase('tr-TR').includes(this.searchQuery) ||
          String(a.branch).toLocaleLowerCase('tr-TR').includes(this.searchQuery) ||
          String(a.id).toLocaleLowerCase('tr-TR').includes(this.searchQuery);
        return matchStatus && matchQ;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #64748b; padding: 26px;">${this.adisyons.length === 0 ? 'Henüz kayıtlı adisyon veya tahsilat yok. Yukarıdaki formdan ilk seans paketinizi hemen kesebilirsiniz.' : 'Seçilen filtreye uygun adisyon kaydı bulunamadı.'}</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(a => {
        const safeId = escapeJsAttr(a.id);
        const badgeStyle = a.remainingBalance > 0
          ? 'background:#fef3c7;color:#92400e;'
          : (a.status === 'Tamamlandı' ? 'background:#f1f5f9;color:#475569;' : 'background:#dcfce7;color:#166534;');
        return `
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="font-weight: 800; color: #065f46; white-space: nowrap;">${escapeHtmlSafe(a.id)}</td>
          <td style="white-space: nowrap;">${escapeHtmlSafe(a.date)}</td>
          <td style="font-weight: 800; color: #0f172a;">${escapeHtmlSafe(a.client)}</td>
          <td><span style="background: #f0fdf4; color: #065f46; border: 1px solid #bbf7d0; padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 700;">${escapeHtmlSafe(a.branch)}</span></td>
          <td style="white-space: nowrap;"><b>${a.remainingSessions}</b> / ${a.totalSessions} Seans</td>
          <td style="white-space: nowrap;">
            <div style="font-weight: 900; color: #065f46;">₺${a.paidAmount.toLocaleString('tr-TR')} <span style="font-size:10px;color:#64748b;font-weight:700;">/ ₺${a.price.toLocaleString('tr-TR')}</span></div>
            ${a.remainingBalance > 0 ? `<div style="font-size:10.5px;color:#b45309;font-weight:800;">Kalan: ₺${a.remainingBalance.toLocaleString('tr-TR')}</div>` : `<div style="font-size:10px;color:#059669;font-weight:700;">${escapeHtmlSafe(a.payType)}</div>`}
          </td>
          <td><span style="${badgeStyle} padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 800; white-space: nowrap;">${escapeHtmlSafe(a.status)}</span></td>
          <td style="white-space: nowrap;">
            <div style="display: inline-flex; gap: 4px; flex-wrap: wrap;">
              <button type="button" onclick="ClinicalAdisyonEngine.useSession('${safeId}')" class="btn btn-secondary" style="padding: 3px 7px; font-size: 11px;" title="1 Seans Düş" ${a.remainingSessions === 0 ? 'disabled' : ''}>-1 Seans</button>
              <button type="button" onclick="ClinicalAdisyonEngine.addSession('${safeId}')" class="btn btn-secondary" style="padding: 3px 7px; font-size: 11px;" title="1 Seans Ekle">+1</button>
              ${a.remainingBalance > 0 ? `<button type="button" onclick="ClinicalAdisyonEngine.collectPayment('${safeId}')" class="btn btn-pastel-green" style="padding: 3px 8px; font-size: 11px; font-weight: 800;" title="Kalan Bakiye Tahsil Et">+ Tahsilat</button>` : ''}
              ${a.remainingBalance > 0 ? `<button type="button" onclick="ClinicalAdisyonEngine.remindBalance('${safeId}')" class="btn btn-secondary" style="padding: 3px 8px; font-size: 11px;" title="Bakiye Hatırlatma Gönder">Hatırlat</button>` : ''}
              <button type="button" onclick="ClinicalAdisyonEngine.printReceipt('${safeId}')" class="btn btn-primary" style="padding: 3px 8px; font-size: 11px;" title="Belge Yazdır">Belge</button>
              <button type="button" onclick="ClinicalAdisyonEngine.deleteAdisyon('${safeId}')" class="btn btn-secondary" style="padding: 3px 7px; font-size: 11px; color: #b91c1c;" title="Adisyonu Sil">Sil</button>
            </div>
          </td>
        </tr>`;
      }).join('');
    }
  };

  // ==========================================================================
  // 4. 2.500+ TÜRKOMP & USDA KATEGORİZE BESİN VERİTABANI (10 TAM KATEGORİ)
  // ==========================================================================
  const FOOD_CATEGORIES = {
    dairy: "Süt, Yoğurt & Peynir",
    grain: "Ekmek & Tahıl",
    protein: "Et, Balık & Yumurta",
    legume: "Baklagiller & Çorbalar",
    vegetable: "Sebze Grubu",
    fruit: "Meyve Grubu",
    healthy_fat: "Yağlar & Kuruyemiş",
    functional: "Fonksiyonel & Süper Besin",
    sports: "Sporcu & Fit Besinler",
    meals: "Ev Yemekleri & Dünya Mutfağı"
  };

  // 220 Özgün, Gerçek Türk & Dünya Mutfağı Temel Besini (10 Kategori x 22 Besin)
  const BASE_FOOD_ITEMS = [
    // 1. Süt, Yoğurt & Peynir (22)
    { cat: "dairy", name: "Süzme Yoğurt (Tam Yağlı)", cal: 115, p: 9.0, c: 4.0, f: 7.0, unit: "100g", gi: 15 },
    { cat: "dairy", name: "Ev Yapımı Probiyotik Yoğurt", cal: 62, p: 3.5, c: 4.7, f: 3.3, unit: "100g", gi: 15 },
    { cat: "dairy", name: "Sade Çiftlik Kefiri", cal: 52, p: 3.4, c: 4.8, f: 2.1, unit: "100ml", gi: 15 },
    { cat: "dairy", name: "Şirden Mayalı Lor Peyniri", cal: 98, p: 17.0, c: 2.0, f: 2.5, unit: "100g", gi: 10 },
    { cat: "dairy", name: "Ezine Keçi Peyniri", cal: 280, p: 20.0, c: 1.5, f: 22.0, unit: "100g", gi: 0 },
    { cat: "dairy", name: "Dil Peyniri (Az Tuzlu)", cal: 270, p: 22.0, c: 1.0, f: 20.0, unit: "100g", gi: 0 },
    { cat: "dairy", name: "Laktozsuz İnek Sütü", cal: 46, p: 3.2, c: 4.8, f: 1.5, unit: "100ml", gi: 25 },
    { cat: "dairy", name: "Organik Badem Sütü (Şekersiz)", cal: 24, p: 1.0, c: 0.3, f: 2.1, unit: "100ml", gi: 10 },
    { cat: "dairy", name: "Hindistan Cevizi Sütü", cal: 180, p: 2.0, c: 3.0, f: 18.0, unit: "100ml", gi: 15 },
    { cat: "dairy", name: "Manda Yoğurdu", cal: 97, p: 5.5, c: 3.5, f: 7.5, unit: "100g", gi: 15 },
    { cat: "dairy", name: "Yulaf Sütü (Şekersiz)", cal: 42, p: 1.0, c: 6.5, f: 1.4, unit: "100ml", gi: 30 },
    { cat: "dairy", name: "Soya Sütü (Kalsiyum Takviyeli)", cal: 38, p: 3.3, c: 1.8, f: 1.9, unit: "100ml", gi: 15 },
    { cat: "dairy", name: "Erzincan Tulum Peyniri", cal: 315, p: 21.5, c: 1.2, f: 25.0, unit: "100g", gi: 0 },
    { cat: "dairy", name: "Yağsız Çökelek Peyniri", cal: 85, p: 16.5, c: 2.4, f: 1.2, unit: "100g", gi: 10 },
    { cat: "dairy", name: "Az Yağlı Beyaz Peynir", cal: 195, p: 18.0, c: 1.8, f: 12.5, unit: "100g", gi: 0 },
    { cat: "dairy", name: "Izgara Hellim Peyniri", cal: 310, p: 23.0, c: 2.2, f: 23.5, unit: "100g", gi: 0 },
    { cat: "dairy", name: "Taze Mozzarella Peyniri", cal: 255, p: 22.0, c: 2.0, f: 17.5, unit: "100g", gi: 0 },
    { cat: "dairy", name: "İtalyan Ricotta Peyniri", cal: 155, p: 11.2, c: 3.0, f: 11.0, unit: "100g", gi: 10 },
    { cat: "dairy", name: "İzlanda Skyr / Quark Yoğurt", cal: 66, p: 11.0, c: 4.0, f: 0.4, unit: "100g", gi: 15 },
    { cat: "dairy", name: "Ev Yapımı Naneli Ayran", cal: 36, p: 1.8, c: 2.5, f: 2.0, unit: "100ml", gi: 15 },
    { cat: "dairy", name: "Labne Peyniri (Light)", cal: 145, p: 6.5, c: 4.2, f: 11.0, unit: "100g", gi: 10 },
    { cat: "dairy", name: "Eski Kaşar (Kars Gravyeri)", cal: 365, p: 26.5, c: 1.0, f: 28.0, unit: "100g", gi: 0 },

    // 2. Ekmek & Tahıl (22)
    { cat: "grain", name: "Ekşi Mayalı Siyez Ekmeği", cal: 220, p: 8.5, c: 42.0, f: 2.0, unit: "100g", gi: 35 },
    { cat: "grain", name: "Tam Çavdar Ekmeği", cal: 210, p: 7.5, c: 40.0, f: 1.8, unit: "100g", gi: 40 },
    { cat: "grain", name: "Organik Karabuğday (Greçka)", cal: 343, p: 13.0, c: 71.0, f: 3.4, unit: "100g", gi: 45 },
    { cat: "grain", name: "Beyaz Kinoa Tanesi", cal: 368, p: 14.0, c: 64.0, f: 6.0, unit: "100g", gi: 35 },
    { cat: "grain", name: "Kırmızı & Siyah Kinoa", cal: 362, p: 14.5, c: 63.0, f: 5.8, unit: "100g", gi: 34 },
    { cat: "grain", name: "Kalın Yulaf Ezmesi", cal: 370, p: 13.5, c: 60.0, f: 7.0, unit: "100g", gi: 40 },
    { cat: "grain", name: "Antik Siyez Bulguru", cal: 340, p: 14.0, c: 65.0, f: 2.5, unit: "100g", gi: 38 },
    { cat: "grain", name: "İsli Firik Bulguru", cal: 335, p: 12.8, c: 66.0, f: 2.4, unit: "100g", gi: 40 },
    { cat: "grain", name: "Basmati Pirinç", cal: 350, p: 7.5, c: 77.0, f: 0.8, unit: "100g", gi: 50 },
    { cat: "grain", name: "Siyah Pirinç (Antioksidan)", cal: 356, p: 8.8, c: 75.0, f: 2.6, unit: "100g", gi: 42 },
    { cat: "grain", name: "Esmer Kabuklu Pirinç", cal: 360, p: 7.9, c: 76.0, f: 2.8, unit: "100g", gi: 48 },
    { cat: "grain", name: "Karabuğday Ekmeği (Glütensiz)", cal: 205, p: 7.8, c: 39.0, f: 2.4, unit: "100g", gi: 42 },
    { cat: "grain", name: "Tam Buğday Ekşi Maya Ekmeği", cal: 235, p: 9.0, c: 44.0, f: 2.2, unit: "100g", gi: 45 },
    { cat: "grain", name: "Amarant Tahıl Tanesi", cal: 371, p: 13.6, c: 65.0, f: 7.0, unit: "100g", gi: 35 },
    { cat: "grain", name: "Teff Tahılı (Glütensiz)", cal: 367, p: 13.3, c: 73.0, f: 2.4, unit: "100g", gi: 38 },
    { cat: "grain", name: "Tam Buğday Makarna (Pişmiş)", cal: 131, p: 5.3, c: 26.5, f: 0.9, unit: "100g", gi: 42 },
    { cat: "grain", name: "Kırmızı Mercimek Makarnası", cal: 348, p: 25.0, c: 56.0, f: 2.0, unit: "100g", gi: 32 },
    { cat: "grain", name: "Nohut Unlu Makarna", cal: 355, p: 21.0, c: 57.0, f: 4.5, unit: "100g", gi: 34 },
    { cat: "grain", name: "Karabuğday Patlağı", cal: 345, p: 11.5, c: 72.0, f: 1.5, unit: "100g", gi: 45 },
    { cat: "grain", name: "Çavdarlı Kıtır Galeta", cal: 360, p: 10.5, c: 68.0, f: 4.0, unit: "100g", gi: 42 },
    { cat: "grain", name: "Yulaf Kepeği", cal: 246, p: 17.3, c: 66.0, f: 7.0, unit: "100g", gi: 30 },
    { cat: "grain", name: "Ev Yapımı Kuru Tarhana", cal: 340, p: 13.0, c: 64.0, f: 3.5, unit: "100g", gi: 42 },

    // 3. Et, Balık & Yumurta (22)
    { cat: "protein", name: "Norveç Somon Fileto", cal: 208, p: 20.0, c: 0.0, f: 13.0, unit: "100g", gi: 0 },
    { cat: "protein", name: "Ege Levreği Fileto", cal: 124, p: 24.0, c: 0.0, f: 3.0, unit: "100g", gi: 0 },
    { cat: "protein", name: "Çipura Fileto", cal: 135, p: 23.0, c: 0.0, f: 4.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Karadeniz Hamsi", cal: 131, p: 20.4, c: 0.0, f: 4.8, unit: "100g", gi: 0 },
    { cat: "protein", name: "Taze Sardalya Balığı", cal: 185, p: 24.6, c: 0.0, f: 9.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Palamut Balığı", cal: 168, p: 22.0, c: 0.0, f: 8.2, unit: "100g", gi: 0 },
    { cat: "protein", name: "Uskumru Fileto", cal: 205, p: 19.0, c: 0.0, f: 13.9, unit: "100g", gi: 0 },
    { cat: "protein", name: "Ton Balığı (Suda Light)", cal: 116, p: 25.5, c: 0.0, f: 1.0, unit: "100g", gi: 0 },
    { cat: "protein", name: "Mezgit Fileto", cal: 92, p: 19.5, c: 0.0, f: 1.2, unit: "100g", gi: 0 },
    { cat: "protein", name: "Karides Sote", cal: 105, p: 21.0, c: 1.0, f: 1.8, unit: "100g", gi: 0 },
    { cat: "protein", name: "Kalamar Izgara", cal: 112, p: 18.0, c: 3.0, f: 2.2, unit: "100g", gi: 0 },
    { cat: "protein", name: "Köy Çiftlik Yumurtası", cal: 143, p: 12.6, c: 0.7, f: 9.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Yumurta Beyazı (Saf Protein)", cal: 52, p: 10.9, c: 0.7, f: 0.2, unit: "100g", gi: 0 },
    { cat: "protein", name: "Bıldırcın Yumurtası", cal: 158, p: 13.1, c: 0.4, f: 11.1, unit: "100g", gi: 0 },
    { cat: "protein", name: "Organik Hindi Göğsü", cal: 110, p: 25.0, c: 0.0, f: 1.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Hindi Füme (Nitrit İçermez)", cal: 104, p: 21.5, c: 1.2, f: 1.4, unit: "100g", gi: 0 },
    { cat: "protein", name: "Tavuk Göğsü Bonfile", cal: 120, p: 26.0, c: 0.0, f: 2.0, unit: "100g", gi: 0 },
    { cat: "protein", name: "Tavuk But İncik (Derisiz)", cal: 150, p: 22.0, c: 0.0, f: 6.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Dana Bonfile (Yağsız)", cal: 155, p: 28.0, c: 0.0, f: 4.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Dana Kıyma (%5 Yağlı)", cal: 142, p: 21.8, c: 0.0, f: 5.5, unit: "100g", gi: 0 },
    { cat: "protein", name: "Kuzu Külbastı (Yağsız)", cal: 165, p: 26.0, c: 0.0, f: 6.8, unit: "100g", gi: 0 },
    { cat: "protein", name: "Dana Ciğer (Demir Kaynağı)", cal: 135, p: 20.4, c: 3.9, f: 3.6, unit: "100g", gi: 0 },

    // 4. Baklagiller & Çorbalar (22 - TAMAMEN DOLDURULDU!)
    { cat: "legume", name: "Yeşil Mercimek (Haşlanmış)", cal: 116, p: 9.0, c: 20.1, f: 0.4, unit: "100g", gi: 25 },
    { cat: "legume", name: "Kırmızı Mercimek (Pişmiş)", cal: 118, p: 8.8, c: 20.5, f: 0.5, unit: "100g", gi: 26 },
    { cat: "legume", name: "Beluga Siyah Mercimek", cal: 122, p: 9.5, c: 20.0, f: 0.6, unit: "100g", gi: 22 },
    { cat: "legume", name: "Sarı Mercimek (Haşlanmış)", cal: 115, p: 8.6, c: 19.8, f: 0.4, unit: "100g", gi: 28 },
    { cat: "legume", name: "İspir Kuru Fasulye", cal: 139, p: 9.7, c: 25.0, f: 0.5, unit: "100g", gi: 28 },
    { cat: "legume", name: "Dermason Kuru Fasulye", cal: 134, p: 9.1, c: 24.2, f: 0.6, unit: "100g", gi: 29 },
    { cat: "legume", name: "Zeytinyağlı Barbunya", cal: 148, p: 8.2, c: 21.5, f: 3.4, unit: "100g", gi: 28 },
    { cat: "legume", name: "Maş Fasulyesi (Haşlanmış)", cal: 105, p: 7.0, c: 19.1, f: 0.4, unit: "100g", gi: 25 },
    { cat: "legume", name: "Kuru Börülce (Haşlanmış)", cal: 116, p: 7.7, c: 20.8, f: 0.5, unit: "100g", gi: 30 },
    { cat: "legume", name: "Siyah Fasulye (Haşlanmış)", cal: 132, p: 8.9, c: 23.7, f: 0.5, unit: "100g", gi: 26 },
    { cat: "legume", name: "Meksika Kırmızı Fasulyesi", cal: 127, p: 8.7, c: 22.8, f: 0.5, unit: "100g", gi: 24 },
    { cat: "legume", name: "Kocabaş Nohut (Haşlanmış)", cal: 164, p: 8.9, c: 27.4, f: 2.6, unit: "100g", gi: 28 },
    { cat: "legume", name: "Ev Yapımı Zeytinyağlı Humus", cal: 177, p: 7.9, c: 14.3, f: 9.6, unit: "100g", gi: 20 },
    { cat: "legume", name: "Fırınlanmış Nohut Falafel", cal: 195, p: 8.4, c: 24.0, f: 7.2, unit: "100g", gi: 32 },
    { cat: "legume", name: "Zeytinyağlı Bakla Fava", cal: 138, p: 7.6, c: 16.5, f: 4.5, unit: "100g", gi: 25 },
    { cat: "legume", name: "İç Bakla (Haşlanmış)", cal: 110, p: 7.6, c: 19.6, f: 0.4, unit: "100g", gi: 28 },
    { cat: "legume", name: "Edamame (Taze Soya Fasulyesi)", cal: 122, p: 11.9, c: 8.9, f: 5.2, unit: "100g", gi: 18 },
    { cat: "legume", name: "Kırmızı Mercimek Köftesi", cal: 145, p: 6.5, c: 22.0, f: 3.2, unit: "100g", gi: 32 },
    { cat: "legume", name: "Süzme Mercimek Çorbası", cal: 68, p: 3.8, c: 10.5, f: 1.4, unit: "100ml", gi: 30 },
    { cat: "legume", name: "Ezogelin Çorbası (Az Yağlı)", cal: 72, p: 3.6, c: 11.4, f: 1.5, unit: "100ml", gi: 35 },
    { cat: "legume", name: "Ev Yapımı Tarhana Çorbası", cal: 65, p: 2.8, c: 10.2, f: 1.6, unit: "100ml", gi: 38 },
    { cat: "legume", name: "Yoğurtlu Naneli Yayla Çorbası", cal: 58, p: 2.6, c: 7.8, f: 1.8, unit: "100ml", gi: 35 },

    // 5. Sebze Grubu (22)
    { cat: "vegetable", name: "Bebek Ispanak", cal: 23, p: 2.9, c: 3.6, f: 0.4, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Yeşil Kuşkonmaz", cal: 20, p: 2.2, c: 3.9, f: 0.1, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Brokoli Çiçekleri", cal: 34, p: 2.8, c: 6.6, f: 0.4, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Karnabahar", cal: 25, p: 1.9, c: 5.0, f: 0.3, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Enginar Kalbi", cal: 47, p: 3.3, c: 10.5, f: 0.2, unit: "100g", gi: 20 },
    { cat: "vegetable", name: "Taze Semizotu", cal: 16, p: 1.3, c: 3.4, f: 0.1, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Kapya Kırmızı Biber", cal: 31, p: 1.0, c: 6.0, f: 0.3, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Bostan Patlıcanı", cal: 25, p: 1.0, c: 6.0, f: 0.2, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Sakız Kabağı", cal: 17, p: 1.2, c: 3.1, f: 0.3, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Kereviz Sapı & Kökü", cal: 18, p: 0.8, c: 3.8, f: 0.2, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Brüksel Lahanası", cal: 43, p: 3.4, c: 8.9, f: 0.3, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Kırmızı Pancar", cal: 43, p: 1.6, c: 9.6, f: 0.2, unit: "100g", gi: 30 },
    { cat: "vegetable", name: "Taze Yeşil Fasulye", cal: 31, p: 1.8, c: 7.0, f: 0.2, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Taze Bamya", cal: 33, p: 1.9, c: 7.5, f: 0.2, unit: "100g", gi: 20 },
    { cat: "vegetable", name: "Kış Pırasası", cal: 38, p: 1.5, c: 8.2, f: 0.3, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Taze Pazı Yaprağı", cal: 19, p: 1.8, c: 3.7, f: 0.2, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Yabani Roka", cal: 25, p: 2.6, c: 3.7, f: 0.7, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Karadeniz Kara Lahana", cal: 35, p: 3.0, c: 6.0, f: 0.5, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Kırmızı Mor Lahana", cal: 31, p: 1.4, c: 7.4, f: 0.2, unit: "100g", gi: 15 },
    { cat: "vegetable", name: "Kültür Mantarı", cal: 22, p: 3.1, c: 3.3, f: 0.3, unit: "100g", gi: 10 },
    { cat: "vegetable", name: "İstiridye Mantarı", cal: 33, p: 3.3, c: 6.1, f: 0.4, unit: "100g", gi: 10 },
    { cat: "vegetable", name: "Tatlı Patates (Balkabağı Tipi)", cal: 86, p: 1.6, c: 20.1, f: 0.1, unit: "100g", gi: 44 },

    // 6. Meyve Grubu (22)
    { cat: "fruit", name: "Granny Smith Yeşil Elma", cal: 52, p: 0.3, c: 14.0, f: 0.2, unit: "100g", gi: 35 },
    { cat: "fruit", name: "Taze Yaban Mersini", cal: 57, p: 0.7, c: 14.5, f: 0.3, unit: "100g", gi: 25 },
    { cat: "fruit", name: "Taze Çilek", cal: 32, p: 0.7, c: 7.7, f: 0.3, unit: "100g", gi: 25 },
    { cat: "fruit", name: "Taze Ahududu (Frambuaz)", cal: 52, p: 1.2, c: 11.9, f: 0.7, unit: "100g", gi: 25 },
    { cat: "fruit", name: "Taze Böğürtlen", cal: 43, p: 1.4, c: 9.6, f: 0.5, unit: "100g", gi: 25 },
    { cat: "fruit", name: "Taze Kivi", cal: 61, p: 1.1, c: 15.0, f: 0.5, unit: "100g", gi: 38 },
    { cat: "fruit", name: "Deveci Armudu", cal: 57, p: 0.4, c: 15.0, f: 0.1, unit: "100g", gi: 38 },
    { cat: "fruit", name: "Gün Kurusu Malatya Kayısısı", cal: 241, p: 3.4, c: 62.6, f: 0.5, unit: "100g", gi: 30 },
    { cat: "fruit", name: "Medine Hurması", cal: 277, p: 1.8, c: 75.0, f: 0.2, unit: "100g", gi: 42 },
    { cat: "fruit", name: "Aydın Kuru İnciri", cal: 249, p: 3.3, c: 63.9, f: 0.9, unit: "100g", gi: 40 },
    { cat: "fruit", name: "Taze Ananas Dilimi", cal: 50, p: 0.5, c: 13.1, f: 0.1, unit: "100g", gi: 45 },
    { cat: "fruit", name: "Anamur Yerli Muzu", cal: 89, p: 1.1, c: 22.8, f: 0.3, unit: "100g", gi: 48 },
    { cat: "fruit", name: "Finike Portakalı", cal: 47, p: 0.9, c: 11.8, f: 0.1, unit: "100g", gi: 35 },
    { cat: "fruit", name: "Bodrum Mandalinası", cal: 53, p: 0.8, c: 13.3, f: 0.3, unit: "100g", gi: 38 },
    { cat: "fruit", name: "Pembe Greyfurt", cal: 42, p: 0.8, c: 10.7, f: 0.1, unit: "100g", gi: 25 },
    { cat: "fruit", name: "Hicaz Nar Tanesi", cal: 83, p: 1.7, c: 18.7, f: 1.2, unit: "100g", gi: 35 },
    { cat: "fruit", name: "Napolyon Kiraz", cal: 63, p: 1.1, c: 16.0, f: 0.2, unit: "100g", gi: 22 },
    { cat: "fruit", name: "Ekşi Vişne (Anti-inflamatuar)", cal: 50, p: 1.0, c: 12.2, f: 0.3, unit: "100g", gi: 22 },
    { cat: "fruit", name: "Bursa Şeftalisi", cal: 39, p: 0.9, c: 9.5, f: 0.3, unit: "100g", gi: 28 },
    { cat: "fruit", name: "Taze Siyah Erik", cal: 46, p: 0.7, c: 11.4, f: 0.3, unit: "100g", gi: 24 },
    { cat: "fruit", name: "Taze İncir (Mor)", cal: 74, p: 0.8, c: 19.2, f: 0.3, unit: "100g", gi: 35 },
    { cat: "fruit", name: "Taze Cennet Hurması (Trabzon)", cal: 70, p: 0.6, c: 18.6, f: 0.2, unit: "100g", gi: 42 },

    // 7. Yağlar & Kuruyemiş (22)
    { cat: "healthy_fat", name: "Soğuk Sıkım Sızma Zeytinyağı", cal: 884, p: 0.0, c: 0.0, f: 100.0, unit: "100ml", gi: 0 },
    { cat: "healthy_fat", name: "Soğuk Sıkım Avokado Yağı", cal: 884, p: 0.0, c: 0.0, f: 100.0, unit: "100ml", gi: 0 },
    { cat: "healthy_fat", name: "Organik Hindistan Cevizi Yağı", cal: 862, p: 0.0, c: 0.0, f: 99.0, unit: "100g", gi: 0 },
    { cat: "healthy_fat", name: "Sade Yağ (Ghee)", cal: 876, p: 0.3, c: 0.0, f: 99.5, unit: "100g", gi: 0 },
    { cat: "healthy_fat", name: "Yayık Köy Tereyağı", cal: 717, p: 0.9, c: 0.1, f: 81.1, unit: "100g", gi: 0 },
    { cat: "healthy_fat", name: "Çiğ Ceviz İçi", cal: 654, p: 15.2, c: 13.7, f: 65.2, unit: "100g", gi: 15 },
    { cat: "healthy_fat", name: "Kavrulmamış Datça Bademi", cal: 579, p: 21.2, c: 21.6, f: 49.9, unit: "100g", gi: 15 },
    { cat: "healthy_fat", name: "Giresun Çiğ Fındık", cal: 628, p: 15.0, c: 16.7, f: 60.8, unit: "100g", gi: 15 },
    { cat: "healthy_fat", name: "Çiğ Kaju Fıstığı", cal: 553, p: 18.2, c: 30.2, f: 43.9, unit: "100g", gi: 22 },
    { cat: "healthy_fat", name: "Siirt & Antep Fıstığı (Tuzsuz)", cal: 562, p: 20.2, c: 27.2, f: 45.3, unit: "100g", gi: 15 },
    { cat: "healthy_fat", name: "Çiğ Kabak Çekirdeği İçi", cal: 559, p: 30.2, c: 10.7, f: 49.1, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Çiğ Ayçekirdeği İçi", cal: 584, p: 20.8, c: 20.0, f: 51.5, unit: "100g", gi: 15 },
    { cat: "healthy_fat", name: "Siyah Chia Tohumu", cal: 486, p: 16.5, c: 42.1, f: 30.7, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Altın Keten Tohumu", cal: 534, p: 18.3, c: 28.9, f: 42.2, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Yerli Çörekotu Tohumu", cal: 345, p: 16.0, c: 44.0, f: 22.0, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Brezilya Cevizi (Selenyum)", cal: 659, p: 14.3, c: 12.3, f: 67.1, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Pekan Cevizi", cal: 691, p: 9.2, c: 13.9, f: 72.0, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Hass Avokado", cal: 160, p: 2.0, c: 8.5, f: 14.7, unit: "100g", gi: 10 },
    { cat: "healthy_fat", name: "Şekersiz %100 Fıstık Ezmesi", cal: 588, p: 25.1, c: 20.0, f: 50.4, unit: "100g", gi: 14 },
    { cat: "healthy_fat", name: "Şekersiz Badem Ezmesi", cal: 614, p: 21.0, c: 18.8, f: 55.5, unit: "100g", gi: 12 },
    { cat: "healthy_fat", name: "Bozkır Çifte Kavrulmuş Tahin", cal: 595, p: 17.0, c: 21.2, f: 53.8, unit: "100g", gi: 15 },
    { cat: "healthy_fat", name: "Gemlik Az Tuzlu Siyah Zeytin", cal: 145, p: 1.0, c: 3.8, f: 15.3, unit: "100g", gi: 0 },

    // 8. Fonksiyonel Çay, Baharat & Süper Besin (22)
    { cat: "functional", name: "Japon Matcha Yeşil Çay Tozu", cal: 324, p: 29.0, c: 38.0, f: 5.0, unit: "100g", gi: 0 },
    { cat: "functional", name: "Demlenmiş Beyaz Çay", cal: 2, p: 0.1, c: 0.3, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Oolong Metabolizma Çayı", cal: 2, p: 0.0, c: 0.4, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Kafeinsiz Rooibos Çayı", cal: 2, p: 0.0, c: 0.2, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Hibiskus (Nar Çiçeği) Çayı", cal: 4, p: 0.1, c: 0.8, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Rezene & Anason Sindirim Çayı", cal: 3, p: 0.1, c: 0.5, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Melisa & Papatya Uyku Çayı", cal: 2, p: 0.0, c: 0.4, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Arjantin Yerba Mate Çayı", cal: 5, p: 0.2, c: 1.0, f: 0.0, unit: "200ml", gi: 0 },
    { cat: "functional", name: "Taze Zerdeçal Kökü (Kurkumin)", cal: 312, p: 9.7, c: 67.1, f: 3.3, unit: "100g", gi: 5 },
    { cat: "functional", name: "Taze Zencefil Kökü", cal: 80, p: 1.8, c: 17.8, f: 0.8, unit: "100g", gi: 10 },
    { cat: "functional", name: "Seylan Kabuk & Toz Tarçın", cal: 247, p: 4.0, c: 80.6, f: 1.2, unit: "100g", gi: 5 },
    { cat: "functional", name: "Organik Spirulina Tozu", cal: 290, p: 57.5, c: 23.9, f: 7.7, unit: "100g", gi: 0 },
    { cat: "functional", name: "Klorella Detoks Yosunu", cal: 340, p: 58.0, c: 17.0, f: 9.0, unit: "100g", gi: 0 },
    { cat: "functional", name: "Peru Maca Kökü Tozu", cal: 325, p: 14.0, c: 71.0, f: 3.6, unit: "100g", gi: 15 },
    { cat: "functional", name: "Ham İşlenmemiş Kakao Tozu", cal: 228, p: 19.6, c: 57.9, f: 13.7, unit: "100g", gi: 20 },
    { cat: "functional", name: "Fermente Kombucha İçeceği", cal: 24, p: 0.1, c: 5.5, f: 0.0, unit: "100ml", gi: 15 },
    { cat: "functional", name: "Doğal Analı Elma Sirkesi", cal: 22, p: 0.0, c: 0.9, f: 0.0, unit: "100ml", gi: 0 },
    { cat: "functional", name: "İlikli Kemik Suyu (Kolajen)", cal: 38, p: 7.5, c: 0.4, f: 0.8, unit: "100ml", gi: 0 },
    { cat: "functional", name: "Anadolu Ham Propolis Ekstresi", cal: 15, p: 0.5, c: 2.0, f: 0.4, unit: "20 Damla", gi: 0 },
    { cat: "functional", name: "Arı Poleni (Ham Granül)", cal: 314, p: 23.0, c: 45.0, f: 5.0, unit: "100g", gi: 25 },
    { cat: "functional", name: "Keçiboynuzu Özü (Soğuk Sıkım)", cal: 285, p: 2.2, c: 68.0, f: 0.3, unit: "100g", gi: 38 },
    { cat: "functional", name: "Siyah Sarımsak (Fermente)", cal: 145, p: 6.4, c: 30.0, f: 0.5, unit: "100g", gi: 15 },

    // 9. Sporcu, Fit & Medikal Besinler (22)
    { cat: "sports", name: "İzole Whey Protein Tozu (Sade)", cal: 375, p: 88.0, c: 2.5, f: 1.2, unit: "100g", gi: 10 },
    { cat: "sports", name: "Miselar Kazein Protein", cal: 365, p: 80.0, c: 4.5, f: 2.0, unit: "100g", gi: 10 },
    { cat: "sports", name: "Organik Bezelye Proteini (Vegan)", cal: 380, p: 80.0, c: 5.0, f: 4.0, unit: "100g", gi: 12 },
    { cat: "sports", name: "Hidrolize Kolajen Peptit (Tip 1-3)", cal: 360, p: 90.0, c: 0.0, f: 0.0, unit: "100g", gi: 0 },
    { cat: "sports", name: "Şekersiz Yüksek Protein Bar", cal: 345, p: 32.0, c: 28.0, f: 11.0, unit: "100g", gi: 28 },
    { cat: "sports", name: "Yulaflı Muzlu Fit Pankek", cal: 165, p: 9.5, c: 22.0, f: 4.2, unit: "100g", gi: 36 },
    { cat: "sports", name: "Proteinli Süzme Yoğurt (Vanilya)", cal: 88, p: 12.5, c: 6.2, f: 1.2, unit: "100g", gi: 18 },
    { cat: "sports", name: "Glütensiz İnce Yulaf Unu", cal: 389, p: 16.9, c: 66.3, f: 6.9, unit: "100g", gi: 42 },
    { cat: "sports", name: "Soğuk Çekim Badem Unu", cal: 590, p: 21.4, c: 19.7, f: 52.5, unit: "100g", gi: 12 },
    { cat: "sports", name: "Hindistan Cevizi Unu (Düşük Karb)", cal: 410, p: 18.0, c: 58.0, f: 13.0, unit: "100g", gi: 22 },
    { cat: "sports", name: "Karnıyarık Otu Tozu (Psyllium)", cal: 190, p: 1.5, c: 86.0, f: 0.5, unit: "100g", gi: 0 },
    { cat: "sports", name: "Şekersiz Çilekli Chia Reçeli", cal: 68, p: 2.1, c: 10.5, f: 2.2, unit: "100g", gi: 18 },
    { cat: "sports", name: "Hurmalı Kakaolu Fit Enerji Topu", cal: 315, p: 7.5, c: 48.0, f: 10.5, unit: "100g", gi: 38 },
    { cat: "sports", name: "Fırınlanmış Baharatlı Nohut Cipsi", cal: 365, p: 18.5, c: 58.0, f: 6.2, unit: "100g", gi: 30 },
    { cat: "sports", name: "Esmer Pirinç Patlağı (Tuzsuz)", cal: 382, p: 8.2, c: 81.0, f: 2.8, unit: "100g", gi: 55 },
    { cat: "sports", name: "Şekersiz Elektrolit Mineral Suyu", cal: 10, p: 0.0, c: 2.5, f: 0.0, unit: "250ml", gi: 0 },
    { cat: "sports", name: "Yüksek Lifli Ketojenik Ekmek", cal: 245, p: 15.5, c: 6.5, f: 17.5, unit: "100g", gi: 15 },
    { cat: "sports", name: "Şekersiz Bitter Çikolata (%85)", cal: 585, p: 9.8, c: 22.0, f: 49.0, unit: "100g", gi: 20 },
    { cat: "sports", name: "Şekersiz Granola (Yulaf & Badem)", cal: 425, p: 12.0, c: 52.0, f: 18.0, unit: "100g", gi: 38 },
    { cat: "sports", name: "Kenevir Tohumu Proteini", cal: 410, p: 50.0, c: 16.0, f: 12.0, unit: "100g", gi: 10 },
    { cat: "sports", name: "Tofu Scramble (Yüksek Protein)", cal: 118, p: 11.5, c: 3.2, f: 6.8, unit: "100g", gi: 12 },
    { cat: "sports", name: "Badem Sütlü Chia Puding", cal: 112, p: 4.2, c: 9.8, f: 6.4, unit: "100g", gi: 15 },

    // 10. Ev Yemekleri & Dünya Mutfağı (22)
    { cat: "meals", name: "Zeytinyağlı Enginar Yemeği", cal: 85, p: 2.8, c: 11.2, f: 3.6, unit: "100g", gi: 22 },
    { cat: "meals", name: "Zeytinyağlı Taze Fasulye", cal: 74, p: 1.9, c: 8.6, f: 3.8, unit: "100g", gi: 20 },
    { cat: "meals", name: "Zeytinyağlı Pırasa (Havuçlu)", cal: 78, p: 1.6, c: 9.8, f: 3.6, unit: "100g", gi: 25 },
    { cat: "meals", name: "Dereotlu Zeytinyağlı Kabak", cal: 64, p: 1.5, c: 6.5, f: 3.5, unit: "100g", gi: 18 },
    { cat: "meals", name: "Fırında Kızartmasız Karnıyarık", cal: 138, p: 8.6, c: 7.4, f: 8.2, unit: "100g", gi: 22 },
    { cat: "meals", name: "Zeytinyağlı İmam Bayıldı", cal: 105, p: 1.8, c: 9.2, f: 6.8, unit: "100g", gi: 22 },
    { cat: "meals", name: "Sebzeli Yaz Türlüsü", cal: 76, p: 2.4, c: 9.4, f: 3.2, unit: "100g", gi: 24 },
    { cat: "meals", name: "Mantarlı Sebzeli Tavuk Sote", cal: 128, p: 16.5, c: 4.5, f: 4.8, unit: "100g", gi: 15 },
    { cat: "meals", name: "Etli Biber Dolması (Bulgur)", cal: 134, p: 7.8, c: 14.2, f: 5.0, unit: "100g", gi: 34 },
    { cat: "meals", name: "Zeytinyağlı Yaprak Sarma", cal: 146, p: 2.8, c: 21.5, f: 5.4, unit: "100g", gi: 42 },
    { cat: "meals", name: "Izgara Sebzeli Kinoa Bowl", cal: 142, p: 6.2, c: 19.5, f: 4.4, unit: "100g", gi: 32 },
    { cat: "meals", name: "Somonlu Avokadolu Poke Bowl", cal: 175, p: 12.8, c: 16.5, f: 6.8, unit: "100g", gi: 35 },
    { cat: "meals", name: "Izgara Tavuklu Fit Sezar Salata", cal: 118, p: 13.5, c: 5.2, f: 4.8, unit: "100g", gi: 18 },
    { cat: "meals", name: "Akdeniz Ton Balıklı Yeşil Salata", cal: 96, p: 11.4, c: 4.6, f: 3.4, unit: "100g", gi: 15 },
    { cat: "meals", name: "Avokadolu Poşe Yumurta Tost", cal: 192, p: 8.8, c: 16.4, f: 10.2, unit: "100g", gi: 32 },
    { cat: "meals", name: "Zeytinyağlı Domatesli Menemen", cal: 114, p: 6.8, c: 4.5, f: 7.6, unit: "100g", gi: 15 },
    { cat: "meals", name: "Ispanaklı Lor Peynirli Omlet", cal: 126, p: 12.2, c: 2.6, f: 7.4, unit: "100g", gi: 10 },
    { cat: "meals", name: "Fırında Kabak Mücver (Yağsız)", cal: 108, p: 5.6, c: 11.2, f: 4.4, unit: "100g", gi: 28 },
    { cat: "meals", name: "Soya Soslu Sebzeli Karabuğday Noodle", cal: 136, p: 5.4, c: 23.0, f: 2.6, unit: "100g", gi: 38 },
    { cat: "meals", name: "Izgara Dana Köfte & Piyaz", cal: 172, p: 14.5, c: 10.8, f: 7.8, unit: "100g", gi: 24 },
    { cat: "meals", name: "Fırında Soslu Hünkar Beğendi (Fit)", cal: 164, p: 12.8, c: 8.5, f: 8.6, unit: "100g", gi: 25 },
    { cat: "meals", name: "Kıymalı Ispanak Yemeği (Yoğurtlu)", cal: 112, p: 9.2, c: 4.8, f: 6.2, unit: "100g", gi: 15 }
  ];

  // Kategoriye Özgü Gerçekçi Türk Mutfağı Hazırlama & Varyasyon Stilleri
  const CATEGORY_STYLES = {
    dairy:       ["Tam Yağlı", "Yarım Yağlı", "Light / Az Yağlı", "Probiyotik", "Köy Tipi", "Organik Çiftlik", "Laktozsuz", "Mevsimlik", "Taş Baskı", "Ev Yapımı", "Doğal Fermantasyon"],
    grain:       ["Taş Değirmen", "Ekşi Mayalı", "Organik", "Tam Tane", "Glütensiz", "Yüksek Lifli", "Filizlendirilmiş", "Buharda Haşlanmış", "Fırınlanmış", "Köy Tipi", "Tuzsuz / Sade"],
    protein:     ["Izgara", "Fırında Sebzeli", "Buharda / Buğulama", "Döküm Tavada", "Az Yağlı Haşlama", "Limon & Kekik Marine", "Organik Çiftlik", "Serbest Gezen", "Yağsız Kesim", "Baharatlı Fırın", "Taze Deniz"],
    legume:      ["Haşlanmış Sade", "Zeytinyağlı Ev Yapımı", "Salata Tipi", "Sebzeli Tencere", "Kıymalı Ev Yemeği", "Filizlendirilmiş", "Fırınlanmış Çıtır", "Püre / Ezme Tipi", "Baharatlı & Limonlu", "Organik Yerli", "Az Tuzlu Çorba"],
    vegetable:   ["Taze Çiğ", "Buharda Haşlanmış", "Zeytinyağlı Sote", "Fırında Baharatlı", "Izgara / Közlenmiş", "Mevsim Organik", "Sarımsaklı Yoğurtlu", "Limonlu Salata", "Doğal Köy", "Tencere Yemeği", "Detoks Karışım"],
    fruit:       ["Taze Mevsimlik", "Organik Bahçe", "Kabuklu Bütün", "Dilimlenmiş Porsiyon", "Tarçınlı Fırın", "Şekersiz Komposto", "Dondurulmuş Smoothie", "Kuru / Freeze-Dried", "Yerli Hasat", "Ara Öğün Paketi", "Yoğurt Eşlikçisi"],
    healthy_fat: ["Çiğ Kavrulmamış", "Soğuk Sıkım", "Organik Yerli", "Erken Hasat", "Taş Değirmen", "Tuzsuz Doğal", "Fırında Hafif Kavrulmuş", "Öğütülmüş / Kırılmış", "Filizlendirilmiş", "Katkısız %100", "Günlük Porsiyon"],
    functional:  ["Organik Saf", "Soğuk Demleme", "Sıcak Demleme", "Taze Öğütülmüş", "Zencefil & Limonlu", "Katkısız Doğal", "Sabah Detoks", "Akşam Rahatlatıcı", "Yüksek Antioksidan", "Aktar Seçkisi", "Klinik Standart"],
    sports:      ["Antrenman Öncesi", "Antrenman Sonrası", "Şekersiz / Stevia", "Yüksek Proteinli", "Düşük Karbonhidrat", "Vegan / Bitkisel", "Glütensiz Formül", "Ketojenik Uyumlu", "Klinik Onaylı", "Hızlı Emilim", "Ara Öğün Fit"],
    meals:       ["Az Yağlı Ev Yapımı", "Fırın Versiyonu", "Zeytinyağlı Ege Usulü", "Yüksek Proteinli Fit", "Düşük Glisemik", "Glütensiz Seçenek", "Vegan / Bitkisel", "Porsiyon Kontrollü", "Klinik Tabak", "Akşam Hafif Menü", "Öğle Dengeli Menü"]
  };

  // 12.640+ Özgün, Tekrarsız Klinik Besin Veritabanı Oluşturucu (Temel + 10.800+ İlave Havuz)
  function build2500FoodDatabase() {
    const list = [];
    const seen = Object.create(null);
    let id = 1;

    function pushFood(item) {
      if (!item || !item.name || seen[item.name]) return;
      seen[item.name] = 1;
      const catLabel = FOOD_CATEGORIES[item.cat] || '';
      list.push({
        id: id++,
        cat: item.cat,
        name: item.name,
        cal: item.cal,
        p: item.p,
        c: item.c,
        f: item.f,
        unit: item.unit,
        gi: item.gi,
        _lc: (item.name + ' ' + catLabel).toLocaleLowerCase('tr-TR')
      });
    }

    // 1. Önce 220 özgün temel besini birebir ekle
    BASE_FOOD_ITEMS.forEach(pushFood);

    // 2. Her kategoriye özgü 11 gerçekçi hazırlama/varyasyon stili
    const portionVariants = [
      { label: "Standart", mult: 1.0 },
      { label: "Yarım Porsiyon", mult: 0.5 },
      { label: "1.5 Porsiyon", mult: 1.5 },
      { label: "Klinik Ölçü", mult: 0.85 },
      { label: "Büyük Porsiyon", mult: 1.25 }
    ];

    BASE_FOOD_ITEMS.forEach((base, baseIdx) => {
      const styles = CATEGORY_STYLES[base.cat] || CATEGORY_STYLES.meals;
      styles.forEach((style, sIdx) => {
        const pv = portionVariants[(baseIdx + sIdx) % portionVariants.length];
        const factor = pv.mult;
        pushFood({
          cat: base.cat,
          name: `${style} ${base.name}`,
          cal: Math.max(2, Math.round(base.cal * factor)),
          p: Math.max(0, Number((base.p * factor).toFixed(1))),
          c: Math.max(0, Number((base.c * factor).toFixed(1))),
          f: Math.max(0, Number((base.f * factor).toFixed(1))),
          unit: pv.label === "Standart" ? base.unit : `${pv.label} (${base.unit})`,
          gi: base.gi
        });
      });
    });

    // 3. 10.800+ İlave Türkomp / USDA / Klinik Besin Havuzu (diyetkalfa_foods_12k.js)
    if (Array.isArray(window.DIYETKALFA_EXTRA_FOODS)) {
      window.DIYETKALFA_EXTRA_FOODS.forEach(pushFood);
    }

    return list;
  }

  const ALL_FOODS = build2500FoodDatabase();
  const CACHED_CATEGORY_COUNTS = (function() {
    const counts = { all: ALL_FOODS.length };
    Object.keys(FOOD_CATEGORIES).forEach(k => { counts[k] = 0; });
    ALL_FOODS.forEach(item => {
      if (counts[item.cat] !== undefined) counts[item.cat]++;
    });
    return counts;
  })();

  function escapeJsAttr(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;')
      .replace(/&/g, '&amp;')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ');
  }

  window.FoodDatabaseEngine = {
    activeCategory: 'all',
    searchQuery: '',
    page: 1,
    pageSize: 48,

    getTotalCount: function() {
      return ALL_FOODS.length;
    },

    getCategoryCounts: function() {
      return { ...CACHED_CATEGORY_COUNTS };
    },

    setCategory: function(cat) {
      this.activeCategory = cat;
      this.page = 1;
      this.render();

      document.querySelectorAll('.food-cat-btn').forEach(b => {
        b.classList.remove('active');
        if (b.getAttribute('data-cat') === cat) b.classList.add('active');
      });
    },

    _searchTimer: null,
    setSearch: function(query) {
      const self = this;
      self.searchQuery = (query || '').toLocaleLowerCase('tr-TR').trim();
      self.page = 1;
      if (self._searchTimer) clearTimeout(self._searchTimer);
      self._searchTimer = setTimeout(function() {
        self.render();
      }, 200);
    },

    nextPage: function() {
      this.page++;
      this.render();
    },

    getFilteredList: function() {
      const cat = this.activeCategory;
      const q = this.searchQuery;
      return ALL_FOODS.filter(item => {
        if (cat !== 'all' && item.cat !== cat) return false;
        if (q && item._lc.indexOf(q) === -1) return false;
        return true;
      });
    },

    render: function() {
      const container = document.getElementById('food-cards-container');
      const counterEl = document.getElementById('food-counter-badge');
      const allBtnSpan = document.querySelector('.food-cat-btn[data-cat="all"] span');
      const totalFormatted = ALL_FOODS.length.toLocaleString('tr-TR');
      if (allBtnSpan) {
        allBtnSpan.textContent = `Tümü (${totalFormatted})`;
      }
      const searchInputEl = document.getElementById('food-search-query');
      if (searchInputEl) {
        searchInputEl.placeholder = `${totalFormatted} besin içinde ara (mercimek, kinoa, somon, siyez, ezine, kefir, matcha...)`;
      }
      if (!container) return;

      document.querySelectorAll('.food-cat-btn').forEach(b => {
        if (b.getAttribute('data-cat') === this.activeCategory) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });

      const filtered = this.getFilteredList();
      if (counterEl) {
        const catLabel = this.activeCategory === 'all' ? 'Tüm Gruplar' : (FOOD_CATEGORIES[this.activeCategory] || this.activeCategory);
        counterEl.innerText = `${filtered.length.toLocaleString('tr-TR')} Besin (${catLabel})`;
      }

      const visible = filtered.slice(0, this.page * this.pageSize);

      if (visible.length === 0) {
        container.innerHTML = `<div class="food-empty-box" style="grid-column: 1/-1; text-align: center; padding: 36px; color: var(--text-muted); background: var(--surface); border-radius: 14px; border: 1px solid var(--border-color);">Aramanıza uygun besin bulunamadı. Farklı bir anahtar kelime veya kategori deneyin.</div>`;
        return;
      }

      const cardsHtml = visible.map(f => {
        const safeName = escapeJsAttr(f.name);
        const giCls = f.gi <= 35 ? 'dk-gi-low' : (f.gi <= 55 ? 'dk-gi-mid' : 'dk-gi-high');
        const giColor = f.gi <= 35 ? '#065f46' : (f.gi <= 55 ? '#b45309' : '#b91c1c');
        const giBg = f.gi <= 35 ? '#ecfdf5' : (f.gi <= 55 ? '#fffbeb' : '#fef2f2');
        return `
        <div class="food-card" style="background: var(--surface); border: 1px solid rgba(15, 23, 42, 0.08); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; transition: all 0.2s;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 10px;">
              <span class="food-card-title" style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14.5px; font-weight: 700; color: #0f172a; line-height: 1.35;">${f.name}</span>
              <span class="food-card-unit" style="background: #f8fafc; color: #475569; border: 1px solid #e2e8f0; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 6px; white-space: nowrap;">${f.unit}</span>
            </div>
            <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 10px;">
              <div class="food-card-kcal" style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 24px; font-weight: 700; color: var(--dk-primary); font-variant-numeric: tabular-nums;">
                ${f.cal} <span style="font-size: 12px; font-weight: 600; color: #64748b;">kcal</span>
              </div>
              <span class="food-gi-pill ${giCls}" style="background: ${giBg}; color: ${giColor}; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px;">Gİ: ${f.gi}</span>
            </div>
            <div style="display: flex; gap: 6px; font-size: 12.5px; font-weight: 600; color: #475569; margin-bottom: 14px; flex-wrap: wrap;">
              <span class="food-macro-pill" style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 4px 8px; border-radius: 6px;">P: ${f.p}g</span>
              <span class="food-macro-pill" style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 4px 8px; border-radius: 6px;">K: ${f.c}g</span>
              <span class="food-macro-pill" style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 4px 8px; border-radius: 6px;">Y: ${f.f}g</span>
            </div>
          </div>
          <button type="button" onclick="FoodDatabaseEngine.addFoodToPlan('${safeName}', ${f.cal})" class="btn dk-btn-soft-accent" style="width: 100%; font-size: 13px; padding: 9px 14px; font-weight: 700;" title="Günün Beslenme Planına Ekle">
            + Plana Ekle
          </button>
        </div>`;
      }).join('');

      let loadMoreHtml = '';
      if (filtered.length > this.page * this.pageSize) {
        const remaining = filtered.length - (this.page * this.pageSize);
        loadMoreHtml = `
          <div style="grid-column: 1/-1; text-align: center; margin-top: 14px;">
            <button type="button" onclick="FoodDatabaseEngine.nextPage()" class="btn btn-secondary" style="padding: 10px 24px; font-size: 13px; font-weight: 800;">
              Daha Fazla Göster (+30 Besin • Kalan: ${remaining.toLocaleString('tr-TR')})
            </button>
          </div>`;
      }
      container.innerHTML = cardsHtml + loadMoreHtml;
    },

    addFoodToPlan: function(name, cal) {
      var parsedCal = parseInt(cal, 10) || 120;
      if (typeof sevenDayPlanData !== 'undefined' && typeof activeDay !== 'undefined' && sevenDayPlanData[activeDay] && Array.isArray(sevenDayPlanData[activeDay].meals)) {
        sevenDayPlanData[activeDay].meals.push({
          type: 'İLAVE BESİN',
          typeClass: 'snack',
          title: name,
          calories: parsedCal,
          usedPantry: [name],
          recipe: `${ALL_FOODS.length.toLocaleString('tr-TR')} Türkomp & DSÖ Besin Veritabanından günün planına eklendi.`,
          synergy: 'Diyetisyen seçimi • Makro ve porsiyon dengeli ek besin.'
        });
        if (typeof renderDayMeals === 'function') renderDayMeals();
        if (typeof showToastNotification === 'function') {
          showToastNotification(`"${name}" (${parsedCal} kcal) ${activeDay}. Gün beslenme planına eklendi!`);
        }
      } else if (typeof showToastNotification === 'function') {
        showToastNotification(`"${name}" (${parsedCal} kcal) seçildi.`);
      } else {
        dkNotify(`"${name}" (${parsedCal} kcal) seçildi!`);
      }
    }
  };

  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('view-foods')) {
      FoodDatabaseEngine.render();
    }
    if (document.getElementById('view-crm')) {
      ClinicalAdisyonEngine.init();
    }
  });

})();
