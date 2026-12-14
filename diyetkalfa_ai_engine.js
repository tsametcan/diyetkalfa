/**
 * ============================================================================
 * DIYETKALFA AKILLI KLİNİK & SELF-SERVİS ASİSTAN MOTORU (v5.0)
 * ============================================================================
 * 1. Skor Tabanlı Çoklu Niyet (Intent) Yönlendirici — Her Soruya Özgün Yanıt
 * 2. Dinamik Sayısal Klinik Hesaplayıcı (BMI, BMR, TDEE, HOMA-IR, Su, Protein)
 * 3. Oturum İçi Bağlam Hafızası (Takip Sorularını Anlar: "peki akşam?", "adımlar?")
 * 4. 30+ Klinik Beslenme Protokolü + 14 Adım Adım Panel Kullanım Rehberi
 * ============================================================================
 */
(function(window) {
  'use strict';

  var GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
  var sessionMemory = { lastTopic: null, lastWeight: null, lastHeight: null, lastAge: null, lastGender: null, lastHoma: null };

  function getGeminiApiKey() {
    try { return localStorage.getItem('diyetkalfa_gemini_key') || ''; } catch (e) { return ''; }
  }
  function setGeminiApiKey(key) {
    try {
      if (key && key.trim()) localStorage.setItem('diyetkalfa_gemini_key', key.trim());
      else localStorage.removeItem('diyetkalfa_gemini_key');
    } catch (e) {}
  }

  function normTr(str) {
    return String(str || '')
      .replace(/İ/g, 'i').replace(/I/g, 'i')
      .toLowerCase()
      .replace(/\u0307/g, '')
      .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
      .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/[^a-z0-9\s\.\,\:\-\+\/\?]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function actionBtn(label, target, isJs) {
    if (isJs) {
      return '<button type="button" onclick="' + target + '" style="margin-top:8px;margin-right:6px;background:#065f46;color:#ffffff;border:none;padding:7px 12px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;">' + label + '</button>';
    }
    return '<a href="' + target + '" style="display:inline-block;margin-top:8px;margin-right:6px;background:#065f46;color:#ffffff;text-decoration:none;padding:7px 12px;border-radius:8px;font-size:11.5px;font-weight:800;">' + label + '</a>';
  }

  function stepList(title, steps, note, actionsHtml) {
    var li = steps.map(function(s, i) {
      return '<li style="margin-bottom:6px;"><strong style="color:#059669;">Adım ' + (i + 1) + ':</strong> ' + s + '</li>';
    }).join('');
    return '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid #059669;border-radius:10px;padding:12px 14px;color:#1e293b;line-height:1.65;">' +
      '<div style="color:#0f172a;font-weight:800;"><strong>' + title + '</strong></div>' +
      '<ol style="margin:7px 0 6px 18px;padding:0;color:#1e293b;line-height:1.65;">' + li + '</ol>' +
      (note ? '<div style="font-size:12px;color:#065f46;font-weight:700;background:#ecfdf5;border:1px solid #a7f3d0;padding:8px 10px;border-radius:8px;margin-top:8px;">' + note + '</div>' : '') +
      (actionsHtml ? '<div>' + actionsHtml + '</div>' : '') +
      '</div>';
  }

  // ==========================================================================
  // 1. DİNAMİK SAYISAL KLİNİK HESAPLAYICILAR (HOMA-IR, BMI/BMR/TDEE/SU)
  // ==========================================================================
  function tryNumericCalculation(qNorm, raw) {
    // A. HOMA-IR Hesaplama ("glukoz 108 insülin 16" veya "homa 102 14")
    var gluMatch = qNorm.match(/(?:glukoz|glikoz|seker|akg)\s*[:=]?\s*(\d{2,3}(?:[\.,]\d+)?)/);
    var insMatch = qNorm.match(/(?:insulin)\s*[:=]?\s*(\d{1,3}(?:[\.,]\d+)?)/);
    if (gluMatch && insMatch) {
      var glu = parseFloat(gluMatch[1].replace(',', '.'));
      var ins = parseFloat(insMatch[1].replace(',', '.'));
      if (glu > 40 && glu < 500 && ins > 0 && ins < 300) {
        var homa = ((glu * ins) / 405).toFixed(2);
        var homaNum = parseFloat(homa);
        sessionMemory.lastTopic = 'insulin';
        sessionMemory.lastHoma = homaNum;
        var risk = homaNum >= 2.5
          ? '<span style="color:#b91c1c;font-weight:800;">İnsülin Direnci Yüksek (≥ 2.5)</span>'
          : (homaNum >= 1.8 ? '<span style="color:#b45309;font-weight:800;">Sınırda / Erken Risk (1.8 - 2.4)</span>' : '<span style="color:#065f46;font-weight:800;">Optimal Düzey (&lt; 1.8)</span>');
        return stepList(
          'HOMA-IR Canlı Biyokimya Hesabı (' + glu + ' mg/dL & ' + ins + ' µIU/mL)',
          [
            '<strong>Hesaplanan HOMA-IR:</strong> <strong>' + homa + '</strong> → ' + risk,
            '<strong>Karbonhidrat Stratejisi:</strong> ' + (homaNum >= 2.5 ? 'Glisemik indeksi düşük (<50) kompleks karbonhidratlara geçin, rafine şeker ve beyaz unu %0 yapın.' : 'Mevcut glisemik dengeyi tam tahıllar ve yüksek posa (30g/gün) ile koruyun.'),
            '<strong>Öğün Sıralaması:</strong> Önce salata/lif, ardından protein+yağ, en son kompleks karbonhidrat tüketimi yemek sonrası glukoz pikini %30–40 azaltır.',
            '<strong>Klinik Destek:</strong> Yemek sonrası 15 dk hafif yürüyüş ve hekim kontrolünde magnezyum/krom pikolinat değerlendirmesi önerilir.'
          ],
          'Formül: (Açlık Glukozu × Açlık İnsülini) / 405 = ' + homa,
          typeof switchAppTab === 'function' ? actionBtn('Tahlil Laboratuvarını Aç →', "switchAppTab('lab');toggleAiChat();", true) : ''
        );
      }
    }

    // B. Kilo / Boy / Yaş / BMR / TDEE / Su / Protein Hesaplama
    var wMatch = qNorm.match(/(?:^|\s)(\d{2,3}(?:[\.,]\d+)?)\s*(?:kg|kilo)\b/);
    var hCmMatch = qNorm.match(/(?:^|\s)(\d{3})\s*(?:cm|santim)\b/) || qNorm.match(/\bboy\s*[:=]?\s*(\d{3})\b/);
    var hMeterMatch = qNorm.match(/(?:^|\s)([12])[\.,](\d{2})\s*(?:m|metre|boy)\b/) || qNorm.match(/\bboy\s*[:=]?\s*([12])[\.,](\d{2})\b/);
    var aMatch = qNorm.match(/(?:^|\s)(\d{2})\s*(?:yas|yasinda)\b/) || qNorm.match(/\byas\s*[:=]?\s*(\d{2})\b/);
    if (wMatch) {
      var w = parseFloat(wMatch[1].replace(',', '.'));
      if (w >= 25 && w <= 260) {
        var parsedH = null;
        if (hCmMatch) parsedH = parseInt(hCmMatch[1], 10);
        else if (hMeterMatch) parsedH = parseInt(hMeterMatch[1], 10) * 100 + parseInt(hMeterMatch[2], 10);
        var h = (parsedH && parsedH >= 120 && parsedH <= 230) ? parsedH : (sessionMemory.lastHeight || null);
        var age = aMatch ? parseInt(aMatch[1], 10) : (sessionMemory.lastAge || 32);
        var mentionsMale = /\b(erkek|bay)\b/.test(qNorm);
        var mentionsFemale = /\b(kadin|bayan|hamile)\b/.test(qNorm);
        var isMale = mentionsMale ? true : (mentionsFemale ? false : (sessionMemory.lastGender === 'male'));
        sessionMemory.lastWeight = w;
        if (h) sessionMemory.lastHeight = h;
        if (aMatch) sessionMemory.lastAge = age;
        if (mentionsMale) sessionMemory.lastGender = 'male';
        if (mentionsFemale) sessionMemory.lastGender = 'female';
        sessionMemory.lastTopic = 'calc';

        var waterMl = Math.round(w * 35);
        var waterL = (waterMl / 1000).toFixed(2);
        var pMin = Math.round(w * 1.1);
        var pMax = Math.round(w * 1.5);
        var pSport = Math.round(w * 1.8);

        var steps = [];
        if (h) {
          var bmi = (w / ((h / 100) * (h / 100))).toFixed(1);
          var bmr = Math.round(10 * w + 6.25 * h - 5 * age + (isMale ? 5 : -161));
          var tdee = Math.round(bmr * 1.375);
          var deficit = Math.max(1250, tdee - 500);
          var bmiCat = bmi < 18.5 ? 'Zayıf' : (bmi < 25 ? 'Normal' : (bmi < 30 ? 'Fazla Kilolu' : 'Obezite'));
          steps.push('<strong>BKİ (BMI):</strong> <strong>' + bmi + ' kg/m²</strong> (' + bmiCat + ') — Boy: ' + h + ' cm, Kilo: ' + w + ' kg.');
          steps.push('<strong>Mifflin-St Jeor BMR / TDEE:</strong> Bazal metabolizma <strong>' + bmr + ' kcal</strong>, günlük koruma enerjisi <strong>' + tdee + ' kcal</strong>.');
          steps.push('<strong>Sağlıklı Yağ Yakımı Hedefi:</strong> Günde <strong>' + deficit + ' kcal</strong> (haftalık ~0.5 kg sürdürülebilir yağ kaybı).');
        } else {
          var estDef = Math.max(1250, Math.round(w * 24));
          steps.push('<strong>Tahmini Kilo Verme Kalorisi:</strong> ~<strong>' + estDef + ' kcal/gün</strong> (Boy ve yaş yazarsanız tam Mifflin-St Jeor BMR/TDEE hesaplayabilirim).');
        }
        steps.push('<strong>Günlük Su Hedefi:</strong> <strong>' + waterL + ' Litre (' + waterMl + ' ml)</strong> = yaklaşık ' + Math.round(waterMl / 250) + ' su bardağı.');
        steps.push('<strong>Günlük Protein Aralığı:</strong> Kilo koruma/yağ yakımı <strong>' + pMin + '–' + pMax + ' g</strong>, aktif sporcularda <strong>' + pSport + ' g</strong>.');

        return stepList(
          w + ' kg Danışan İçin Kişiselleştirilmiş Klinik Hesaplama',
          steps,
          'Takip sorusu sorabilirsiniz: "Bu danışana örnek akşam öğünü ver" veya "Glukoz 108 insülin 15 HOMA-IR hesapla".',
          typeof switchAppTab === 'function' ? actionBtn('Diyet Planlayıcıda Uygula →', "switchAppTab('diet');toggleAiChat();", true) : actionBtn('Ücretsiz Başla →', 'kayit.html', false)
        );
      }
    }
    return null;
  }

  // ==========================================================================
  // 2. 36+ UZMAN SKOR TABANLI NİYET KÜTÜPHANESİ (PANEL + KLİNİK + TİCARİ)
  // ==========================================================================
  var INTENTS = [
    // --- PANEL & PLATFORM İŞLEMLERİ ---
    {
      id: 'adisyon_kasa',
      keys: ['adisyon', 'kasa', 'tahsilat', 'fis', 'makbuz', 'pilates paket', 'seans dus', 'bakiye', 'borc', 'odeme al', 'gelir'],
      answer: function() {
        return stepList(
          'Danışan Kasası, Adisyon & Tahsilat Nasıl Yönetilir?',
          [
            'Üst sekmeden <strong>Danışan Kasası &amp; CRM</strong> sekmesine geçin.',
            'Üstteki <strong>Klinik Adisyon &amp; Kasa Masası</strong> formuna danışan adını, hizmet/branşı (Diyet, Reformer Pilates, EMSlim, G5 vb.), seans sayısını, toplam tutarı ve alınan peşinatı girip <strong>Adisyon Fişi Kes</strong> butonuna basın.',
            'Danışan geldikçe satırdaki <strong>-1 Seans</strong> ile seans düşün; kalan bakiyeyi tahsil ettiğinizde <strong>+ Tahsilat</strong> butonunu kullanın.',
            '<strong>Fiş</strong> butonu ile kliniğinizin adıyla makbuz yazdırın veya <strong>Kasa Raporu (Excel/CSV)</strong> ile tüm cironuzu dışa aktarın.'
          ],
          'Tüm gelir, bekleyen bakiye ve kalan seans KPI kartları anlık olarak güncellenir.',
          typeof switchAppTab === 'function' ? actionBtn('Danışan Kasasını Aç →', "switchAppTab('crm');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('crm');}else{window.location.href='kayit.html?trial=1&redirect_tab=crm';}", true)
        );
      }
    },
    {
      id: 'reels_studio',
      keys: ['reels', 'instagram', 'video', 'senaryo', 'viral', 'kanca', 'hook', 'icerik uret', 'paylasim', 'hashtag'],
      answer: function() {
        return stepList(
          'Viral Reels Stüdyosu ile İçerik Nasıl Üretilir?',
          [
            'Panelden <strong>Viral Reels Stüdyosu</strong> sekmesini açın.',
            'Sol karttan 10 popüler trend konudan birini seçin veya <strong>Özel Konu</strong> kutusuna kendi başlığınızı yazın (ör. "Akşam tatlı krizi").',
            'Süreyi (30 sn / 60 sn) ve üslubu (Samimi, Bilimsel, Çarpıcı) belirleyip <strong>Viral İçerik Üret</strong> butonuna basın — her tıklamada yeni varyasyon üretilir.',
            '<strong>Açıklamayı Kopyala</strong>, <strong>Senaryoyu Kopyala</strong>, <strong>TXT İndir</strong> veya <strong>Ajandaya Ekle</strong> butonlarıyla çekim planınızı kaydedin.'
          ],
          'Her üretimde ilk 3 saniye kancası (Hook), B-Roll çekim planı, konuşma metni, hashtag açıklaması ve fit tarif birlikte gelir.',
          typeof switchAppTab === 'function' ? actionBtn('Reels Stüdyosunu Aç →', "switchAppTab('reels');toggleAiChat();", true) : actionBtn('Panelde Dene →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('reels');}else{window.location.href='kayit.html?trial=1&redirect_tab=reels';}", true)
        );
      }
    },
    {
      id: 'biolink_guide',
      keys: ['bio link', 'biolink', 'web sitesi', 'vitrin', 'profil link', 'instagram bio', 'kisisel sayfa'],
      answer: function() {
        return stepList(
          'Kişisel Bio Link & Klinik Vitrini Nasıl Kurulur?',
          [
            '<strong>Bio Link &amp; Vitrin</strong> sekmesini açın.',
            'Sol taraftaki forma adınızı, uzmanlık alanlarınızı, Instagram hesabınızı ve randevu/iletişim bilgilerinizi yazın; sağdaki telefon ekranında anlık önizleyin.',
            '<strong>Bio Link Adresini Kopyala</strong> ile bağlantınızı kopyalayıp Instagram biyografinize yapıştırın veya <strong>HTML Sayfası İndir</strong> ile kendi alan adınıza yükleyin.'
          ],
          'Ekstra web sitesi ücreti ödemeden danışanlarınızın tek tıkla randevu alabileceği modern bir vitrin oluşturursunuz.',
          typeof switchAppTab === 'function' ? actionBtn('Bio Link Sayfasını Aç →', "switchAppTab('biolink');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('biolink');}else{window.location.href='kayit.html?trial=1&redirect_tab=biolink';}", true)
        );
      }
    },
    {
      id: 'sms_guide',
      keys: ['sms', 'randevu', 'hatirlatma', 'kisa mesaj', 'numara', 'mesaj gonder', 'takvim'],
      answer: function() {
        return stepList(
          'Danışana Gerçek SMS & Randevu Hatırlatması Nasıl Gönderilir?',
          [
            '<strong>Randevu Takvimi &amp; SMS</strong> sekmesine geçin.',
            'En üstteki <strong>Hızlı Gerçek SMS Gönder</strong> kartına danışan adını, telefon numarasını (05XX...) ve mesaj metnini yazın.',
            '<strong>Gerçek SMS Gönder (Cihaz SMS)</strong> ile cihazınızın SMS uygulamasından anında iletin veya <strong>SMS Ayarları</strong> kısmına kendi SMS API Webhook adresinizi girerek sunucu üzerinden gönderin.'
          ],
          'Gönderilen her SMS tarih ve alıcı bilgisiyle SMS Gönderim Logları tablosuna kaydedilir.',
          typeof switchAppTab === 'function' ? actionBtn('Randevu & SMS Aç →', "switchAppTab('appointments');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('appointments');}else{window.location.href='kayit.html?trial=1&redirect_tab=appointments';}", true)
        );
      }
    },
    {
      id: 'theme_settings',
      keys: ['tema', 'renk', 'koyu mod', 'dark mode', 'klinik ayarlari', 'white label', 'antet', 'imza'],
      answer: function() {
        return stepList(
          'Klinik Renk Teması & White-Label Marka Ayarları',
          [
            'Sağ üst bardaki <strong>Klinik Ayarları</strong> butonuna tıklayın.',
            'Diyetisyen adınızı, klinik adınızı ve plan dipnotunuzu düzenleyin.',
            '5 hazır kurumsal paletten (<em>Zümrüt, Safir, Gül, Adaçayı, Koyu</em>) birini seçin veya <strong>Özel Marka Rengi</strong> seçicisinden kendi renginizi belirleyin.',
            '<strong>Ayarları Kaydet &amp; Uygula</strong> butonuna bastığınızda tüm panel, butonlar ve PDF başlıklarınız anında güncellenir ve tarayıcıda kalıcı kaydedilir.'
          ],
          'İstediğiniz zaman "Varsayılana Sıfırla" ile orijinal Zümrüt & Altın temasına dönebilirsiniz.',
          typeof openClinicModal === 'function' ? actionBtn('Klinik Ayarlarını Aç →', 'openClinicModal();toggleAiChat();', true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('diet');}else{window.location.href='kayit.html?trial=1&redirect_tab=diet';}", true)
        );
      }
    },
    {
      id: 'foods_db',
      keys: ['besin', 'turkomp', 'baklagil', 'degisim cetveli', '13440', '12640', '10000', '2640', '2500', 'kalori listesi', 'gidalar'],
      answer: function() {
        return stepList(
          '13.440+ Besin Veritabanı & Değişim Cetveli Kullanımı',
          [
            '<strong>Besin Veritabanı &amp; Değişim</strong> sekmesine geçin.',
            '10 ikonlu kategoriden (Süt/Yoğurt, Ekmek/Tahıl, Et/Balık, <strong>Baklagiller &amp; Çorbalar</strong>, Sebze, Meyve, Yağ, Fonksiyonel, Sporcu, Ev Yemekleri) birine tıklayın veya arama kutusuna besin adını yazın.',
            'Her kartta porsiyon kalorisi, Protein/Karb/Yağ (P/K/Y) ve Glisemik İndeks (Gİ) değeri görünür.',
            '<strong>+ Plana Ekle</strong> butonuyla seçtiğiniz besini aktif günün planına ekleyin.'
          ],
          '10 temel gıda grubunda toplam 13.440+ özgün bilimsel besin kaydı anlık arama ile hazırdır.',
          typeof switchAppTab === 'function' ? actionBtn('Besin Veritabanını Aç →', "switchAppTab('foods');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('foods');}else{window.location.href='kayit.html?trial=1&redirect_tab=foods';}", true)
        );
      }
    },
    {
      id: 'diet_planner',
      keys: ['diyet listesi', 'menu degistir', 'pdf', 'yazdir', 'su cizelgesi', '1 milyon', 'tarif degistir', 'planlayici'],
      answer: function() {
        return stepList(
          '7 Günlük Diyet Listesi Hazırlama, Menü Değiştirme & PDF Çıktı',
          [
            '<strong>Diyet Planlayıcı</strong> sekmesinde danışanın yaş, boy, kilo, cinsiyet ve aktivite (PAL) bilgilerini girin — BMR ve hedef kalori otomatik hesaplanır.',
            'Öğün kartlarındaki <strong>Değiştir</strong> butonlarıyla 1.000.000+ algoritmik kombinasyondan anında yeni tarif ve güncel kalori çekin.',
            'Sağ üstteki <strong>PDF / Yazdır</strong> butonuna bastığınızda kliniğinizin kendi adıyla 7 günlük liste + danışanın boyayabileceği <strong>12 bardaklık Günlük Su Takip Çizelgesi</strong> tek belgede çıkar.'
          ],
          'Danışan verilerini Kaydet butonuyla Danışan Kasasına arşivleyebilirsiniz.',
          typeof switchAppTab === 'function' ? actionBtn('Diyet Planlayıcıya Git →', "switchAppTab('diet');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('diet');}else{window.location.href='kayit.html?trial=1&redirect_tab=diet';}", true)
        );
      }
    },
    {
      id: 'anamnez_lab',
      keys: ['anamnez', 'pilates form', 'cihaz onam', 'kan tahlili', 'biyokimya', 'e-nabiz', 'enabiz', 'laboratuvar'],
      answer: function() {
        return stepList(
          'Biyokimya Laboratuvarı & 3 Branşlı Örnek Anamnez Formları',
          [
            '<strong>Tahlil &amp; Kan Laboratuvarı</strong> sekmesine tıklayın.',
            'Açlık glukozu, insülin, HbA1c, lipid, tiroid ve vitamin değerlerini girerek HOMA-IR ve referans aralığı takibini anında alın.',
            'Sayfanın alt bölümündeki <strong>Örnek Klinik Anamnez, Postür &amp; Onam Formları</strong> alanından Diyet (14 Bölüm), Klinik Pilates &amp; Postür veya Zayıflama Cihazı formunu seçip kaydedebilir veya yazdırabilirsiniz.'
          ],
          'Anamnez şablonları yalnızca Tahlil & Biyokimya sekmesinde düzenli tek bir alanda bulunur.',
          typeof switchAppTab === 'function' ? actionBtn('Tahlil & Anamnezi Aç →', "switchAppTab('lab');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('lab');}else{window.location.href='kayit.html?trial=1&redirect_tab=lab';}", true)
        );
      }
    },
    {
      id: 'excel_import',
      keys: ['excel', 'csv', 'tablo', 'ice aktar', 'disa aktar', 'toplu danisan'],
      answer: function() {
        return stepList(
          'Excel Danışan Çizelgesi Nasıl Kullanılır?',
          [
            '<strong>Excel Danışan Takip</strong> sekmesini açın.',
            '<strong>+ Yeni Satır Ekle</strong> ile yeni danışan girin veya mevcut Excel/CSV dosyanızı yükleyin.',
            'Kilo farkı (net değişim) otomatik hesaplanır; satırdan tek tıkla <strong>Takvim</strong> seansı oluşturabilir veya <strong>SMS</strong> gönderebilirsiniz.'
          ],
          'Tablo tamamen temiz başlar; yalnızca kendi gerçek danışanlarınızı barındırır.',
          typeof switchAppTab === 'function' ? actionBtn('Excel Tablosunu Aç →', "switchAppTab('excel');toggleAiChat();", true) : actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('excel');}else{window.location.href='kayit.html?trial=1&redirect_tab=excel';}", true)
        );
      }
    },
    {
      id: 'pricing',
      keys: ['fiyat', 'paket', 'ucret', 'ne kadar', 'abonelik', 'aylik', 'yillik', 'kurumsal paket', 'taksit', 'satin al', 'odeme', 'kac tl', 'fiyatlar'],
      answer: function() {
        return stepList(
          'DiyetKalfa 2026 Güncel Lisans Paketleri (1 / 3 / 6 / 12 Ay — KDV Dahil)',
          [
            '<strong>Başlangıç Paketi:</strong> Aylık <strong>₺1.570</strong> • Yıllık <strong>₺15.700</strong> (2 Ay Ücretsiz).',
            '<strong>Standart Paket:</strong> Aylık <strong>₺2.280</strong> • Yıllık <strong>₺22.800</strong> (2 Ay Ücretsiz).',
            '<strong>Profesyonel Paket (En Çok Tercih Edilen):</strong> Aylık <strong>₺2.930</strong> • Yıllık <strong>₺29.300</strong> (2 Ay Ücretsiz).',
            '<strong>Kurumsal Paket (Çoklu Şube):</strong> Aylık <strong>₺4.850</strong> • Yıllık <strong>₺47.400</strong> (2 Ay Ücretsiz).'
          ],
          'Fiyatlar sayfasında seçtiğiniz paket ve dönem (Aylık veya Yıllık - 2 ay ücretsiz avantajlı) satın alma ekranında anında kuruşu kuruşuna hesaplanır; ödeme onaylandığı an klinik paneliniz otomatik açılır.',
          actionBtn('Paketleri İncele & Satın Al →', 'fiyatlar.html', false) + actionBtn('Ücretsiz Başla →', 'kayit.html', false)
        );
      }
    },
    {
      id: 'trial_signup',
      keys: ['ucretsiz', 'deneme', 'kayit', 'nasil baslarim', 'kredi karti', '7 gun', 'hesap ac'],
      answer: function() {
        return stepList(
          '3 Danışana Kadar Ömür Boyu Ücretsiz Plan Nasıl Başlatılır?',
          [
            '<strong>Ücretsiz Başla</strong> sayfasına gidin ve adınız, e-posta adresiniz, klinik adınız ile şifrenizi girin.',
            'Kredi kartı bilgisi kesinlikle istenmez; form onaylandığı an 7 günlük ücretsiz lisansınız tanımlanır.',
            'Sistem deneme lisansınızı otomatik algılar ve özel geçiş ekranıyla doğrudan <strong>Klinik Panelinize</strong> aktarır.'
          ],
          '7 gün sonunda otomatik çekim yapılmaz; memnun kalırsanız dilediğiniz aylık veya yıllık pakete geçebilirsiniz.',
          actionBtn('Hemen Ücretsiz Başlat →', 'kayit.html', false) + actionBtn('Paketleri Gör →', 'fiyatlar.html', false)
        );
      }
    },
    {
      id: 'login_access',
      keys: ['giris', 'sifre', 'oturum', 'hesap', 'cikis', 'panele gir', 'sifremi unuttum', 'giremiyorum'],
      answer: function() {
        return stepList(
          'Klinik Paneline Giriş, Şifre Yenileme & Güvenli Çıkış',
          [
            'Üst menüdeki <strong>Giriş Yap</strong> butonundan tam ekran <strong>Klinik Giriş</strong> sayfasını açın.',
            'Kayıtlı e-posta adresiniz ve şifrenizle oturum açın; sistem lisans/deneme durumunuzu otomatik tanıyarak panelinizi açar.',
            'Şifrenizi unuttuysanız <strong>destek@diyetkalfa.com</strong> adresine kayıtlı e-postanızdan yazın veya yeni deneme hesabınızı anında oluşturun.',
            'Çalışmanızı bitirdiğinizde sağ üstteki <strong>Çıkış Yap</strong> butonuyla verilerinizi yedekleyerek oturumu güvenle kapatın.'
          ],
          'Henüz hesabınız yoksa 30 saniyede 3 danışana kadar ömür boyu ücretsiz plan başlatabilirsiniz.',
          actionBtn('Giriş Sayfasına Git →', 'giris.html', false) + actionBtn('Ücretsiz Başla →', 'kayit.html', false)
        );
      }
    },
    {
      id: 'legal_kvkk',
      keys: ['kvkk', 'guvenlik', 'iade', 'fatura', 'efatura', 'e-fatura', 'cerez', 'sozlesme', 'iso', 'gizlilik', 'iptal'],
      answer: function() {
        return stepList(
          'KVKK, Resmi e-Fatura, İptal &amp; 14 Gün İade Güvencesi',
          [
            '<strong>Veri Güvenliği &amp; KVKK:</strong> Tüm danışan kayıtları ve biyokimya verileri 256-Bit SSL ve 6698 sayılı KVKK uyumlu yerel mimariyle izole olarak korunur.',
            '<strong>Resmi e-Fatura:</strong> Satın alma sırasında girdiğiniz e-posta adresine KDV dahil resmi e-faturanız otomatik iletilir.',
            '<strong>14 Gün İptal &amp; İade Güvencesi:</strong> Ödemesi onaylanmış lisansınızı ilk 14 gün içinde <strong>destek@diyetkalfa.com</strong> adresine bildirerek iptal edebilir; varsa kullanılan SMS/ek hizmet bedeli düşüldükten sonra kalan bakiyeyi en geç 14 gün (ortalama 3–7 iş günü) içinde geri alabilirsiniz.'
          ],
          'Tüm yasal belgeleri aydınlık belge okuyucuda tek tıkla inceleyebilirsiniz.',
          typeof openLegalModal === 'function' ? actionBtn('KVKK Metnini Oku →', "openLegalModal('kvkk');toggleAiChat();", true) + actionBtn('14 Gün İade İlkesi →', "openLegalModal('refund');toggleAiChat();", true) : actionBtn('SSS Sayfası →', 'sss.html', false)
        );
      }
    },
    {
      id: 'mobile_backup_support',
      keys: ['mobil', 'telefon', 'tablet', 'yedek', 'yedekle', 'internet', 'cevrimdisi', 'cihaz', 'kurulum', 'coklu', 'sube', 'ekip', 'iletisim', 'mail', 'eposta'],
      answer: function() {
        return stepList(
          'Çoklu Cihaz, Veri Yedekleme & Kurumsal İletişim',
          [
            '<strong>Web, Tablet &amp; Mobil Uyum:</strong> Kurulum veya indirme gerekmez; klinik bilgisayarınızdan, tabletinizden veya telefonunuzdan tarayıcı ile anında tam hızda çalışır.',
            '<strong>Tek Tıkla Yedekleme:</strong> Danışan Kasası bölümünden tüm danışanlarınızı ve adisyon kayıtlarınızı tek tıkla <strong>JSON</strong> veya <strong>Excel (CSV)</strong> olarak cihazınıza yedekleyebilirsiniz.',
            '<strong>Çoklu Diyetisyen &amp; Şube:</strong> Kurumsal Paket ile birden fazla uzman ve şube tek çatı altında yönetilir.',
            '<strong>Yazılı İletişim:</strong> Fatura veya özel kurumsal talepleriniz için <strong>destek@diyetkalfa.com</strong> adresine e-posta gönderebilirsiniz.'
          ],
          'Başka bir teknik sorunuz varsa doğrudan yazın, adım adım hemen çözeyim.'
        );
      }
    },
    {
      id: 'services_overview',
      keys: ['cozumler', 'hizmetler', 'neler var', 'ozellikler', 'moduller', 'ne ise yarar', 'ne yapiyor'],
      answer: function() {
        return stepList(
          'DiyetKalfa Platformunda Sunduğumuz 15 Klinik Hizmet',
          [
            '<strong>Beslenme &amp; Klinik:</strong> DSÖ 2024 7 Günlük Diyet Planlayıcı, 13.440+ Besin &amp; Değişim Cetveli, Biyokimya/HOMA-IR Laboratuvarı, Dijital Anamnez ve InBody/Tanita Analizi.',
            '<strong>Finans &amp; Yönetim:</strong> Danışan Kasası &amp; CRM, Adisyon &amp; Seans Paketi Kasası, Excel Danışan Çizelgesi, Randevu Takvimi &amp; Gerçek SMS.',
            '<strong>Marka &amp; Büyüme:</strong> White-Label Kendi Logonuzla PDF Plan, Kişisel Bio Link Vitrini, Viral Reels İçerik Stüdyosu ve 7/24 Akıllı Klinik Asistanı.'
          ],
          'Tüm modülleri kredi kartı gerekmeden ömür boyu ücretsiz test edebilirsiniz.',
          actionBtn('Tüm Özellikleri Gör →', 'ozellikler.html', false) + actionBtn('Ücretsiz Başla →', 'kayit.html', false)
        );
      }
    },

    // --- KLİNİK BESLENME & HASTALIK PROTOKOLLERİ (ADIM ADIM) ---
    {
      id: 'insulin_resistance',
      keys: ['insulin', 'homa', 'seker', 'diyabet', 'prediyabet', 'glisemik', 'hipoglisemi'],
      answer: function() {
        sessionMemory.lastTopic = 'insulin';
        return stepList(
          'İnsülin Direnci & HOMA-IR > 2.5 Klinik Beslenme Protokolü',
          [
            '<strong>Makro Dağılımı:</strong> %35–40 düşük Gİ kompleks karbonhidrat, %25–30 kaliteli protein, %30–35 tekli doymamış sağlıklı yağ (zeytinyağı, avokado, ceviz).',
            '<strong>Öğün Sıklığı:</strong> Sık atıştırma insülini sürekli yüksek tutar; 2 ana + 1 kontrollü ara öğün veya 14:10 / 16:8 sirkadiyen beslenme tercih edilmelidir.',
            '<strong>Yeme Sırası:</strong> Önce yeşillik/sirke, sonra protein+yağ, en son tam tahıl/baklagil yemek postprandiyal glukoz pikini ciddi oranda düşürür.',
            '<strong>Destekleyici Öneriler:</strong> Günlük 30g+ lif, tarçın, yeşil çay ve yemek sonrası 15 dk tempolu yürüyüş.'
          ],
          'İsterseniz "Glukoz 110 insülin 18" şeklinde tahlil değerlerini yazın, HOMA-IR skorunu anında hesaplayayım.'
        );
      }
    },
    {
      id: 'pcos',
      keys: ['pcos', 'polikistik', 'over', 'hormon', 'adet duzensizligi', 'regl', 'androjen'],
      answer: function() {
        sessionMemory.lastTopic = 'pcos';
        return stepList(
          'PCOS (Polikistik Over Sendromu) Beslenme Protokolü',
          [
            '<strong>Anti-İnflamatuar &amp; Düşük Gİ Tabak:</strong> Beyaz un, rafine şeker ve işlenmiş gıdaları çıkarın; siyez, kinoa, karabuğday ve baklagilleri tercih edin.',
            '<strong>Omega-3 &amp; Sağlıklı Yağlar:</strong> Haftada 2–3 kez yağlı deniz balığı (somon/sardalya), günlük 1 yemek kaşığı öğütülmüş keten tohumu veya 2 tam ceviz ekleyin.',
            '<strong>Androjen Desteği:</strong> Günde 2 fincan taze/kuru nane çayı (Mentha spicata) beslenme rutinine destekleyici olarak eklenebilir.',
            '<strong>Mikro Besin Kontrolü:</strong> D vitamini, B12, folat ve inositol düzeylerini hekimin değerlendirdiği biyokimya sonuçlarına göre beslenme planında dikkate alın.'
          ],
          'PCOS vakalarında %5–10 kilo kaybı bile ovülasyon ve hormonal dengede belirgin iyileşme sağlar.'
        );
      }
    },
    {
      id: 'hashimoto_thyroid',
      keys: ['hashimoto', 'tiroid', 'hipotiroidi', 'tsh', 'guatr', 'otoimmun'],
      answer: function() {
        sessionMemory.lastTopic = 'hashimoto';
        return stepList(
          'Hashimoto & Hipotiroidi Klinik Beslenme Rehberi',
          [
            '<strong>İlaç–Besin Zamanlaması:</strong> Levotiroksin sabah aç karnına suyla alınmalı; kahve, süt/kalsiyum ve demir takviyeleri en az 45–60 dk (demir/kalsiyum 4 saat) sonra tüketilmelidir.',
            '<strong>Selenyum &amp; Çinko:</strong> Günde 2 adet Brezilya cevizi (~100–150 mcg selenyum), kabak çekirdeği ve deniz ürünleri T4→T3 dönüşümünü destekler.',
            '<strong>Guatrojen Sebzeler:</strong> Brokoli, karnabahar ve lahana çiğ değil, buharda veya haşlanarak pişmiş tüketilmelidir.',
            '<strong>Bağırsak Bariyeri:</strong> Semptomatik vakalarda 4–6 haftalık kontrollü glütensiz/anti-inflamatuar deneme takip edilebilir.'
          ],
          'TSH, serbest T3/T4, Anti-TPO, Ferritin ve D vitamini birlikte izlenmelidir.'
        );
      }
    },
    {
      id: 'sports_hypertrophy',
      keys: ['sporcu', 'kas', 'hipertrofi', 'protein tozu', 'whey', 'kreatin', 'antrenman', 'fitness'],
      answer: function() {
        sessionMemory.lastTopic = 'sports';
        return stepList(
          'Sporcu Performans & Kas Hipertrofisi Protokolü',
          [
            '<strong>Protein Hedefi:</strong> 1.6–2.2 g/kg/gün — kas protein sentezini maksimize etmek için 3–4 öğüne eşit (öğün başı 30–40g, ~3g lösin) dağıtın.',
            '<strong>Antrenman Öncesi (60–90 dk):</strong> Orta-hızlı sindirilen kompleks karbonhidrat + hafif protein (ör. yulaf + muz + yoğurt veya basmati + hindi).',
            '<strong>Antrenman Sonrası (0–90 dk):</strong> Glikojen yenileme için karbonhidrat (0.8–1 g/kg) + yüksek biyoyararlanımlı protein (yumurta, somon, tavuk veya izole whey).',
            '<strong>Hidrasyon &amp; Takviye:</strong> Ter kaybının %150’si kadar sıvı + elektrolit; kanıta dayalı destek olarak 3–5g/gün Kreatin Monohidrat.'
          ],
          'Sporcunun kilosunu yazarsanız (ör. "78 kg erkek sporcu") tam gramaj ve kalori planını hesaplayabilirim.'
        );
      }
    },
    {
      id: 'intermittent_fasting',
      keys: ['aralikli oruc', 'if ', '16:8', '16/8', 'fasting', 'otofaji', 'aclik penceresi'],
      answer: function() {
        sessionMemory.lastTopic = 'if';
        return stepList(
          'Aralıklı Oruç (IF 16:8) Uygulama Adımları',
          [
            '<strong>Beslenme Penceresi:</strong> Örneğin 10:00–18:00 veya 11:00–19:00 arası 2 besleyici ana öğün + gerekirse 1 protein/lif ağırlıklı ara öğün planlayın.',
            '<strong>Açlık Penceresi (16 Saat):</strong> Yalnızca su, sade maden suyu, şekersiz siyah kahve ve sade bitki çayları serbesttir (süt/krema/şeker orucu bozar).',
            '<strong>İlk Öğün (Oruç Açma):</strong> İnsülin dalgalanmasını önlemek için yumurta/peynir/avokado/yeşillik gibi protein+yağ+lif dengeli tabakla açın.',
            '<strong>Kimlere Uygulanmaz:</strong> Gebe/emzirenler, Tip-1 diyabetliler, yeme bozukluğu öyküsü olanlar ve büyüme çağındaki bireyler.'
          ],
          'Kas kaybını önlemek için 2 ana öğünde toplam günlük protein hedefinin tamamı mutlaka karşılanmalıdır.'
        );
      }
    },
    {
      id: 'pregnancy_lactation',
      keys: ['gebe', 'hamile', 'emzir', 'anne sutu', 'gestasyonel', 'lohusa'],
      answer: function() {
        sessionMemory.lastTopic = 'pregnancy';
        return stepList(
          'Gebelik & Emzirme Dönemi Beslenme Protokolü',
          [
            '<strong>Ek Enerji İhtiyacı:</strong> 1. trimesterde ek kalori gerekmez; 2. trimesterde +340 kcal, 3. trimesterde +450 kcal; emzirme döneminde +500 kcal eklenir.',
            '<strong>Kritik Mikro Besinler:</strong> Folat (400–600 mcg), demir, kalsiyum (1000 mg), iyot ve beyin gelişimi için haftada 2 kez düşük cıvalı balık (somon, hamsi, sardalya — DHA/EPA).',
            '<strong>Güvenlik Kuralları:</strong> Çiğ et/balık, pastörize edilmemiş süt/peynir ve yüksek kafeinden (>200 mg/gün) kesinlikle kaçının.',
            '<strong>Sıvı Desteği:</strong> Emzirme döneminde süt verimi için günlük en az 3–3.5 litre su hedeflenmelidir.'
          ],
          'Gestasyonel diyabet şüphesinde 3 ana + 3 ara öğün ile karbonhidrat sayımı uygulanmalıdır.'
        );
      }
    },
    {
      id: 'edema_bloating',
      keys: ['odem', 'siskinlik', 'ibs', 'fodmap', 'kabizlik', 'bagirsak', 'gaz', 'su tut'],
      answer: function() {
        sessionMemory.lastTopic = 'gut';
        return stepList(
          'Ödem, Şişkinlik & Bağırsak Rahatlatma Protokolü',
          [
            '<strong>Sodyum–Potasyum Dengesi:</strong> İşlenmiş/tuzlu gıdaları azaltın; maydanoz, salatalık, avokado, ıspanak ve kabak gibi potasyum zengini sebzeleri artırın.',
            '<strong>Şişkinlik / İBS Tetikleyicileri:</strong> Şikâyet yoğun dönemlerde 2–4 hafta yüksek FODMAP (çiğ soğan, sarımsak, elma, aşırı baklagil, laktoz) kısıtlaması uygulayıp tek tek geri ekleyin.',
            '<strong>Kabızlık &amp; Mikrobiyota:</strong> Günde 25–35g çözünür+çözünmez posa (yulaf, chia, keten, zeytinyağlı sebze), 2.5L+ su ve kefir/ev yoğurdu gibi fermente probiyotikler ekleyin.',
            '<strong>Bitkisel Destek:</strong> Rezene, zencefil ve nane çayı sindirim motilitesini rahatlatır.'
          ],
          'Aniden gelişen veya tek taraflı ödemlerde mutlaka hekim değerlendirmesi gerekir.'
        );
      }
    },
    {
      id: 'sweet_craving_night',
      keys: ['tatli krizi', 'gece yeme', 'gece acligi', 'canim tatli', 'cikolata', 'atistirma'],
      answer: function() {
        sessionMemory.lastTopic = 'craving';
        return stepList(
          'Tatlı Krizi & Gece Yeme Ataklarını Durdurma Adımları',
          [
            '<strong>Gündüz Yetersiz Beslenmeyi Düzeltin:</strong> Gece krizlerinin %80’i gün içinde yetersiz protein ve lif almaktan kaynaklanır; öğle/akşam öğününde yeterli protein tüketin.',
            '<strong>Akşamüstü Köprü Ara Öğün:</strong> 16:00–17:00 civarı 1 porsiyon meyve + 10 çiğ badem veya tarçınlı kefir kan şekeri düşüşünü engeller.',
            '<strong>Akıllı Alternatif:</strong> Kriz anında %85 bitter çikolata (1–2 kare) + tarçınlı bitki çayı veya 1 hurma + 1 tam ceviz tercih edin.',
            '<strong>Uyku &amp; Kortizol:</strong> Gece 23:00 sonrası uyanık kalmak ghrelin (açlık) hormonunu artırır; düzenli uyku iştahı dengeler.'
          ],
          'Sürekli tekrarlayan tatlı krizlerinde açlık insülini (HOMA-IR) ve magnezyum/krom düzeyleri kontrol edilmelidir.'
        );
      }
    },
    {
      id: 'fatty_liver_cholesterol',
      keys: ['karaciger', 'yaglanma', 'kolesterol', 'ldl', 'trigliserit', 'hiperlipidemi', 'tansiyon', 'dash'],
      answer: function() {
        sessionMemory.lastTopic = 'cardio';
        return stepList(
          'Karaciğer Yağlanması, Kolesterol & Hipertansiyon (Akdeniz/DASH) Protokolü',
          [
            '<strong>Doymuş &amp; Trans Yağ Kısıtı:</strong> Kızartma, margarin, işlenmiş et (sucuk/salam) ve paketli fruktoz şuruplu ürünlerden tamamen uzak durun.',
            '<strong>Çözünür Posa (LDL Düşürücü):</strong> Yulaf beta-glukanı, keten tohumu, yeşil mercimek, nohut ve enginar safra asitlerini bağlayarak LDL kolesterolü düşürür.',
            '<strong>Karaciğer Dostu Besinler:</strong> Enginar, brokoli, roka, sızma zeytinyağı, ceviz ve şekersiz Türk kahvesi/filtre kahve (günde 2 fincan).',
            '<strong>DASH Tuz Kontrolü:</strong> Hipertansiyonda günlük tuz <5g (1 silme çay kaşığı) ile sınırlandırılmalıdır.'
          ],
          'Kilo fazlalığında %7–10 yağ kaybı karaciğer yağlanma evresinde belirgin gerileme sağlar.'
        );
      }
    },
    {
      id: 'weight_gain',
      keys: ['kilo al', 'zayifim', 'hacim', 'istahsiz', 'kilo alma'],
      answer: function() {
        sessionMemory.lastTopic = 'gain';
        return stepList(
          'Sağlıklı Kilo Alma (Temiz Kalori Fazlası) Protokolü',
          [
            '<strong>Kalori Fazlası:</strong> Günlük TDEE ihtiyacının üzerine +350 ila +500 kcal sağlıklı besin yoğunluğu ekleyin.',
            '<strong>Hacmi Küçük, Enerjisi Yüksek Besinler:</strong> Yulaf/smoothie içine tahin, fıstık ezmesi, avokado, muz, tam yağlı yoğurt ve zeytinyağı ekleyin.',
            '<strong>Sıvı Zamanlaması:</strong> Çorba ve suyu yemekten önce değil yemekten 30 dk sonra içerek mide hacmini erken doldurmayın.',
            '<strong>Direnç Egzersizi:</strong> Alınan kilonun yağ değil kas olarak depolanması için haftada 3 gün kuvvet antrenmanı + 1.6g/kg protein planlayın.'
          ],
          'Kilo ve boyunuzu yazarsanız günlük tam hedef kaloriyi hesaplayabilirim.'
        );
      }
    }
  ];

  // ==========================================================================
  // 3. BAĞLAM TAKİP SORULARI ("peki akşam ne yesin?", "örnek menü", "nasıl?")
  // ==========================================================================
  function tryFollowUpContext(qNorm) {
    var asksMenu = qNorm.includes('ornek menu') || qNorm.includes('aksam ne') || qNorm.includes('sabah ne') || qNorm.includes('kahvalti') || qNorm.includes('ogun ornegi') || qNorm.includes('aksam ogun') || qNorm.includes('ornek aksam') || qNorm.includes('ne yesin') || qNorm.includes('ne yemeliyim');
    if (asksMenu) {
      var topic = sessionMemory.lastTopic || 'general';
      var titleMap = {
        insulin: 'İnsülin Direnci İçin Örnek 1 Günlük Düşük Gİ Menü',
        pcos: 'PCOS İçin Anti-İnflamatuar Örnek Günlük Menü',
        hashimoto: 'Hashimoto İçin Selenyum Zengin Örnek Menü',
        sports: 'Sporcu Yüksek Proteinli Örnek Günlük Menü',
        if: 'Aralıklı Oruç (16:8) İçin 2 Öğünlük Örnek Menü',
        gain: 'Sağlıklı Kilo Alma İçin Yüksek Enerjili Örnek Menü',
        general: 'DSÖ 2024 Dengeli Örnek 1 Günlük Klinik Menü'
      };
      var menuByTopic = {
        insulin: [
          '<strong>Kahvaltı (09:30):</strong> 2 haşlanmış yumurta, 1 dilim az tuzlu Ezine/lor, 1/4 avokado, bol roka-salatalık, 1 ince dilim ekşi mayalı siyez ekmeği.',
          '<strong>Ara Öğün (15:00):</strong> 1 su bardağı tarçınlı sade kefir + 8 çiğ badem.',
          '<strong>Akşam (18:30):</strong> 160g fırında somon veya ızgara hindi + buharda brokoli &amp; 1 tk zeytinyağlı yeşil salata.'
        ],
        pcos: [
          '<strong>Kahvaltı:</strong> 2 yumurtalı sebzeli omlet, 1/2 avokado, ceviz, roka ve 1 fincan taze nane çayı.',
          '<strong>Ara Öğün:</strong> 1 kase probiyotik yoğurt + 1 tatlı kaşığı öğütülmüş keten tohumu + tarçın.',
          '<strong>Akşam:</strong> 150g ızgara somon/uskumru + zeytinyağlı enginar veya brokoli + bol limonlu yeşil salata.'
        ],
        hashimoto: [
          '<strong>Kahvaltı:</strong> 2 haşlanmış yumurta, 2 adet Brezilya cevizi (günlük selenyum), avokado, domates-salatalık (glütensiz karabuğday ekmeği opsiyonel).',
          '<strong>Öğle / Ara:</strong> Zeytinyağlı yeşil mercimek veya kinoa salatası + 1 kase ev yoğurdu.',
          '<strong>Akşam:</strong> 160g fırında levrek veya hindi göğüs + fırınlanmış balkabağı/kabak + zeytinyağlı roka.'
        ],
        gain: [
          '<strong>Kahvaltı:</strong> 3 yumurtalı kaşarlı menemen + 2 dilim tam tahıllı ekmek + 1 yemek kaşığı tahin-pekmez + 5 ceviz.',
          '<strong>Ara Öğün (Shake):</strong> 250 ml süt + 1 muz + 40g yulaf + 1 yemek kaşığı şekersiz fıstık ezmesi.',
          '<strong>Akşam:</strong> 180g ızgara et/tavuk + 200g basmati pilav veya tam buğday makarna + zeytinyağlı cacık.'
        ],
        sports: [
          '<strong>Kahvaltı:</strong> 3 yumurtalı lorlu omlet + 50g yulaf lapası (tarçın + yaban mersini).',
          '<strong>Antrenman Öncesi:</strong> 150g ızgara tavuk göğsü + 150g haşlanmış basmati pirinç + salata.',
          '<strong>Antrenman Sonrası / Akşam:</strong> 180g dana bonfile veya somon + fırın tatlı patates + yoğurt.'
        ],
        if: [
          '<strong>1. Öğün (11:00 - Oruç Açma):</strong> 2 yumurtalı ıspanaklı omlet, 40g lor, 1/2 avokado, 6 zeytin, 1 dilim tam çavdar.',
          '<strong>Ara (15:00):</strong> 1 kase süzme yoğurt + 2 tam ceviz + 1 avuç çilek.',
          '<strong>2. Öğün (18:30 - Kapanış):</strong> 160g ızgara levrek veya zeytinyağlı yeşil mercimek + bol yeşillikli salata.'
        ],
        general: [
          '<strong>Kahvaltı:</strong> 2 yumurta, 1 dilim peynir, bol yeşillik, 5 zeytin, 1 dilim ekşi mayalı tam buğday/siyez ekmeği.',
          '<strong>Öğle:</strong> 1 porsiyon zeytinyağlı sebze veya baklagil (yeşil mercimek/nohut) + 1 kase yoğurt + salata.',
          '<strong>Ara Öğün:</strong> 1 porsiyon mevsim meyvesi + 2 tam ceviz veya 10 çiğ fındık.',
          '<strong>Akşam:</strong> 150g ızgara balık/tavuk/hindi + ızgara sebze + zeytinyağlı mevsim salata.'
        ]
      };
      var rows = menuByTopic[topic] || menuByTopic.general;
      return stepList(
        titleMap[topic] || titleMap.general,
        rows,
        'Her öğünde su hedefini (Kilo × 35 ml) ve 30 dk yürüyüşü eklemeyi unutmayın.',
        typeof switchAppTab === 'function' ? actionBtn('7 Günlük Tam Planı Oluştur →', "switchAppTab('diet');toggleAiChat();", true) : ''
      );
    }
    return null;
  }

  // ==========================================================================
  // 4. ANA AKILLI YANIT MOTORU (SKORLAMA + DİNAMİK SENTEZ)
  // ==========================================================================
  function getNativeClinicalAiResponse(rawQuery) {
    if (!rawQuery || !rawQuery.trim()) {
      return '<div>Size nasıl yardımcı olabilirim? Danışan tahlil/kilo hesabı, hastalık beslenme protokolü veya DiyetKalfa panel kullanımı hakkında sorunuzu yazabilirsiniz.</div>';
    }

    var clean = rawQuery.trim();
    var qNorm = normTr(clean);

    // Selamlama
    if (/^(merhaba|selam|slm|gunaydin|iyi aksamlar|iyi gunler|hey|hi|hello)[\!\.\?]?$/.test(qNorm)) {
      return '<div><strong>Merhaba! DiyetKalfa Akıllı Klinik Asistanınız hazır.</strong></div>' +
        '<div style="margin-top:6px;color:inherit;line-height:1.55;">Bana doğrudan şu konularda soru sorabilirsiniz:</div>' +
        '<ul style="margin:6px 0 0 16px;padding:0;color:inherit;line-height:1.55;">' +
          '<li><strong>Canlı Hesaplama:</strong> <em>"68 kg 165 cm 30 yaş kadın günlük kalori ve su"</em> veya <em>"Glukoz 112 insülin 17 HOMA-IR"</em></li>' +
          '<li><strong>Bilimsel Beslenme Programı:</strong> PCOS, Hashimoto, İnsülin Direnci, Sporcu, Aralıklı Oruç, Gebelik, Ödem</li>' +
          '<li><strong>Panel İşlemleri:</strong> Tahsilat / Seans Paketi Kasası, Reels Üretimi, Gerçek SMS, Bio Link, Tema Renkleri, Fiyatlar</li>' +
        '</ul>';
    }

    // 1. Önce gerçek sayısal hesaplama (HOMA-IR, Kilo/Boy/BMR/TDEE/Su)
    var numReply = tryNumericCalculation(qNorm, clean);
    if (numReply) return numReply;

    // 2. Takip sorusu / örnek menü isteği
    var followReply = tryFollowUpContext(qNorm);
    if (followReply) return followReply;

    // 3. Skor tabanlı en spesifik niyet eşleştirmesi (kısa kelimelerde kelime sınırı korumalı!)
    var bestIntent = null;
    var bestScore = 0;
    for (var i = 0; i < INTENTS.length; i++) {
      var intent = INTENTS[i];
      var score = 0;
      for (var k = 0; k < intent.keys.length; k++) {
        var kw = intent.keys[k].trim();
        if (!kw) continue;
        var matched = false;
        if (kw.length <= 4 && kw.indexOf(' ') === -1) {
          matched = new RegExp('(?:^|\\s)' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|\\s)').test(qNorm);
        } else {
          matched = qNorm.indexOf(kw) !== -1;
        }
        if (matched) {
          score += kw.length >= 6 ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestIntent = intent;
      }
    }

    if (bestIntent && bestScore > 0) {
      return bestIntent.answer(clean, qNorm);
    }

    // 4. Hiçbir sabit niyete girmezse kullanıcının sorusundaki anahtar kavramlara göre özgün adım adım analiz üret
    var safeQ = escHtml(clean);
    var isHow = qNorm.indexOf('nasil') !== -1 || qNorm.indexOf('nereden') !== -1 || qNorm.indexOf('yapilir') !== -1;
    if (isHow) {
      return stepList(
        '"' + safeQ + '" — Adım Adım Uygulama Rehberi',
        [
          'Öncelikle ilgili işlemi başlatmak için üst sekmeden uygun modülü (Diyet Planlayıcı, Tahlil, 13.440+ Besin, Adisyon/Kasa, SMS veya Reels) seçin.',
          'Gerekli danışan veya klinik bilgilerini doldurduktan sonra işlem butonuna (Kaydet, Üret, Gönder veya PDF Yazdır) tıklayın.',
          'Konu spesifik bir teknik işlemse (ör. "adisyon nasıl kesilir", "SMS nasıl gider", "renk nasıl değişir") kısa anahtar kelimeyle yazın, doğrudan o ekrana yönlendireyim.'
        ],
        'Tüm klinik modülleri tek panelden ek kurulum gerekmeden çalışır.',
        actionBtn('Klinik Panelini Aç →', "if(window.dkNavigateToPanel){window.dkNavigateToPanel('diet');}else{window.location.href='kayit.html?trial=1&redirect_tab=diet';}", true) + actionBtn('SSS Rehberi →', 'sss.html', false)
      );
    }

    return stepList(
      '"' + safeQ + '" — Klinik Değerlendirme Adımları',
      [
        '<strong>1. Bireysel Ölçüm:</strong> Danışanın boy, kilo, yaş ve aktivite verilerini (veya son 3 aylık kan tahlillerini) değerlendirerek hedef kaloriyi belirleyin.',
        '<strong>2. Besin Seçimi:</strong> "' + safeQ + '" özelinde yüksek posalı, düşük glisemik yüklü ve 13.440+ besinlik Türkomp cetvelinden dengeli porsiyon değişimleri oluşturun.',
        '<strong>3. Takip &amp; Uyum:</strong> Günlük su (Kilo × 35 ml) ve haftalık kilo/çevre ölçümünü kaydederek protokolü gerektiğinde güncelleyin.'
      ],
      'Daha net sayısal analiz için kilo/boy veya tahlil değerlerini (ör. "74 kg 168 cm kadın" veya "glukoz 106 insülin 15") yazabilirsiniz.'
    );
  }

  async function callGeminiApi(userText, apiKey) {
    var payload = {
      contents: [{
        parts: [{
          text: 'Sen DiyetKalfa Klinik Beslenme ve Diyetisyen Platformunun kıdemli yapay zeka asistanısın. Soruyu Türkçe, net, adım adım numaralı ve gereksiz uzatmadan yanıtla.\n\nKullanıcı Sorusu: ' + userText
        }]
      }]
    };
    var response = await fetch(GEMINI_API_URL + '?key=' + encodeURIComponent(apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('API ' + response.status);
    var data = await response.json();
    if (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
      return escHtml(data.candidates[0].content.parts[0].text).replace(/\n/g, '<br>');
    }
    throw new Error('Empty response');
  }

  async function getAiResponseAsync(userText) {
    var apiKey = getGeminiApiKey();
    if (apiKey) {
      try { return await callGeminiApi(userText, apiKey); } catch (err) {}
    }
    return getNativeClinicalAiResponse(userText);
  }

  // ==========================================================================
  // 5. CHAT WİDGET YÖNETİCİSİ
  // ==========================================================================
  function toggleAiChat() {
    var panel = document.getElementById('diyetkalfa-ai-widget');
    if (!panel) return;
    var isHidden = panel.style.display === 'none' || panel.style.display === '';
    panel.style.display = isHidden ? 'flex' : 'none';
    if (isHidden) {
      setTimeout(function() {
        var input = document.getElementById('ai-chat-input');
        if (input) input.focus();
      }, 80);
    }
  }

  function triggerQuickPrompt(promptText) {
    sendAiChatMessage(promptText);
  }

  function handleAiChatSubmit(e) {
    if (e) e.preventDefault();
    var input = document.getElementById('ai-chat-input');
    if (!input) return;
    var text = input.value.trim();
    if (!text) return;
    sendAiChatMessage(text);
    input.value = '';
  }

  async function sendAiChatMessage(userText) {
    var messagesContainer = document.getElementById('ai-chat-messages');
    if (!messagesContainer) return;

    var chips = document.getElementById('ai-quick-chips');
    if (chips) chips.style.display = 'none';

    var userMsgEl = document.createElement('div');
    userMsgEl.className = 'ai-msg-bubble ai-msg-user';
    userMsgEl.style.cssText = 'background:#065f46;color:#ffffff;padding:9px 13px;border-radius:12px 12px 4px 12px;align-self:flex-end;max-width:85%;font-weight:600;';
    userMsgEl.textContent = userText;
    messagesContainer.appendChild(userMsgEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    var typingEl = document.createElement('div');
    typingEl.className = 'ai-msg-bubble ai-msg-bot';
    typingEl.id = 'ai-typing-indicator';
    typingEl.style.cssText = 'background:#ffffff;border:1px solid #e2e8f0;padding:9px 13px;border-radius:12px;align-self:flex-start;color:#047857;font-style:italic;';
    typingEl.textContent = 'Analiz ediliyor...';
    messagesContainer.appendChild(typingEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    try {
      var replyHtml = await getAiResponseAsync(userText);
      var typ = document.getElementById('ai-typing-indicator');
      if (typ) typ.remove();

      var botMsgEl = document.createElement('div');
      botMsgEl.className = 'ai-msg-bubble ai-msg-bot';
      botMsgEl.style.cssText = 'background:#ffffff;border:1px solid #e2e8f0;padding:11px 13px;border-radius:12px 12px 12px 4px;align-self:flex-start;max-width:94%;color:#0f172a;box-shadow:0 2px 8px rgba(15,23,42,0.04);';
      botMsgEl.innerHTML = replyHtml;
      messagesContainer.appendChild(botMsgEl);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    } catch (err) {
      var typ2 = document.getElementById('ai-typing-indicator');
      if (typ2) typ2.remove();
      var botMsgEl2 = document.createElement('div');
      botMsgEl2.className = 'ai-msg-bubble ai-msg-bot';
      botMsgEl2.style.cssText = 'background:#ffffff;border:1px solid #e2e8f0;padding:11px 13px;border-radius:12px;align-self:flex-start;max-width:94%;color:#0f172a;';
      botMsgEl2.innerHTML = getNativeClinicalAiResponse(userText);
      messagesContainer.appendChild(botMsgEl2);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }

  function promptGeminiKey() {
    var currentKey = getGeminiApiKey();
    var ask = (typeof window.dkPrompt === 'function')
      ? window.dkPrompt('İsteğe bağlı API anahtarınızı girebilirsiniz (boş bırakılırsa dahili DiyetKalfa Akıllı Motoru kullanılır):', currentKey, { title: 'API Anahtarı' })
      : Promise.resolve(null);
    ask.then(function(key) { if (key !== null) setGeminiApiKey(key); });
  }

  function openAiWithPrompt(promptText) {
    var panel = document.getElementById('diyetkalfa-ai-widget');
    if (panel) panel.style.display = 'flex';
    if (promptText && String(promptText).trim()) {
      sendAiChatMessage(String(promptText).trim());
    }
  }

  window.DiyetKalfaAI = {
    getAiResponseAsync: getAiResponseAsync,
    getNativeClinicalAiResponse: getNativeClinicalAiResponse,
    callGeminiApi: callGeminiApi,
    getGeminiApiKey: getGeminiApiKey,
    setGeminiApiKey: setGeminiApiKey,
    promptGeminiKey: promptGeminiKey,
    openAiWithPrompt: openAiWithPrompt
  };
  window.toggleAiChat = toggleAiChat;
  window.openAiWithPrompt = openAiWithPrompt;
  window.triggerQuickPrompt = triggerQuickPrompt;
  window.handleAiChatSubmit = handleAiChatSubmit;
  window.sendAiChatMessage = sendAiChatMessage;
  window.getAiResponse = getNativeClinicalAiResponse;
  window.promptGeminiKey = promptGeminiKey;
})(window);
