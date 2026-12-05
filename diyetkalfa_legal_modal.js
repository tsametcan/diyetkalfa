/**
 * ============================================================================
 * DIYETKALFA SWISS-EXECUTIVE AYDINLIK HUKUKİ BELGE OKUYUCU (KVKK, SÖZLEŞME, ÇEREZ, ISO 27001)
 * ============================================================================
 */
(function() {
  'use strict';

  var legalModalStyle = `
    @keyframes dkLegalSheetIn {
      from { opacity: 0; transform: translateY(14px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .legal-tab-btn {
      background: #ffffff;
      color: #475569;
      border: 1px solid #cbd5e1;
      padding: 8px 15px;
      border-radius: 10px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.18s ease;
      font-family: inherit;
    }
    .legal-tab-btn:hover {
      color: #065f46;
      border-color: #10b981;
      background: #f0fdf4;
    }
    .legal-tab-btn.active {
      background: #065f46;
      color: #ffffff;
      border-color: #065f46;
      box-shadow: 0 4px 12px rgba(6, 95, 70, 0.22);
    }
    #legal-modal-body h4 {
      color: #0f172a;
      font-size: 15.5px;
      font-weight: 800;
      margin: 22px 0 8px 0;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    #legal-modal-body h4:first-child { margin-top: 0; }
    #legal-modal-body p { margin: 0 0 12px 0; color: #334155; font-size: 14px; line-height: 1.72; }
    #legal-modal-body ul { margin: 0 0 14px 0; padding-left: 20px; color: #334155; font-size: 13.8px; line-height: 1.68; }
    #legal-modal-body li { margin-bottom: 7px; }
    .legal-highlight-box {
      background: #f0fdf4;
      border: 1px solid #a7f3d0;
      border-left: 4px solid #059669;
      padding: 14px 18px;
      border-radius: 12px;
      margin-bottom: 18px;
      font-size: 13.5px;
      color: #065f46;
      line-height: 1.6;
    }
  `;

  var legalModalHtml = `
  <div id="modal-legal-doc" onclick="if(event.target===this) closeLegalModal();" style="display: none; position: fixed; inset: 0; width: 100vw; height: 100vh; background: rgba(241, 245, 249, 0.86); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); z-index: 999999; align-items: center; justify-content: center; padding: 20px; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; box-sizing: border-box;">
    <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 24px; max-width: 900px; width: 100%; max-height: 90vh; min-height: 420px; display: flex; flex-direction: column; box-shadow: 0 28px 75px rgba(15, 23, 42, 0.16); color: #0f172a; overflow: hidden; animation: dkLegalSheetIn 0.24s cubic-bezier(0.22, 1, 0.36, 1); position: relative;">
      <div style="height: 4px; width: 100%; background: linear-gradient(90deg, #065f46 0%, #10b981 55%, #d97706 100%); flex-shrink: 0;"></div>

      <div style="padding: 20px 26px; border-bottom: 1px solid #e2e8f0; background: #ffffff; display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-shrink: 0;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="logo.png" alt="DiyetKalfa" style="height: 40px; width: auto; object-fit: contain; flex-shrink: 0;">
          <div style="border-left: 1.5px solid #e2e8f0; padding-left: 14px;">
            <div style="font-size: 10.5px; font-weight: 800; color: #047857; text-transform: uppercase; letter-spacing: 0.08em;">RESMİ KURUMSAL BELGE &amp; YASAL UYUM</div>
            <h3 id="legal-modal-title" style="margin: 2px 0 0 0; font-size: 18px; font-weight: 900; color: #0f172a; letter-spacing: -0.015em;">DiyetKalfa Hukuki Bilgilendirme</h3>
          </div>
        </div>
        <button type="button" id="legal-modal-close-x" onclick="closeLegalModal()" style="background: #f1f5f9; border: 1px solid #cbd5e1; color: #0f172a; width: 38px; height: 38px; border-radius: 12px; font-size: 16px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">✕</button>
      </div>

      <div style="display: flex; gap: 8px; padding: 12px 26px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; overflow-x: auto; flex-shrink: 0;">
        <button type="button" id="tab-btn-kvkk" onclick="switchLegalTab('kvkk')" class="legal-tab-btn active">KVKK Metni</button>
        <button type="button" id="tab-btn-terms" onclick="switchLegalTab('terms')" class="legal-tab-btn">Kullanıcı Sözleşmesi</button>
        <button type="button" id="tab-btn-cookies" onclick="switchLegalTab('cookies')" class="legal-tab-btn">Çerez Politikası</button>
        <button type="button" id="tab-btn-iso" onclick="switchLegalTab('iso')" class="legal-tab-btn">ISO 27001 Güvenlik</button>
        <button type="button" id="tab-btn-refund" onclick="switchLegalTab('refund')" class="legal-tab-btn">14 Gün İade İlkesi</button>
      </div>

      <div id="legal-modal-body" style="padding: 26px 30px; overflow-y: auto; flex: 1; background: #ffffff;"></div>

      <div style="padding: 16px 26px; border-top: 1px solid #e2e8f0; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; flex-shrink: 0;">
        <div style="font-size: 12px; color: #64748b;">Güncelleme: <strong style="color:#0f172a;">2026</strong> • DiyetKalfa Hukuk ve Veri Güvenliği Birimi</div>
        <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
          <button type="button" onclick="if(typeof toggleAiChat==='function'){closeLegalModal();toggleAiChat();}" style="background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 8px 14px; border-radius: 10px; font-size: 12.5px; font-weight: 800; cursor: pointer;">
            Klinik Desteğe Sor
          </button>
          <a href="mailto:destek@diyetkalfa.com" style="color: #334155; font-size: 12.5px; font-weight: 700; text-decoration: none; padding: 8px 10px;">destek@diyetkalfa.com</a>
          <button type="button" onclick="closeLegalModal()" style="background: #065f46; color: #ffffff; border: none; padding: 9px 20px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer;">Anladım &amp; Kapat</button>
        </div>
      </div>
    </div>
  </div>`;

  var LEGAL_DOCS = {
    'kvkk': {
      title: 'Kişisel Verilerin Korunması (KVKK) Aydınlatma Metni',
      content: `
        <div class="legal-highlight-box">
          <strong>6698 Sayılı Kanun Kapsamında Bilgilendirme:</strong> DiyetKalfa, sağlık profesyonelleri ve danışanlarına ait özel nitelikli kişisel sağlık verilerini 256-Bit SSL şifreleme ve yerel kasa izolasyonu ile korumayı taahhüt eder.
        </div>

        <h4>1. Veri Sorumlusu Sıfatı</h4>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, DiyetKalfa Beslenme Bilgi Sistemleri, platform kullanıcıları ve kullanıcıların klinik ortamda yönettiği danışan verileri bakımından mevzuata tam uyumlu veri güvenliği altyapısı sunar.</p>

        <h4>2. İşlenen Kişisel ve Klinik Veriler</h4>
        <ul>
          <li><strong>Kimlik ve İletişim Verileri:</strong> Ad, soyad, mesleki unvan, klinik adı ve kurumsal e-posta adresi.</li>
          <li><strong>Özel Nitelikli Sağlık Verileri:</strong> Danışanlara ait boy, kilo, çevre ölçümleri, InBody/Tanita vücut kompozisyonu verileri, biyokimya laboratuvar sonuçları (Glukoz, İnsülin, HOMA-IR, HbA1c, lipid profili), alerjen ve anamnez kayıtları.</li>
          <li><strong>Klinik İşlem Kayıtları:</strong> 7 günlük beslenme reçeteleri, makro hedefleri, randevu takvimi ve kasa/adisyon kayıtları.</li>
        </ul>

        <h4>3. Verilerin İşlenme Amaçları</h4>
        <ul>
          <li>DSÖ 2024 ve TÜBER standartlarına uygun kişiselleştirilmiş beslenme protokollerinin hazırlanması,</li>
          <li>HOMA-IR ve metabolik risk hesaplamalarının klinik karar destek kapsamında sunulması,</li>
          <li>Randevu hatırlatma bildirimleri ve White-Label PDF reçete çıktılarının oluşturulması.</li>
        </ul>

        <h4>4. Veri Güvenliği ve İlgili Kişinin Hakları (Madde 11)</h4>
        <p>Sağlık verileri üçüncü taraf reklam ağlarıyla veya harici veri simsarlarıyla <u>asla paylaşılmaz</u>. KVKK Madde 11 kapsamındaki bilgi edinme, düzeltme veya silme başvurularınızı <strong>destek@diyetkalfa.com</strong> adresine veya 7/24 <strong>Klinik Destek</strong> asistanımıza iletebilirsiniz.</p>
      `
    },

    'terms': {
      title: 'Kullanıcı Lisans Sözleşmesi (SaaS Şartları)',
      content: `
        <div class="legal-highlight-box">
          <strong>Hizmet ve Lisans Şartları:</strong> DiyetKalfa platformuna kayıt olan, 7 günlük ücretsiz deneme başlatan veya lisans paketi satın alan her uzman bu şartları kabul etmiş sayılır.
        </div>

        <h4>1. Lisans Hakları ve Kapsamı</h4>
        <p>Kullanıcıya seçtiği paket (Başlangıç, Standart, Profesyonel veya Kurumsal) ve faturalandırma dönemi (1, 3, 6 veya 12 ay) kapsamında münhasır olmayan kullanım lisansı tanımlanır. Uygun paketlerde kullanıcı kendi logosu ve klinik kaşesiyle White-Label PDF çıktıları üretebilir.</p>

        <h4>2. Klinik Karar Destek ve Mesleki Sorumluluk</h4>
        <p>DiyetKalfa, beslenme uzmanlarına hız ve doğruluk kazandıran bir <strong>klinik karar destek yazılımıdır</strong>. Sistemde üretilen hesaplamalar ve beslenme önerileri hekim teşhisi yerine geçmez; nihai reçete onayı yetkili diyetisyenin mesleki sorumluluğundadır.</p>

        <h4>3. Hesap Güvenliği ve Hizmet Sürekliliği</h4>
        <p>Lisans bilgileri yalnızca yetkilendirilmiş klinik kullanıcılarına aittir. Platform %99.9 erişilebilirlik hedefiyle kesintisiz çalışacak şekilde işletilir ve verileriniz dilediğiniz an Excel/JSON formatında dışa aktarılabilir.</p>
      `
    },

    'cookies': {
      title: 'Çerez (Cookie) ve Yerel Depolama Politikası',
      content: `
        <div class="legal-highlight-box">
          <strong>Şeffaf Gizlilik İlkesi:</strong> DiyetKalfa üçüncü taraf reklam veya takip çerezleri kullanmaz. Yalnızca klinik oturumunuzu ve ayarlarınızı koruyan zorunlu/işlevsel yerel depolama kullanılır.
        </div>

        <h4>1. Kullanılan Depolama Türleri</h4>
        <ul>
          <li><strong>Zorunlu Oturum Verileri:</strong> Lisans durumunuzu, aktif paketinizi ve güvenli çıkış protokolünü yönetir.</li>
          <li><strong>İşlevsel Tercihler:</strong> Seçtiğiniz klinik tema rengini, besin filtrelerini, danışan kasası ve adisyon kayıtlarınızı tarayıcınızda yüksek hızda saklar.</li>
        </ul>

        <h4>2. Yönetim ve Temizleme</h4>
        <p>Tarayıcı ayarlarınızdan çerezleri ve yerel depolamayı dilediğiniz zaman silebilirsiniz; silme öncesinde Danışan Kasası bölümünden tek tıkla JSON yedeği almanız önerilir.</p>
      `
    },

    'iso': {
      title: 'ISO/IEC 27001 Bilgi Güvenliği Standardı',
      content: `
        <div class="legal-highlight-box">
          <strong>Uluslararası Güvenlik Mimarisi:</strong> DiyetKalfa, hassas sağlık verilerinin gizliliği, bütünlüğü ve erişilebilirliği için ISO/IEC 27001 prensiplerini uygular.
        </div>

        <h4>1. Uygulanan Güvenlik Katmanları</h4>
        <ul>
          <li><strong>256-Bit SSL / TLS 1.3:</strong> Tüm sayfa trafiği uçtan uca şifrelenir.</li>
          <li><strong>Yerel Kasa Yalıtımı:</strong> Danışan dosyaları ve finansal adisyon kayıtları harici reklam havuzlarına aktarılmadan izole biçimde tutulur.</li>
          <li><strong>Tek Tıkla Yedekleme:</strong> Tüm danışan ve kasa verileri CSV/JSON formatında kliniğinizin kendi arşivine indirilebilir.</li>
        </ul>
      `
    },

    'refund': {
      title: '14 Gün Koşulsuz İade Garantisi',
      content: `
        <div class="legal-highlight-box">
          <strong>%100 Memnuniyet Güvencesi:</strong> Satın aldığınız herhangi bir DiyetKalfa lisans paketinden ilk 14 gün içerisinde gerekçe göstermeksizin vazgeçebilir, ödediğiniz tutarın tamamını kesintisiz geri alabilirsiniz.
        </div>

        <h4>1. İade Başvurusu</h4>
        <p>Satın alma tarihinden itibaren 14 gün içerisinde <strong>destek@diyetkalfa.com</strong> adresine sipariş veya e-posta bilginizi iletmeniz ya da <strong>Klinik Destek</strong> asistanımız üzerinden iade talebi oluşturmanız yeterlidir.</p>

        <h4>2. Geri Ödeme Süresi</h4>
        <p>Onaylanan iade taleplerinde ödediğiniz tutar 1–3 iş günü içerisinde ödeme yaptığınız karta veya banka hesabınıza eksiksiz olarak aktarılır.</p>
      `
    }
  };

  function injectLegalModal() {
    if (!document.getElementById('dk-legal-modal-style')) {
      var st = document.createElement('style');
      st.id = 'dk-legal-modal-style';
      st.textContent = legalModalStyle;
      (document.head || document.documentElement).appendChild(st);
    }
    var existing = document.getElementById('modal-legal-doc');
    if (existing && (existing.children.length === 0 || !existing.querySelector('#legal-modal-body'))) {
      if (existing.parentNode) existing.parentNode.removeChild(existing);
      existing = null;
    }
    if (!existing && document.body) {
      var wrapper = document.createElement('div');
      wrapper.innerHTML = legalModalHtml.trim();
      if (wrapper.firstElementChild) {
        document.body.appendChild(wrapper.firstElementChild);
      }
    }
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      var m = document.getElementById('modal-legal-doc');
      if (m && m.style.display !== 'none') closeLegalModal();
    }
  });

  window.openLegalModal = function(tabKey) {
    injectLegalModal();
    var m = document.getElementById('modal-legal-doc');
    if (!m) return;
    window.switchLegalTab(tabKey || 'kvkk');
    m.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  };

  window.closeLegalModal = function() {
    var m = document.getElementById('modal-legal-doc');
    if (m) m.style.display = 'none';
    document.body.style.overflow = '';
  };

  window.switchLegalTab = function(tabKey) {
    var doc = LEGAL_DOCS[tabKey] || LEGAL_DOCS['kvkk'];
    var titleEl = document.getElementById('legal-modal-title');
    var bodyEl = document.getElementById('legal-modal-body');
    if (titleEl) titleEl.textContent = doc.title;
    if (bodyEl) {
      bodyEl.innerHTML = doc.content;
      bodyEl.scrollTop = 0;
    }
    ['kvkk', 'terms', 'cookies', 'iso', 'refund'].forEach(function(k) {
      var btn = document.getElementById('tab-btn-' + k);
      if (btn) btn.classList.toggle('active', k === tabKey);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectLegalModal);
  } else {
    injectLegalModal();
  }
})();
