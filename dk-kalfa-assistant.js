/* ========================================================================== */
/* KALFA — DİYETKALFA İLERİ ZEKA DİJİTAL REHBER (12 KATEGORİ + DESTEK TALEBİ) */
/* ========================================================================== */
(function () {
  var HISTORY_KEY = 'dk_kalfa_chat_history_v1';
  var TICKETS_KEY = 'dk_kalfa_support_tickets_v1';

  function normalizeTr(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .replace(/İ/g, 'i')
      .replace(/ş/g, 's')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getPageContext() {
    var path = (window.location.pathname || '').toLowerCase();
    if (path.indexOf('fiyatlar') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. Paketler, 6 aylık (%15) ve yıllık (%25) avantajlar veya çalışma düzeninize en uygun plan hakkında anında yardımcı olabilirim.',
        chips: ['Hangi paket bana uygun?', 'Fiyatlar ve yıllık avantajlar neler?', 'Ücretsiz planda neler var?', 'İade ve paket yükseltme nasıl çalışır?']
      };
    }
    if (path.indexOf('panel') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. 7 günlük A4 PDF çıktısı, 7 günlük su takip çizelgesi, danışan kotası veya paket yükseltme hakkında sorularınızı yanıtlayabilirim.',
        chips: ['A4 PDF ve su takip çizelgesi nasıl alınır?', 'Kilitli modülleri nasıl açarım?', 'Verilerim KVKK kapsamında güvende mi?', 'Kurumsal pakette neler açık?']
      };
    }
    if (path.indexOf('kayit') >= 0 || path.indexOf('odeme') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. Hesap kurulumu, 3D Secure kart ödemesi, e-Fatura veya paket seçimi konusunda merak ettiklerinizi sorabilirsiniz.',
        chips: ['Hangi paket bana uygun?', 'Ödeme ve 3D Secure nasıl çalışır?', 'Ücretsiz plan sınırları neler?', 'İade koşulları neler?']
      };
    }
    if (path.indexOf('ozellikler') >= 0 || path.indexOf('cozumler') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. DSÖ 2024, Türkomp 13.440+, HOMA-IR, BIA grafikleri, A4 PDF ve yerel KVKK kasası hakkında tüm detayları anında paylaşabilirim.',
        chips: ['Bilimsel altyapı (DSÖ & Türkomp) nedir?', 'HOMA-IR ve BIA hangi pakette?', 'A4 PDF ve su takip çizelgesi nasıl?', 'Canlı demoyu nasıl incelerim?']
      };
    }
    return {
      greeting: 'Merhaba, ben <strong>Kalfa</strong> — DiyetKalfa Akıllı Dijital Rehberiniz. Paket seçimi, güncel fiyatlar, KVKK yerel güvenlik ve modüller hakkında 7/24 anında yanıt alabilirsiniz.',
      chips: ['Hangi paket bana uygun?', 'Fiyatlar ve yıllık avantajlar neler?', 'Verilerim KVKK kapsamında güvende mi?', 'İade ve paket yükseltme nasıl çalışır?']
    };
  }

  var INTENTS = [
    {
      id: 'pricing',
      keys: ['fiyat', 'ucret', 'kac tl', 'ne kadar', 'aylik', 'yillik', '6 aylik', 'indirim', 'avantaj', 'kdv', 'tarife', 'butce', 'odeme tutar'],
      answer:
        '<strong>Güncel Kalfa Lisans Fiyatları (%20 KDV Dahil):</strong><br>' +
        '• <strong>Kalfa Ücretsiz:</strong> ₺0 (Ömür Boyu | 3 Kayıtlı Danışan | 3 Modül)<br>' +
        '• <strong>Kalfa Başlangıç (6 Modül, Sınırsız Danışan):</strong> Aylık <strong>₺1.250</strong> | 6 Aylık <strong>₺6.300</strong> (₺1.050/ay) | Yıllık <strong>₺11.400</strong> (₺950/ay)<br>' +
        '• <strong>Kalfa Profesyonel (9 Modül, Sınırsız Danışan):</strong> Aylık <strong>₺2.200</strong> | 6 Aylık <strong>₺11.100</strong> (₺1.850/ay) | Yıllık <strong>₺19.800</strong> (₺1.650/ay)<br>' +
        '• <strong>Kalfa Kurumsal (Önerilen — 12 Tam Modül, Sınırsız Danışan):</strong> Aylık <strong>₺3.300</strong> | 6 Aylık <strong>₺16.800</strong> (₺2.800/ay) | Yıllık <strong>₺30.000</strong> (₺2.500/ay)',
      cta: { label: 'Paketleri Karşılaştır →', href: 'fiyatlar.html' }
    },
    {
      id: 'recommend',
      keys: ['hangi paket', 'bana uygun', 'hangisini sec', 'oneri', 'tavsiye', 'karsilastir', 'fark nedir', 'farklari', 'ihtiyac'],
      answer:
        '<strong>Çalışma Düzeninize Göre Paket Önerisi:</strong><br>' +
        '• Sistemi denemek istiyorsanız: <strong>Kalfa Ücretsiz</strong> (3 danışan, 3 temel modül).<br>' +
        '• Yoğun menü, pazar listesi ve özel antetli A4 PDF odaklıysanız: <strong>Kalfa Başlangıç</strong> (₺1.250/ay — 6 modül, sınırsız danışan).<br>' +
        '• HOMA-IR biyokimya, BIA grafikleri ve randevu takibi aktifse: <strong>Kalfa Profesyonel</strong> (₺2.200/ay — 9 modül, sınırsız danışan).<br>' +
        '• Tahsilat, Bio Link, Reels Stüdyosu dahil tüm 12 modülde tam kontrol için: <strong>Kalfa Kurumsal (Önerilen)</strong> (₺3.300/ay).',
      cta: { label: 'Kalfa Kurumsal ile Başla →', href: 'kayit.html?paket=kurumsal' }
    },
    {
      id: 'free_limits',
      keys: ['ucretsiz', 'bedava', 'kota', '3 danisan', 'sinir', 'deneme', 'yukselt', 'gecis', 'silinir mi'],
      answer:
        '<strong>Kalfa Ücretsiz Plan Sınırları & Yükseltme:</strong><br>' +
        'Kart bilgisi istenmeden ömür boyu ₺0 kullanılır. Toplam <strong>3 kayıtlı danışan hakkı</strong> (kalıcı 3 slot), <strong>3 adet 7 günlük plan çıktısı kotası</strong> ve standart DiyetKalfa antetli A4 çıktı içerir. Ücretli pakete geçtiğinizde mevcut danışan verileriniz hiç silinmeden tüm seçili modüller anında açılır.',
      cta: { label: 'Kayıt Ekranına Git →', href: 'kayit.html?trial=1' }
    },
    {
      id: 'kvkk',
      keys: ['kvkk', 'guven', 'veri', 'sunucu', 'bulut', 'saklan', 'gizli', 'yedek', 'localstorage', 'silin'],
      answer:
        '<strong>6698 Sayılı KVKK & Yerel Kasa Mimarisi:</strong><br>' +
        'Danışan dosyaları, anamnez yanıtları, kan tahlilleri ve beslenme planları harici sunuculara gönderilmez; tamamen kendi cihazınızdaki yerel kasada saklanır. İstediğiniz an tek tıkla <strong>JSON / Excel</strong> yedek alabilirsiniz.',
      cta: { label: 'Özellikleri İncele →', href: 'ozellikler.html' }
    },
    {
      id: 'science',
      keys: ['bilimsel', 'dso', 'who', 'turkomp', 'tuber', 'kalori', 'makro', 'besin', '13440', '13 440', 'degisim'],
      answer:
        '<strong>Bilimsel Referans Altyapısı:</strong><br>' +
        'Enerji, makro, günlük tuz (<5g), lif (>25g) ve su (Kilo × 35 ml) hesaplamaları <strong>DSÖ 2024</strong> ve <strong>TÜBER</strong> kılavuzlarına dayanır. Besin aramaları ve porsiyon eşdeğerlikleri <strong>13.440+ Türkomp</strong> ulusal veri tabanından beslenir.',
      cta: { label: 'Canlı Demoyu Aç →', href: 'demo.html' }
    },
    {
      id: 'pdf_water',
      keys: ['pdf', 'a4', 'yazdir', 'cikti', 'antet', 'logo', 'su', 'matara', 'hidrasyon', 'cizelge'],
      answer:
        '<strong>Kurumsal Antetli A4 PDF & 7 Günlük Su Takip Çizelgesi:</strong><br>' +
        'Ücretli paketlerde kendi merkez logonuz ve seçili tema renginizle (Zümrüt, Safir, Mürdüm, Adaçayı veya özel renk) 7 günlük program, makro özeti ve danışanın kalemle işaretleyebileceği <strong>7 Günlük 250 ml Su Takip Çizelgesi</strong> tek tıkla sayfa bölünmeden A4 PDF olarak üretilir.',
      cta: { label: 'Canlı A4 Stüdyosunu Gör →', href: 'index.html#dk-home-a4-studio' }
    },
    {
      id: 'modules',
      keys: ['homa', 'biyokimya', 'tahlil', 'bia', 'inbody', 'vucut', 'tahsilat', 'seans', 'biolink', 'bio link', 'reels', 'pazar', 'randevu', 'anamnez', 'modul'],
      answer:
        '<strong>Klinik, Analiz & Büyüme Modülleri Dağılımı:</strong><br>' +
        '• <strong>Başlangıç (6 Modül):</strong> 7 Günlük Planlayıcı, Türkomp & Değişim, Cam Matara, Dijital Anamnez, Pazar Listesi, Özel A4 PDF.<br>' +
        '• <strong>Profesyonel (+3 Modül = 9):</strong> Biyokimya & HOMA-IR, Vücut Analizi & BIA Grafikleri, Randevu Takvimi & WhatsApp/SMS Taslağı + Excel/CSV.<br>' +
        '• <strong>Kurumsal (+3 Modül = 12 Tam):</strong> Seans & Tahsilat Yönetimi, Kişisel Bio Link Vitrini, Tekrarsız Reels & İçerik Stüdyosu.',
      cta: { label: 'Tüm Çözümleri İncele →', href: 'cozumler.html?modul=beslenme-planlayici' }
    },
    {
      id: 'payment',
      keys: ['odeme', 'kart', '3d secure', 'fatura', 'efatura', 'e fatura', 'earsiv', 'taksit', 'pos', 'satin al', 'abonelik'],
      answer:
        '<strong>3D Secure Kartlı Ödeme & Kurumsal e-Fatura:</strong><br>' +
        'Kredi veya banka kartınızla 256-Bit SSL ve <strong>3D Secure Banka Onayı</strong> üzerinden saniyeler içinde abone olabilirsiniz. Ödeme doğrulandığı an seçili paketinizin tüm modülleri otomatik açılır ve şahsınız veya şirketiniz adına resmi <strong>e-Arşiv / e-Fatura</strong> düzenlenir.',
      cta: { label: 'Paketi Seç ve Başla →', href: 'kayit.html?paket=kurumsal' }
    },
    {
      id: 'refund',
      keys: ['iade', 'iptal', 'cayma', 'geri odeme', '14 gun', 'adil kullanim'],
      answer:
        '<strong>14 Gün İade & Adil Kullanım Koşulları:</strong><br>' +
        '6502 sayılı Kanun kapsamında satın alma sonrası ilk 14 gün içinde destek@diyetkalfa.com üzerinden iade talebi iletebilirsiniz. Adil Kullanım Kuralı gereği ücretli pakete geçtikten sonra <strong>3\'ten fazla danışan kaydı veya 3\'ten fazla A4 PDF çıktısı</strong> üretildiğinde dijital hizmet fiilen tüketilmiş sayılır.',
      cta: { label: 'SSS Sayfasını İncele →', href: 'sss.html' }
    },
    {
      id: 'device',
      keys: ['kurulum', 'indir', 'program', 'telefon', 'mobil', 'tablet', 'ipad', 'mac', 'windows', 'cihaz', 'uygulama'],
      answer:
        '<strong>Kurulumsuz Her Cihazdan Erişim:</strong><br>' +
        'DiyetKalfa %100 tarayıcı tabanlıdır; hiçbir program kurulumu gerektirmez. Windows, Mac, iPad ve akıllı telefon tarayıcılarından hesabınıza anında giriş yapabilirsiniz.',
      cta: { label: 'Canlı Demoyu Dene →', href: 'demo.html' }
    },
    {
      id: 'enterprise',
      keys: ['sube', 'ekip', 'coklu', 'klinik', 'kurumsal', 'sekreter', 'destek', 'iletisim', 'mail'],
      answer:
        '<strong>Kurumsal Lisanslama & Çoklu Uzman Yönetimi:</strong><br>' +
        '<strong>Kalfa Kurumsal</strong> paketi (₺3.300/ay | Yıllık ₺30.000) sınırsız danışan ve 12 modülün tamamıyla beslenme merkezleri için eksiksiz tam pakettir. Çoklu şube veya özel kurumsal talepleriniz için doğrudan <strong>destek@diyetkalfa.com</strong> adresinden veya aşağıdan talep oluşturarak bize ulaşabilirsiniz.',
      cta: { label: 'Kalfa Kurumsal ile Başla →', href: 'kayit.html?paket=kurumsal' }
    }
  ];

  function analyzeQuery(text) {
    var norm = normalizeTr(text);
    if (!norm) return null;
    var best = null;
    var bestScore = 0;
    INTENTS.forEach(function (intent) {
      var score = 0;
      intent.keys.forEach(function (kw) {
        if (norm.indexOf(kw) !== -1) {
          score += kw.length > 5 ? 3 : 2;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = intent;
      }
    });
    if (best && bestScore >= 2) return best;
    return null;
  }

  function loadHistory() {
    try {
      var raw = sessionStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function saveHistory(arr) {
    try { sessionStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(-30))); } catch (e) {}
  }

  function injectKalfaUI() {
    if (document.getElementById('dk-kalfa-root')) return;

    // Hide legacy floating AI / Destek Asistanı widgets cleanly so only Kalfa is shown
    ['diyetkalfa-ai-widget'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentElement) el.parentElement.style.display = 'none';
    });
    document.querySelectorAll('button[onclick*="toggleAiChat"]').forEach(function (b) {
      if (b.closest('[style*="position: fixed"]')) b.closest('[style*="position: fixed"]').style.display = 'none';
    });

    var style = document.createElement('style');
    style.id = 'dk-kalfa-css';
    style.textContent =
      '#dk-kalfa-root { position: fixed; right: 22px; bottom: 22px; z-index: 10040; font-family: "Inter", system-ui, sans-serif; }\n' +
      '.dk-kalfa-fab { display: inline-flex; align-items: center; gap: 9px; height: 48px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(52, 211, 153, 0.35); background: linear-gradient(135deg, #063729 0%, #031c15 100%); color: #ffffff; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14.5px; font-weight: 800; cursor: pointer; box-shadow: 0 16px 36px -10px rgba(2, 17, 13, 0.55); transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease; }\n' +
      '.dk-kalfa-fab:hover { transform: translateY(-2px); box-shadow: 0 22px 44px -10px rgba(5, 150, 105, 0.5); }\n' +
      '.dk-kalfa-live-dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; box-shadow: 0 0 8px #34d399; }\n' +
      '.dk-kalfa-panel { position: fixed; right: 22px; bottom: 80px; width: 392px; max-width: calc(100vw - 24px); height: 550px; max-height: calc(100vh - 110px); background: #ffffff; border: 1px solid rgba(15, 23, 42, 0.1); border-radius: 22px; box-shadow: 0 32px 72px -18px rgba(2, 17, 13, 0.42); display: flex; flex-direction: column; overflow: hidden; opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(14px) scale(0.97); transition: opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.32s ease; }\n' +
      '.dk-kalfa-panel.is-open { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1); }\n' +
      '.dk-kalfa-head { background: linear-gradient(135deg, #063729 0%, #031c15 100%); color: #ffffff; padding: 16px 18px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }\n' +
      '.dk-kalfa-body { flex: 1; overflow-y: auto; padding: 16px; background: #f8fafc; display: flex; flex-direction: column; gap: 11px; }\n' +
      '.dk-kalfa-msg { max-width: 90%; padding: 11px 14px; border-radius: 15px; font-size: 13px; line-height: 1.55; word-wrap: break-word; }\n' +
      '.dk-kalfa-msg-bot { align-self: flex-start; background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; border-bottom-left-radius: 5px; box-shadow: 0 4px 12px -6px rgba(15,23,42,0.08); }\n' +
      '.dk-kalfa-msg-user { align-self: flex-end; background: linear-gradient(135deg, #059669 0%, #047857 100%); color: #ffffff; border-bottom-right-radius: 5px; font-weight: 500; }\n' +
      '.dk-kalfa-cta { display: inline-flex; align-items: center; gap: 5px; margin-top: 9px; padding: 7px 12px; border-radius: 9px; background: #ecfdf5; border: 1px solid rgba(5,150,105,0.28); color: #065f46; font-family: "Plus Jakarta Sans", sans-serif; font-size: 12px; font-weight: 700; text-decoration: none; }\n' +
      '.dk-kalfa-cta:hover { background: #059669; color: #ffffff; }\n' +
      '.dk-kalfa-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }\n' +
      '.dk-kalfa-chip { padding: 7px 11px; border-radius: 10px; border: 1px solid rgba(5,150,105,0.25); background: #ffffff; color: #065f46; font-family: "Plus Jakarta Sans", sans-serif; font-size: 11.5px; font-weight: 700; cursor: pointer; text-align: left; transition: all 0.18s ease; }\n' +
      '.dk-kalfa-chip:hover { background: #ecfdf5; border-color: #059669; }\n' +
      '.dk-kalfa-foot { display: flex; align-items: center; gap: 8px; padding: 11px 12px; background: #ffffff; border-top: 1px solid #e2e8f0; }\n' +
      '.dk-kalfa-inp { flex: 1; height: 40px; padding: 0 14px; border-radius: 12px; border: 1.5px solid #cbd5e1; font-size: 13px; color: #0f172a; outline: none; font-family: inherit; }\n' +
      '.dk-kalfa-inp:focus { border-color: #059669; }\n' +
      '.dk-kalfa-send { width: 40px; height: 40px; border-radius: 12px; border: none; background: #059669; color: #ffffff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }\n' +
      '@media print { #dk-kalfa-root { display: none !important; } }\n';
    document.head.appendChild(style);

    var ctx = getPageContext();
    var root = document.createElement('div');
    root.id = 'dk-kalfa-root';
    root.innerHTML =
      '<div id="dk-kalfa-panel" class="dk-kalfa-panel" role="dialog" aria-label="Kalfa Dijital Rehber">' +
        '<div class="dk-kalfa-head">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<div style="width:36px;height:36px;border-radius:11px;background:rgba(16,185,129,0.2);border:1px solid rgba(52,211,153,0.4);display:flex;align-items:center;justify-content:center;color:#6ee7b7;">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>' +
            '</div>' +
            '<div>' +
              '<div style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:15.5px;font-weight:800;line-height:1.15;">Kalfa</div>' +
              '<div style="font-size:11px;color:#6ee7b7;font-weight:600;">DiyetKalfa Akıllı Rehber | 7/24 Aktif</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" onclick="closeKalfa()" aria-label="Kapat" style="width:30px;height:30px;border-radius:8px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.08);color:#ffffff;font-size:16px;cursor:pointer;">&times;</button>' +
        '</div>' +
        '<div id="dk-kalfa-body" class="dk-kalfa-body"></div>' +
        '<form class="dk-kalfa-foot" onsubmit="window.dkKalfaSubmit(event)">' +
          '<input type="text" id="dk-kalfa-input" class="dk-kalfa-inp" placeholder="Kalfa\'ya bir soru sorun..." autocomplete="off">' +
          '<button type="submit" class="dk-kalfa-send" aria-label="Gönder">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>' +
          '</button>' +
        '</form>' +
      '</div>' +
      '<button type="button" id="dk-kalfa-fab" class="dk-kalfa-fab" onclick="toggleKalfa()" aria-label="Kalfa Dijital Rehberi Aç">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>' +
        '<span>Kalfa</span>' +
        '<span class="dk-kalfa-live-dot" aria-hidden="true"></span>' +
      '</button>';
    document.body.appendChild(root);

    renderInitialMessages(ctx);
  }

  function renderInitialMessages(ctx) {
    var body = document.getElementById('dk-kalfa-body');
    if (!body) return;
    body.innerHTML = '';

    var hist = loadHistory();
    if (hist.length === 0) {
      appendBubble('bot', ctx.greeting, null, false);
      var chipsWrap = document.createElement('div');
      chipsWrap.className = 'dk-kalfa-chips';
      ctx.chips.forEach(function (q) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'dk-kalfa-chip';
        b.textContent = q;
        b.onclick = function () { askKalfa(q); };
        chipsWrap.appendChild(b);
      });
      body.appendChild(chipsWrap);
    } else {
      hist.forEach(function (item) {
        appendBubble(item.role, item.html, item.cta || null, false);
      });
    }
  }

  function appendBubble(role, html, cta, persist) {
    var body = document.getElementById('dk-kalfa-body');
    if (!body) return;
    var div = document.createElement('div');
    div.className = 'dk-kalfa-msg ' + (role === 'user' ? 'dk-kalfa-msg-user' : 'dk-kalfa-msg-bot');
    div.innerHTML = html + (cta ? '<div><a href="' + cta.href + '" class="dk-kalfa-cta">' + cta.label + '</a></div>' : '');
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    if (persist) {
      var hist = loadHistory();
      hist.push({ role: role, html: html, cta: cta || null });
      saveHistory(hist);
    }
  }

  function appendSupportTicketCard(originalQuery) {
    var body = document.getElementById('dk-kalfa-body');
    if (!body) return;
    var card = document.createElement('div');
    card.className = 'dk-kalfa-msg dk-kalfa-msg-bot';
    card.style.maxWidth = '96%';
    var uid = 'dk-tlp-' + Date.now();
    card.innerHTML =
      '<div style="font-weight:700;color:#0f172a;margin-bottom:6px;">Özel talebinizi doğrudan ekibimize iletelim</div>' +
      '<div style="font-size:12px;color:#475569;margin-bottom:8px;">E-posta adresinizi bırakın; <strong>destek@diyetkalfa.com</strong> ekibimiz en kısa sürede dönüş yapsın.</div>' +
      '<input type="email" id="' + uid + '-mail" placeholder="kurumsal@epostaniz.com" style="width:100%;height:34px;padding:0 10px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px;margin-bottom:7px;box-sizing:border-box;">' +
      '<button type="button" id="' + uid + '-btn" style="width:100%;height:34px;border-radius:8px;border:none;background:#059669;color:#ffffff;font-family:\'Plus Jakarta Sans\',sans-serif;font-size:12px;font-weight:700;cursor:pointer;">Kurumsal Destek Talebi Oluştur</button>' +
      '<div id="' + uid + '-out" style="display:none;margin-top:7px;font-size:12px;font-weight:700;color:#065f46;"></div>';
    body.appendChild(card);
    body.scrollTop = body.scrollHeight;

    var btn = document.getElementById(uid + '-btn');
    if (btn) {
      btn.onclick = function () {
        var em = (document.getElementById(uid + '-mail').value || '').trim();
        var out = document.getElementById(uid + '-out');
        if (!em || em.indexOf('@') < 1) {
          if (out) { out.style.display = 'block'; out.style.color = '#b91c1c'; out.textContent = 'Lütfen geçerli bir e-posta adresi girin.'; }
          return;
        }
        var ticketNo = 'DK-TLP-' + Date.now().toString().slice(-6);
        try {
          var arr = JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]') || [];
          arr.unshift({ id: ticketNo, email: em, query: originalQuery, at: new Date().toISOString() });
          localStorage.setItem(TICKETS_KEY, JSON.stringify(arr));
        } catch (e) {}
        btn.disabled = true;
        btn.textContent = 'Talep Oluşturuldu ✓';
        if (out) {
          out.style.display = 'block';
          out.style.color = '#065f46';
          out.textContent = ticketNo + ' numaralı talebiniz destek@diyetkalfa.com kuyruğuna alındı.';
        }
      };
    }
  }

  function askKalfa(rawText) {
    var txt = String(rawText || '').trim();
    if (!txt) return;
    var safe = txt.replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
    appendBubble('user', safe, null, true);

    var matched = analyzeQuery(txt);
    setTimeout(function () {
      if (matched) {
        appendBubble('bot', matched.answer, matched.cta, true);
      } else {
        appendBubble(
          'bot',
          'Bu konuyu doğrudan uzman ekibimizle netleştirebiliriz. Dilerseniz aşağıdan tek adımda kurumsal destek talebi oluşturabilir veya paketlerimizi inceleyebilirsiniz.',
          { label: 'Paketleri İncele →', href: 'fiyatlar.html' },
          true
        );
        appendSupportTicketCard(txt);
      }
    }, 180);
  }

  window.openKalfa = function () {
    injectKalfaUI();
    var p = document.getElementById('dk-kalfa-panel');
    if (p) p.classList.add('is-open');
    var inp = document.getElementById('dk-kalfa-input');
    if (inp) setTimeout(function () { inp.focus(); }, 180);
  };

  window.closeKalfa = function () {
    var p = document.getElementById('dk-kalfa-panel');
    if (p) p.classList.remove('is-open');
  };

  window.toggleKalfa = function () {
    injectKalfaUI();
    var p = document.getElementById('dk-kalfa-panel');
    if (!p) return;
    if (p.classList.contains('is-open')) window.closeKalfa();
    else window.openKalfa();
  };

  window.toggleAiChat = window.toggleKalfa;

  window.dkKalfaSubmit = function (e) {
    if (e) e.preventDefault();
    var inp = document.getElementById('dk-kalfa-input');
    if (!inp) return;
    var val = inp.value.trim();
    if (!val) return;
    inp.value = '';
    askKalfa(val);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectKalfaUI);
  } else {
    injectKalfaUI();
  }
})();
