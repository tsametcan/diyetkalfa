/* ========================================================================== */
/* DIYETKALFA - 6698 SAYILI KVKK, ÇEREZ ONAY YÖNETİMİ & RESMİ MEVZUAT SÜİTİ   */
/* ========================================================================== */
(function () {
  var CONSENT_KEY = 'diyetkalfa_cookie_consent_v1';
  var DSAR_STORAGE_KEY = 'diyetkalfa_kvkk_requests';

  var LEGAL_COMPANY_INFO = window.LEGAL_COMPANY_INFO = {
    companyName: 'DiyetKalfa Yazılım ve Teknoloji Hizmetleri',
    brandName: 'DiyetKalfa',
    email: 'destek@diyetkalfa.com',
    phone: 'destek@diyetkalfa.com (Çevrimiçi Teknik Destek)',
    address: 'İstanbul, Türkiye',
    taxInfo: 'İstanbul / e-Fatura Mükellefi (VKN resmi e-fatura belgesinde yer alır)',
    website: 'https://tsametcan.github.io/diyetkalfa/',
    effectiveYear: String(new Date().getFullYear()),
    refundDays: 14,
    bankRefundWindow: '3–14 iş günü',
    pricingSummaryHtml: 'Kalfa Ücretsiz (<strong>₺0</strong> — 3 danışana kadar ücretsiz başlangıç, 3 temel modül), Kalfa Başlangıç (Aylık <strong>₺1.250</strong> / 6 Aylık <strong>₺6.300</strong> / Yıllık <strong>₺11.400</strong> — Sınırsız danışan, 6 temel modül), Kalfa Profesyonel (Aylık <strong>₺2.200</strong> / 6 Aylık <strong>₺11.100</strong> / Yıllık <strong>₺19.800</strong> — Sınırsız danışan, 9 modül), Kalfa Kurumsal (Aylık <strong>₺3.300</strong> / 6 Aylık <strong>₺16.800</strong> / Yıllık <strong>₺30.000</strong> — Sınırsız danışan, 12 tam modül) — tüm fiyatlara %20 KDV dahildir.'
  };

  var LEGAL_IMPRINT_HTML =
    '<div style="margin-top:18px;padding:14px 16px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:12px;line-height:1.65;color:#334155;">' +
      '<div style="font-weight:800;font-size:11.5px;letter-spacing:0.06em;text-transform:uppercase;color:#065f46;margin-bottom:6px;">Şirket &amp; Veri Sorumlusu Künyesi</div>' +
      '<div><strong>Ticari Unvan:</strong> ' + LEGAL_COMPANY_INFO.companyName + '</div>' +
      '<div><strong>Vergi Dairesi / VKN:</strong> ' + LEGAL_COMPANY_INFO.taxInfo + '</div>' +
      '<div><strong>Adres:</strong> ' + LEGAL_COMPANY_INFO.address + '</div>' +
      '<div><strong>Resmi E-Posta:</strong> <a href="mailto:' + LEGAL_COMPANY_INFO.email + '" style="color:#047857;font-weight:700;text-decoration:underline;">' + LEGAL_COMPANY_INFO.email + '</a></div>' +
    '</div>';

  var LEGAL_DOCS = {
    kvkk: {
      title: '6698 Sayılı KVKK Aydınlatma Metni & Başvuru',
      badge: 'KVKK Madde 10 & Madde 11 Uyumu',
      subtitle: 'Kişisel Verilerin Korunması, İşleme Amaçları ve İlgili Kişi Başvuru Usulü',
      body: `
        <h4>1. Veri Sorumlusunun Kimliği ve Hukuki Rol Ayrımı</h4>
        <p><strong>${LEGAL_COMPANY_INFO.companyName} ("${LEGAL_COMPANY_INFO.brandName}")</strong>, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve ikincil mevzuat uyarınca veri güvenliğinden sorumludur. İletişim: <strong>${LEGAL_COMPANY_INFO.email}</strong> • Adres: ${LEGAL_COMPANY_INFO.address}</p>
        <ul>
          <li><strong>Üye, Lisans ve Fatura Verileri Bakımından Veri Sorumlusu:</strong> Diyetisyenlerin, danışmanlık merkezi yöneticilerinin ve site ziyaretçilerinin üyelik, abonelik, tahsilat kaydı ve e-fatura verileri için <strong>${LEGAL_COMPANY_INFO.companyName} (${LEGAL_COMPANY_INFO.brandName})</strong> Veri Sorumlusu sıfatıyla hareket eder.</li>
          <li><strong>Danışan Sağlık ve Beslenme Verileri Bakımından Veri Sorumlusu:</strong> Danışanlara ait özel nitelikli sağlık ve beslenme planı verileri bakımından KVKK m.6 uyarınca <strong>Veri Sorumlusu ilgili Diyetisyen / Danışmanlık Merkezi</strong> olup, ${LEGAL_COMPANY_INFO.brandName} yalnızca teknik altyapı sağlayan <strong>Veri İşleyen</strong> konumundadır.</li>
        </ul>

        <h4>2. İşlenen Kişisel ve Özel Nitelikli Veri Kategorileri</h4>
        <ul>
          <li><strong>Kimlik &amp; İletişim Verileri:</strong> Ad, soyad, unvan, merkez adı, e-posta adresi, telefon numarası.</li>
          <li><strong>Beslenme Programı &amp; Özel Nitelikli Sağlık Verileri (KVKK m.6):</strong> Diyetisyenin doğrudan kendi çalışma alanı için sisteme girdiği boy, kilo, VKİ, BMR, InBody analizi, anamnez/postür formu yanıtları, beslenme planı taslakları ve biyokimya değerleri (varsayılan olarak yalnızca kullanıcının kendi cihazındaki yerel tarayıcı belleği (Local Storage) içinde tutulur).</li>
          <li><strong>Finans &amp; İşlem Güvenliği Verileri:</strong> Tahsilat kaydı ve seans paketi kayıtları, fatura bilgileri, IP/çerez onay zaman damgası ve lisans doğrulama anahtarı.</li>
        </ul>

        <h4>3. İşleme Amaçları ve Hukuki Sebepleri (KVKK m.5 &amp; m.6)</h4>
        <ul>
          <li><strong>Sözleşmenin Kurulması ve İfası (m.5/2-c):</strong> Kalfa Ücretsiz başlangıç hesabı oluşturma, abonelik aktivasyonu, beslenme planlayıcı ve randevu/tahsilat kaydı modüllerinin çalıştırılması.</li>
          <li><strong>Hukuki Yükümlülüklerin Yerine Getirilmesi (m.5/2-ç):</strong> Elektronik ticaret, faturalandırma ve 5651 sayılı kanun kapsamındaki yasal kayıtların muhafazası.</li>
          <li><strong>Açık Rıza (KVKK m.5/1):</strong> Tercih/analitik çerezlerinin kullanımı ve iletişim formları üzerinden destek/geri dönüş yapılması.</li>
        </ul>

        <h4>4. Saklama Süresi, İmha ve Veri Aktarımı</h4>
        <p>Sözleşmesel ve ticari kayıtlar ilgili mevzuatta öngörülen azami süre (Vergi Usul Kanunu uyarınca 5–10 yıl, işlem kayıtları 2 yıl) boyunca saklanır; süresi dolan veya silme talebi alınan veriler KVKK'nın 7. maddesi ve İlgili Yönetmelik çerçevesinde periyodik olarak silinir veya anonim hale getirilir. Çalışma alanı verileri kullanıcının açık talebi olmadan üçüncü taraf reklam/pazarlama ağlarına aktarılmaz.</p>

        <h4>5. KVKK Madde 11 Kapsamındaki Haklarınız &amp; Başvuru Prosedürü</h4>
        <p>KVKK'nın 11. maddesi uyarınca; verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltme, silme/yok etme, aktarılan üçüncü kişileri bilme ve zarar halinde tazminat talep etme haklarına sahipsiniz. Başvurularınız en geç <strong>30 gün</strong> içinde ücretsiz sonuçlandırılır:</p>
        <div class="dk-legal-form-box">
          <div style="font-weight:800;font-size:12.5px;margin-bottom:8px;">KVKK Madde 11 İlgili Kişi Başvuru Kaydı</div>
          <div class="dk-legal-grid">
            <input type="text" id="dk-kvkk-req-name" placeholder="Adınız Soyadınız *" class="dk-legal-inp">
            <input type="email" id="dk-kvkk-req-email" placeholder="E-posta Adresiniz *" class="dk-legal-inp">
          </div>
          <select id="dk-kvkk-req-type" class="dk-legal-inp" style="margin-top:8px;">
            <option value="Bilgi Talebi (m.11/a-b)">Kişisel Verilerimin İşlenip İşlenmediğini Öğrenme</option>
            <option value="Düzeltme Talebi (m.11/d)">Eksik veya Yanlış İşlenen Verinin Düzeltilmesi</option>
            <option value="Silme / İmha Talebi (m.11/e)">Kişisel Verilerin Silinmesi / Anonimleştirilmesi</option>
            <option value="Rıza Geri Alma">Açık Rıza / İletişim İznini Geri Çekme</option>
          </select>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap;">
            <span style="font-size:11.5px;opacity:0.8;">Doğrudan e-posta: <strong>${LEGAL_COMPANY_INFO.email}</strong></span>
            <button type="button" onclick="window.submitKvkkRequest()" class="dk-legal-btn-primary">Başvuruyu Oluştur &amp; Kaydet</button>
          </div>
          <div id="dk-kvkk-req-feedback" style="display:none;margin-top:8px;padding:8px 10px;border-radius:8px;font-size:12px;font-weight:700;"></div>
          <p style="font-size:11.5px;margin:10px 0 0;opacity:0.9;line-height:1.5;"><strong>Not:</strong> Başvurunuzun işleme alınabilmesi için sistemde kayıtlı e-posta adresiniz üzerinden gönderim yapmanız veya kimlik tevsiki ile tebligata esas adres bilgisi sağlamanız gerekmektedir.</p>
        </div>
      `
    },
    cookies: {
      title: 'Çerez (Cookie) Politikası & Envanter Tablosu',
      badge: 'KVKK Çerez Rehberi Uyumu',
      subtitle: 'Sitemizde ve Çalışma Panelinde Kullanılan Çerezler, Yerel Depolama (localStorage) Anahtarları ve Tercih Yönetimi',
      body: `
        <h4>1. Çerez ve Yerel Depolama Nedir?</h4>
        <p>${LEGAL_COMPANY_INFO.brandName} (${LEGAL_COMPANY_INFO.companyName}), web sayfalarının kesintisiz çalışması, seçtiğiniz tema/marka renklerinin hatırlanması ve danışan takip verilerinizin cihazınızda hızlı saklanması amacıyla tarayıcı çerezleri ve HTML5 <code>localStorage</code> mekanizmasını kullanır.</p>

        <h4>2. Aktif Çerez ve Yerel Depolama Envanter Tablosu</h4>
        <div style="overflow-x:auto;">
          <table class="dk-legal-table">
            <thead>
              <tr>
                <th>Anahtar / Çerez Adı</th>
                <th>Kategori</th>
                <th>Kullanım Amacı</th>
                <th>Saklama Süresi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>diyetkalfa_cookie_consent_v1</code></td>
                <td>Zorunlu</td>
                <td>KVKK çerez onay tercihlerinizi ve tarih/saat bilgisini saklar.</td>
                <td>1 Yıl</td>
              </tr>
              <tr>
                <td><code>diyetkalfa_license</code> / <code>diyetkalfa_session</code></td>
                <td>Zorunlu</td>
                <td>Güvenli oturum açma ve aktif lisans paketi doğrulaması sağlar.</td>
                <td>Oturum / Lisans Süresi</td>
              </tr>
              <tr>
                <td><code>diyetkalfa_clients</code> &amp; <code>diyetkalfa_tahsilat</code></td>
                <td>Zorunlu (İşlevsel)</td>
                <td>Kendi cihazınızdaki danışan dosyası ve tahsilat kaydı bilgilerini tutar.</td>
                <td>Kullanıcı Silene Kadar</td>
              </tr>
              <tr>
                <td><code>diyetkalfa_clinic_profile</code></td>
                <td>Tercih / Kişiselleştirme</td>
                <td>White-Label merkez adı, çalışma alanı bilgileri ve tema (Açık / Koyu / Renk) ayarlarını korur.</td>
                <td>Tarayıcı Verileri Silinene Kadar</td>
              </tr>
              <tr>
                <td><code>diyetkalfa_grocery_*</code> &amp; <code>dk_reels_seen_sigs</code></td>
                <td>Performans / İşlevsel</td>
                <td>Pazar listesi işaretleri ve tekrarsız Reels öneri hafızasını tutar.</td>
                <td>Tarayıcı Verileri Silinene Kadar</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>3. Çerez Tercihlerini Yönetme veya Geri Alma Hakkı</h4>
        <p>KVKK Çerez Uygulamaları Rehberi uyarınca yalnızca sistemin çalışması için kesinlikle gerekli zorunlu mekanizmalar varsayılan olarak aktiftir. Tercih ve Analitik çerezlerine onayınızı dilediğiniz an değiştirebilir veya geri çekebilirsiniz.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" onclick="closeLegalModal(); openCookiePreferencesModal();" class="dk-legal-btn-primary">Çerez Tercihlerimi Şimdi Yönet</button>
          <button type="button" onclick="window.clearAllNonEssentialStorage()" class="dk-legal-btn-secondary">Zorunlu Dışı Çerez Tercihlerini Sıfırla</button>
        </div>
      `
    },
    terms: {
      title: 'Kullanım Koşulları & SaaS Lisans Sözleşmesi',
      badge: 'SaaS Lisans Sözleşmesi',
      subtitle: 'Platform Kullanım Hakları, Sorumluluk Sınırları ve Lisans Prosedürü',
      body: `
        <h4>1. Hizmet Kapsamı ve Mesleki Yetki</h4>
        <p>${LEGAL_COMPANY_INFO.brandName} (${LEGAL_COMPANY_INFO.companyName}), beslenme ve diyetetik çalışma alanı kapsamında diyetisyenlerin ve beslenme danışmanlık merkezlerinin beslenme planı hazırlama, biyokimya verisi değerlendirme, randevu ve tahsilat kaydı takibi süreçlerini hızlandırmak üzere geliştirilmiş profesyonel karar destek yazılımıdır. Tıbbi tanı ve tedavi sorumluluğu yetkili sağlık profesyoneline aittir.</p>

        <h4>2. Ücretsiz Başlangıç Planı &amp; Lisans Kuralları</h4>
        <ul>
          <li>Kalfa Ücretsiz planında kredi kartı bilgisi istenmez; 3 aktif danışana ve 3 temel modüle kadar ücretsiz başlangıç olarak kullanılır. Plan kapsam ve koşulları önceden bildirimle güncellenebilir.</li>
          <li>Lisans hakları satın alan diyetisyen/danışmanlık merkezine münhasırdır; tekli kullanıcı paketleri yetkisiz üçüncü kişilere devredilemez.</li>
          <li>Plan fiyatları (${LEGAL_COMPANY_INFO.pricingSummaryHtml}) ödeme ekranında şeffaf biçimde %20 KDV dahil toplam tutar olarak gösterilir.</li>
        </ul>

        <h4>3. Fikri Mülkiyet</h4>
        <p>Sistem algoritmaları, geniş besin kompozisyon veritabanı matrisi, Reels senaryo motoru ve arayüz tasarımları ${LEGAL_COMPANY_INFO.companyName} mülkiyetindedir. Üretilen PDF beslenme planları ve pazar listesi çıktıları ise çalışma alanınızın kendi kurumsal markasıyla danışanlarınıza sunulabilir.</p>
      `
    },
    distance: {
      title: 'Mesafeli Satış Sözleşmesi',
      badge: '6502 Sayılı Kanun & Mesafeli Sözleşmeler Yönetmeliği',
      subtitle: 'Dijital SaaS Lisans Aboneliği Ön Bilgilendirme ve Mesafeli Satış Sözleşmesi',
      body: `
        <h4>1. Taraflar</h4>
        <p><strong>Satıcı:</strong> ${LEGAL_COMPANY_INFO.companyName} • <strong>Vergi / Fatura Bilgisi:</strong> ${LEGAL_COMPANY_INFO.taxInfo} • <strong>Adres:</strong> ${LEGAL_COMPANY_INFO.address} • <strong>E-Posta:</strong> ${LEGAL_COMPANY_INFO.email} • <strong>İletişim:</strong> ${LEGAL_COMPANY_INFO.phone}</p>
        <p><strong>Alıcı:</strong> Platform üzerinden abonelik/lisans satın alan diyetisyen, beslenme danışmanlık merkezi veya yetkili kullanıcıdır.</p>

        <h4>2. Sözleşmenin Konusu ve Yasal Dayanak</h4>
        <p>İşbu sözleşmenin konusu, Alıcı'nın Satıcı'ya ait ${LEGAL_COMPANY_INFO.brandName} bulut tabanlı beslenme planlama ve danışan yönetim yazılımına (SaaS) ilişkin dijital lisans paketini elektronik ortamda satın alması, hizmet bedeli ve tarafların <strong>6502 sayılı Tüketicinin Korunması Hakkında Kanun</strong>, <strong>Mesafeli Sözleşmeler Yönetmeliği</strong> (m.5 ön bilgilendirme ve m.15/ğ istisnasının Alıcı lehine genişletilmesi) ile Türk Ticaret Kanunu kapsamındaki hak ve yükümlülüklerinin belirlenmesidir.</p>

        <h4>3. Hizmet Paketleri, Dönem ve Ödeme Bilgileri</h4>
        <ul>
          <li><strong>Güncel Lisans Paketleri:</strong> ${LEGAL_COMPANY_INFO.pricingSummaryHtml}</li>
          <li>Seçilen pakete göre <strong>Aylık</strong>, <strong>6 Aylık</strong> ve <strong>Yıllık</strong> abonelik bedelleri satın alma ekranında KDV hariç tutar, KDV (%20) ve toplam tutar olarak açıkça gösterilir.</li>
          <li>Ödeme; kredi/banka kartı (3D Secure sanal POS) ile tahsil edilir; ödemenin onaylanmasıyla <strong>dijital abonelik anında aktivasyon</strong> ile hesabınıza tanımlanır.</li>
        </ul>

        <h4>4. İfa ve Dijital Teslimat</h4>
        <p>Hizmet niteliği gereği tamamen elektronik ortamda sunulan bulut yazılım erişimidir; fiziki kargo teslimatı bulunmaz. Ödeme onayının ardından dijital lisans anında aktivasyon ile elektronik ortamda veya destek ekibi (${LEGAL_COMPANY_INFO.email}) onayıyla ifa edilir.</p>

        <h4>5. İptal, Cayma ve ${LEGAL_COMPANY_INFO.refundDays} Gün İade Güvencesi (İptal &amp; İade Koşulları Kapsamında)</h4>
        <p>Mesafeli Sözleşmeler Yönetmeliği m.15/ğ uyarınca elektronik ortamda anında ifa edilen dijital yazılım hizmetlerinde yasal cayma hakkı, hizmetin ifasına tüketicinin onayıyla başlanması halinde istisna kapsamındadır. Buna karşın <strong>${LEGAL_COMPANY_INFO.brandName}</strong>, kullanıcı memnuniyeti amacıyla <strong>14 Gün İade Güvencesi (İptal &amp; İade Koşulları Kapsamında)</strong> uygular: Ücretli pakete geçtikten sonra <strong>3'ten fazla danışan kaydı veya 3'ten fazla A4 PDF çıktısı</strong> üretilmediği sürece ilk <strong>${LEGAL_COMPANY_INFO.refundDays} gün</strong> içerisinde <strong>${LEGAL_COMPANY_INFO.email}</strong> adresine bildirimde bulunarak tam ücret iadesi talep edebilirsiniz. İade tamamlanan kart parmak izi ve e-posta adresi aynı iade hakkından ikinci kez yararlanamaz.</p>

        <h4>6. Uyuşmazlık Çözümü &amp; Yürürlük</h4>
        <p>Uyuşmazlıklarda tüketici işlemleri bakımından Alıcı'nın yerleşim yerindeki Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri; ticari (B2B) işlemlerde ise İstanbul Mahkemeleri ve İcra Daireleri yetkilidir. Alıcı, ödeme onayını tamamladığında işbu sözleşmenin tüm hükümlerini elektronik olarak kabul etmiş sayılır.</p>
      `
    },
    refund: {
      title: 'İptal & İade Politikası',
      badge: 'İptal & İade Koşulları',
      subtitle: '6502 Sayılı Kanun, Mesafeli Sözleşmeler Yönetmeliği m.15/ğ ve DiyetKalfa İade Koşulları',
      body: `
        <h4>1. Kalfa Ücretsiz Plan İptali (0 TL Risk)</h4>
        <p>Kalfa Ücretsiz planında kredi kartı bilgisi alınmaz; dilediğiniz an tek tıkla oturumu kapatabilir veya üyeliğinizi sonlandırabilirsiniz. Otomatik kart çekimi yapılmaz.</p>

        <h4>2. Ücretli Paketlerde ${LEGAL_COMPANY_INFO.refundDays} Gün İade Güvencesi (İptal &amp; İade Koşulları Kapsamında)</h4>
        <p><strong>Geçerli Paketler:</strong> ${LEGAL_COMPANY_INFO.pricingSummaryHtml}</p>
        <p>6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği m.15/ğ uyarınca, elektronik ortamda anında ifa edilen dijital yazılım hizmetinin kullanımı başlatıldığında yasal cayma hakkı istisna kapsamına girer. Buna ek olarak <strong>${LEGAL_COMPANY_INFO.brandName}</strong>, şeffaf adil kullanım ölçütüyle <strong>14 Gün İade Güvencesi</strong> sunar: Ücretli pakete geçtikten sonra <strong>3'ten fazla danışan kaydı veya 3'ten fazla A4 PDF çıktısı</strong> üretilmediği sürece ilk <strong>${LEGAL_COMPANY_INFO.refundDays} gün</strong> içinde <strong>${LEGAL_COMPANY_INFO.email}</strong> adresine yazılı bildirimde bulunarak tam ücret iadesi talep edebilirsiniz. Onaylanan iadeler banka süreçlerine bağlı olarak <strong>${LEGAL_COMPANY_INFO.bankRefundWindow}</strong> içinde ödeme yaptığınız karta aktarılır. İade tamamlanan kart ve e-posta adresi aynı iade hakkından ikinci kez yararlanamaz.</p>

        <h4>3. ${LEGAL_COMPANY_INFO.refundDays} Gün Sonrası Dönem Sonu İptali &amp; Paket Geçişi</h4>
        <p>İlk ${LEGAL_COMPANY_INFO.refundDays} günden sonra veya dijital hizmetin fiilen tüketildiği durumlarda yapılan iptal taleplerinde <strong>dönem sonu iptali</strong> uygulanır: Mevcut fatura döneminin (aylık, 6 aylık veya yıllık) son gününe kadar tüm modüllere kesintisiz erişim devam eder; bir sonraki dönem yenilenmez ve ek ücret tahsil edilmez. Kalfa Başlangıç (₺1.250/ay), Kalfa Profesyonel (₺2.200/ay) ve Kalfa Kurumsal (₺3.300/ay) paketleri arasında dilediğiniz zaman geçiş yapabilirsiniz.</p>
      `
    },
    iso: {
      title: 'Açık Rıza & Veri Güvenliği Politikası',
      badge: 'Veri Güvenliği Politikası',
      subtitle: '256-Bit SSL Şifreleme, Yerel Depolama Mimarisi ve Özel Nitelikli Veri Güvenliği',
      body: `
        <h4>1. Teknik ve İdari Tedbirler</h4>
        <ul>
          <li><strong>256-Bit TLS/SSL İletim Güvenliği:</strong> Tüm web sayfalarımız ve formlarımız şifreli HTTPS protokolü üzerinden sunulmaktadır.</li>
          <li><strong>Yerel-Öncelikli Veri İzolasyonu (Local Storage):</strong> Danışan dosyaları, HOMA-IR değerleri, beslenme programı kayıtları ve tahsilat hareketleri harici açık sunuculara sızdırılmadan kendi tarayıcı belleğinizde tutulur ve JSON/CSV yedekleme ile tam denetim altındadır.</li>
          <li><strong>Şifre Güvenliği &amp; İletişim:</strong> Hesap parolaları düz metin yerine tuzlanmış özet (salted hash) algoritması ile doğrulanır. Güvenlik bildirimleri için: <strong>${LEGAL_COMPANY_INFO.email}</strong> (${LEGAL_COMPANY_INFO.companyName}).</li>
        </ul>
      `
    }
  };

  function getSavedCookieConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveCookieConsent(prefs, analytics, method) {
    var record = {
      version: '2026.1',
      necessary: true,
      preferences: Boolean(prefs),
      analytics: Boolean(analytics),
      method: method || 'banner',
      timestamp: new Date().toISOString()
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    } catch (e) {}
    return record;
  }

  function ensureLegalUIInjected() {
    if (!document.getElementById('dk-legal-css')) {
      var style = document.createElement('style');
      style.id = 'dk-legal-css';
      style.textContent = `
        @keyframes legalPopIn {
          from { opacity: 0; transform: scale(0.97) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .legal-tab-btn {
          background: #f1f5f9;
          color: #334155;
          border: 1.5px solid #cbd5e1;
          padding: 7px 13px;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
        }
        .legal-tab-btn:hover { background: #e2e8f0; color: #0f172a; }
        .legal-tab-btn.active {
          background: #065f46;
          color: #ffffff;
          border-color: #065f46;
        }
        #legal-doc-body h4 {
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
          margin: 14px 0 6px 0;
        }
        #legal-doc-body p { margin: 0 0 8px 0; font-size: 13px; line-height: 1.6; }
        #legal-doc-body ul { margin: 6px 0 10px 18px; padding: 0; font-size: 13px; line-height: 1.6; }
        #legal-doc-body li { margin-bottom: 4px; }
        .dk-legal-table {
          width: 100%; border-collapse: collapse; font-size: 12px; margin: 10px 0 12px;
        }
        .dk-legal-table th, .dk-legal-table td {
          border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left;
        }
        .dk-legal-table th { background: #f1f5f9; font-weight: 800; color: #0f172a; }
        .dk-legal-form-box {
          background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 14px; margin-top: 10px;
        }
        .dk-legal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .dk-legal-inp {
          width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 12.5px; background: #ffffff; color: #0f172a; box-sizing: border-box; font-family: inherit;
        }
        .dk-legal-btn-primary {
          background: #065f46; color: #ffffff; border: none; border-radius: 9px; padding: 8px 14px; font-size: 12px; font-weight: 800; cursor: pointer; font-family: inherit;
        }
        .dk-legal-btn-secondary {
          background: #f1f5f9; color: #0f172a; border: 1.5px solid #cbd5e1; border-radius: 9px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: inherit;
        }

        /* Cookie Banner & Preferences Center */
        #dk-cookie-consent-banner {
          position: fixed; bottom: 18px; left: 18px; max-width: 460px; width: calc(100vw - 36px);
          background: #ffffff !important; color: #0f172a; border: 1.5px solid #cbd5e1; border-radius: 18px;
          padding: 18px 20px; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.24); z-index: 2147483000 !important;
          opacity: 1 !important; animation: none !important; isolation: isolate;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .dk-cc-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
        .dk-cc-btn {
          flex: 1; min-width: 120px; padding: 9px 10px; border-radius: 10px; font-size: 12px;
          font-weight: 800; cursor: pointer; text-align: center; transition: all 0.16s; font-family: inherit;
        }
        .dk-cc-btn-essential { background: #f1f5f9; color: #0f172a; border: 1.5px solid #94a3b8; }
        .dk-cc-btn-manage { background: #ffffff; color: #065f46; border: 1.5px solid #065f46; }
        .dk-cc-btn-accept { background: #065f46; color: #ffffff; border: 1.5px solid #065f46; }
        .dk-cc-btn:hover { transform: translateY(-1px); }

        #dk-cookie-prefs-modal {
          display: none; position: fixed; inset: 0; z-index: 100025;
          background: rgba(15, 23, 42, 0.62); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
          align-items: center; justify-content: center; padding: 16px;
        }
        .dk-cc-modal-box {
          background: #ffffff; color: #0f172a; border-radius: 22px; max-width: 560px; width: 100%;
          max-height: 88vh; overflow-y: auto; padding: 26px; border: 1.5px solid #cbd5e1;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35); position: relative;
        }
        /* Global Frosted Glass Overlay & Fixed Header/Footer Flex Modal System */
        .modal-backdrop, .modal-overlay, #modal-legal-doc, #modal-solution-viewer {
          background: rgba(15, 23, 42, 0.62) !important;
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
        }
        .dk-modal-card-flex {
          display: flex !important;
          flex-direction: column !important;
          max-height: 88vh !important;
          overflow: hidden !important;
          padding: 0 !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35) !important;
        }
        .dk-modal-header {
          flex-shrink: 0 !important;
        }
        .dk-modal-body {
          flex: 1 !important;
          overflow-y: auto !important;
        }
        .dk-modal-footer {
          flex-shrink: 0 !important;
        }
        .dk-modal-body::-webkit-scrollbar,
        #legal-doc-body::-webkit-scrollbar,
        #sol-modal-body::-webkit-scrollbar {
          width: 6px;
        }
        .dk-modal-body::-webkit-scrollbar-track,
        #legal-doc-body::-webkit-scrollbar-track,
        #sol-modal-body::-webkit-scrollbar-track {
          background: transparent;
        }
        .dk-modal-body::-webkit-scrollbar-thumb,
        #legal-doc-body::-webkit-scrollbar-thumb,
        #sol-modal-body::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 999px;
        }
        .dk-modal-body::-webkit-scrollbar-thumb:hover,
        #legal-doc-body::-webkit-scrollbar-thumb:hover,
        #sol-modal-body::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        .dk-cc-row {
          display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;
          padding: 12px 14px; border: 1.5px solid #e2e8f0; border-radius: 12px; background: #f8fafc; margin-bottom: 10px;
        }

        /* Dark Mode Support for Legal Modals & Cookie UI */
        body.theme-dark #modal-legal-doc > div,
        body.theme-dark #dk-cookie-consent-banner,
        body.theme-dark .dk-cc-modal-box {
          background: #111827 !important; color: #f1f5f9 !important; border-color: #334155 !important; opacity: 1 !important;
        }
        body.theme-dark #dk-cookie-consent-banner a {
          color: #6ee7b7 !important;
        }
        body.theme-dark #dk-cookie-consent-banner .dk-cc-badge,
        body.theme-dark #dk-cookie-prefs-modal .dk-cc-badge,
        body.theme-dark #dk-cookie-prefs-modal .dk-cc-active-badge {
          background: #064e3b !important; color: #ecfdf5 !important; border-color: #10b981 !important;
        }
        body.theme-dark #modal-legal-doc [style*="color:#475569"],
        body.theme-dark #modal-legal-doc [style*="color: #475569"],
        body.theme-dark #modal-legal-doc [style*="color:#64748b"],
        body.theme-dark #dk-cookie-prefs-modal [style*="color:#475569"],
        body.theme-dark #dk-cookie-prefs-modal [style*="color:#64748b"],
        body.theme-dark #dk-cookie-consent-banner button[aria-label] {
          color: #cbd5e1 !important;
        }
        body.theme-dark #legal-doc-title,
        body.theme-dark #legal-doc-body h4,
        body.theme-dark .dk-cc-modal-box h3,
        body.theme-dark .dk-cc-row strong {
          color: #f8fafc !important;
        }
        body.theme-dark #legal-doc-body,
        body.theme-dark .dk-legal-form-box,
        body.theme-dark .dk-cc-row {
          background: #1e293b !important; border-color: #334155 !important; color: #e2e8f0 !important;
        }
        body.theme-dark #modal-legal-doc .dk-modal-header,
        body.theme-dark #modal-legal-doc .dk-modal-footer {
          background: #0f172a !important; border-color: #334155 !important; color: #f1f5f9 !important;
        }
        body.theme-dark .dk-legal-table th { background: #0f172a !important; color: #f8fafc !important; border-color: #334155 !important; }
        body.theme-dark .dk-legal-table td { background: #1e293b !important; color: #e2e8f0 !important; border-color: #334155 !important; }
        body.theme-dark .dk-legal-inp { background: #0f172a !important; color: #f8fafc !important; border-color: #475569 !important; }
        body.theme-dark .legal-tab-btn,
        body.theme-dark .dk-cc-btn-essential,
        body.theme-dark .dk-legal-btn-secondary {
          background: #1e293b !important; color: #e2e8f0 !important; border-color: #475569 !important;
        }
        body.theme-dark .dk-cc-btn-manage {
          background: #0f172a !important; color: #34d399 !important; border-color: #10b981 !important;
        }
        @media (max-width: 560px) {
          .dk-legal-grid { grid-template-columns: 1fr; }
          #dk-cookie-consent-banner { left: 10px; right: 10px; bottom: 10px; width: auto; }
        }
      `;
      document.head.appendChild(style);
    }

    if (!document.getElementById('modal-legal-doc')) {
      var modalHtml = `
        <div id="modal-legal-doc" class="modal-backdrop modal-overlay" onclick="if(event.target===this) closeLegalModal();" style="display: none; align-items: center; justify-content: center; z-index: 100020; background: rgba(15, 23, 42, 0.62); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); padding: 16px; position: fixed; inset: 0;">
          <div class="dk-modal-card-flex" style="background: #ffffff; border-radius: 24px; max-width: 740px; width: 100%; max-height: 88vh; display: flex; flex-direction: column; overflow: hidden; padding: 0; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35); border: 1.5px solid #cbd5e1; position: relative; animation: legalPopIn 0.25s ease-out;">
            <div class="dk-modal-header" style="padding: 22px 26px 14px; border-bottom: 1.5px solid #e2e8f0; background: #ffffff; flex-shrink: 0; position: relative;">
              <button type="button" onclick="closeLegalModal()" style="position: absolute; top: 18px; right: 18px; background: #f1f5f9; border: none; width: 34px; height: 34px; border-radius: 50%; font-size: 16px; font-weight: 800; color: #475569; cursor: pointer; display: flex; align-items: center; justify-content: center;">✕</button>

              <div style="margin-bottom: 12px; padding-right: 36px;">
                <div id="legal-doc-badge" style="display: inline-block; background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; font-size: 11px; font-weight: 800; padding: 4px 12px; border-radius: 999px; margin-bottom: 8px; text-transform: uppercase;">
                  KVKK &amp; Mevzuat
                </div>
                <h3 id="legal-doc-title" style="font-size: 21px; font-weight: 900; color: #0f172a; margin: 0 0 4px 0;">Aydınlatma Metni</h3>
                <p id="legal-doc-subtitle" style="font-size: 12.5px; color: #64748b; margin: 0;"></p>
              </div>

              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <button type="button" onclick="switchLegalTab('kvkk')" id="ltab-kvkk" class="legal-tab-btn">KVKK Aydınlatma</button>
                <button type="button" onclick="switchLegalTab('cookies')" id="ltab-cookies" class="legal-tab-btn">Çerez Envanteri</button>
                <button type="button" onclick="switchLegalTab('terms')" id="ltab-terms" class="legal-tab-btn">Kullanım Koşulları</button>
                <button type="button" onclick="switchLegalTab('distance')" id="ltab-distance" class="legal-tab-btn">Mesafeli Satış Sözleşmesi</button>
                <button type="button" onclick="switchLegalTab('refund')" id="ltab-refund" class="legal-tab-btn">İptal &amp; İade</button>
                <button type="button" onclick="switchLegalTab('iso')" id="ltab-iso" class="legal-tab-btn">Veri Güvenliği &amp; SSL</button>
              </div>
            </div>

            <div id="legal-doc-body" class="dk-modal-body" style="flex: 1; overflow-y: auto; background: #ffffff; padding: 18px 26px; font-size: 13.5px; color: #334155; line-height: 1.65;"></div>

            <div class="dk-modal-footer" style="padding: 14px 26px; border-top: 1.5px solid #e2e8f0; background: #f8fafc; flex-shrink: 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <span style="font-size: 11px; color: #64748b;">${LEGAL_COMPANY_INFO.companyName} | Yürürlük: ${LEGAL_COMPANY_INFO.effectiveYear}</span>
              <div style="display: flex; align-items: center; gap: 8px;">
                <button type="button" onclick="printLegalModalDoc()" style="background: #ffffff; color: #0f172a; border: 1px solid #cbd5e1; padding: 9px 16px; border-radius: 10px; font-weight: 700; font-size: 12.5px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                  <span>Yazdır</span>
                </button>
                <button type="button" onclick="closeLegalModal()" style="background: #065f46; color: #ffffff; border: none; padding: 10px 22px; border-radius: 10px; font-weight: 800; font-size: 13px; cursor: pointer;">Okudum &amp; Kapat</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    if (!document.getElementById('dk-cookie-prefs-modal')) {
      var saved = getSavedCookieConsent();
      var prefChecked = saved ? saved.preferences : false;
      var anaChecked = saved ? saved.analytics : false;
      var prefsModalHtml = `
        <div id="dk-cookie-prefs-modal" onclick="if(event.target===this) closeCookiePreferencesModal();">
          <div class="dk-cc-modal-box">
            <button type="button" onclick="closeCookiePreferencesModal()" style="position:absolute;top:16px;right:16px;background:#f1f5f9;border:none;width:32px;height:32px;border-radius:50%;font-weight:800;color:#475569;cursor:pointer;">✕</button>
            <div class="dk-cc-badge" style="display:inline-block;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:999px;margin-bottom:8px;">6698 SAYILI KVKK ÇEREZ YÖNETİMİ</div>
            <h3 style="font-size:19px;font-weight:800;margin:0 0 6px;color:#0f172a;">Çerez &amp; Yerel Depolama Tercihleriniz</h3>
            <p style="font-size:12.5px;color:#475569;margin:0 0 14px;line-height:1.5;">Hangi çerez kategorilerine izin vermek istediğinizi aşağıdan seçebilirsiniz. Tercihiniz tarih/saat damgasıyla cihazınızda saklanır.</p>

            <div class="dk-cc-row">
              <div>
                <strong style="font-size:13px;color:#0f172a;">1. Zorunlu Oturum &amp; Güvenlik Çerezleri</strong>
                <div style="font-size:11.5px;color:#64748b;margin-top:2px;">Giriş güvenliği, KVKK onay kaydı ve lisans kontrolü için teknik olarak zorunludur.</div>
              </div>
              <span class="dk-cc-active-badge" style="background:#dcfce7;color:#166534;border:1px solid #bbf7d0;font-size:10.5px;font-weight:800;padding:4px 9px;border-radius:999px;white-space:nowrap;">Daima Aktif</span>
            </div>

            <label class="dk-cc-row" style="cursor:pointer;">
              <div>
                <strong style="font-size:13px;color:#0f172a;">2. Tercih &amp; Klinik Kişiselleştirme</strong>
                <div style="font-size:11.5px;color:#64748b;margin-top:2px;">Tema seçiminiz (Açık/Koyu/Renk), White-Label marka ve pazar listesi işaretlerini hatırlar.</div>
              </div>
              <input type="checkbox" id="dk-cc-toggle-pref" ${prefChecked ? 'checked' : ''} style="width:18px;height:18px;accent-color:#065f46;flex-shrink:0;margin-top:2px;">
            </label>

            <label class="dk-cc-row" style="cursor:pointer;">
              <div>
                <strong style="font-size:13px;color:#0f172a;">3. Performans &amp; Deneyim Optimizasyonu</strong>
                <div style="font-size:11.5px;color:#64748b;margin-top:2px;">Sayfa hızını ve Reels öneri çeşitliliğini artırmak için anonim yerel sayaç kullanır.</div>
              </div>
              <input type="checkbox" id="dk-cc-toggle-analytics" ${anaChecked ? 'checked' : ''} style="width:18px;height:18px;accent-color:#065f46;flex-shrink:0;margin-top:2px;">
            </label>

            <div class="dk-cc-actions" style="margin-top:16px;">
              <button type="button" onclick="saveCustomCookiePreferences(false)" class="dk-cc-btn dk-cc-btn-essential">Yalnızca Zorunlular</button>
              <button type="button" onclick="saveCustomCookiePreferences(true)" class="dk-cc-btn dk-cc-btn-manage">Seçimlerimi Kaydet</button>
              <button type="button" onclick="acceptAllCookies()" class="dk-cc-btn dk-cc-btn-accept">Tümünü Kabul Et</button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', prefsModalHtml);
    }
  }

  function injectCookieBannerIfNeeded() {
    if (getSavedCookieConsent()) return;
    if (document.getElementById('dk-cookie-consent-banner')) return;

    ensureLegalUIInjected();
    var banner = document.createElement('div');
    banner.id = 'dk-cookie-consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'KVKK ve Çerez Tercihleri');
    banner.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
        <span class="dk-cc-badge" style="font-size:11px;font-weight:800;color:#065f46;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 9px;border-radius:999px;">KVKK &amp; Çerez Bilgilendirmesi</span>
        <button type="button" onclick="dismissCookieBannerEssential()" aria-label="Yalnızca zorunlularla kapat" style="background:transparent;border:none;font-size:15px;font-weight:800;color:#64748b;cursor:pointer;">✕</button>
      </div>
      <p style="font-size:12.5px;line-height:1.5;margin:0;color:inherit;">
        Sitemizde güvenlik ve lisans doğrulama için zorunlu çerezler; onayınız halinde tercih ve performans çerezleri kullanılmaktadır.
        Detaylar için <a href="javascript:void(0)" onclick="openLegalModal('cookies')" style="color:#047857;font-weight:800;text-decoration:underline;">Çerez Envanteri</a> ve
        <a href="javascript:void(0)" onclick="openLegalModal('kvkk')" style="color:#047857;font-weight:800;text-decoration:underline;">KVKK Aydınlatma Metni</a>'ni inceleyebilirsiniz.
      </p>
      <div class="dk-cc-actions">
        <button type="button" onclick="dismissCookieBannerEssential()" class="dk-cc-btn dk-cc-btn-essential">Yalnızca Zorunlular</button>
        <button type="button" onclick="openCookiePreferencesModal()" class="dk-cc-btn dk-cc-btn-manage">Tercihleri Yönet</button>
        <button type="button" onclick="acceptAllCookies()" class="dk-cc-btn dk-cc-btn-accept">Tümünü Kabul Et</button>
      </div>
    `;
    document.body.appendChild(banner);
  }

  function removeBanner() {
    var b = document.getElementById('dk-cookie-consent-banner');
    if (b) b.remove();
  }

  window.acceptAllCookies = function () {
    saveCookieConsent(true, true, 'accept_all');
    removeBanner();
    closeCookiePreferencesModal();
    if (typeof window.showToastNotification === 'function') window.showToastNotification('Tüm çerez tercihleriniz kaydedildi.');
  };

  window.dismissCookieBannerEssential = function () {
    saveCookieConsent(false, false, 'essential_only');
    removeBanner();
    closeCookiePreferencesModal();
    if (typeof window.showToastNotification === 'function') window.showToastNotification('Yalnızca zorunlu teknik çerezler aktif bırakıldı.');
  };

  window.openCookiePreferencesModal = function () {
    ensureLegalUIInjected();
    var saved = getSavedCookieConsent();
    var prefEl = document.getElementById('dk-cc-toggle-pref');
    var anaEl = document.getElementById('dk-cc-toggle-analytics');
    if (prefEl && saved) prefEl.checked = Boolean(saved.preferences);
    if (anaEl && saved) anaEl.checked = Boolean(saved.analytics);
    var modal = document.getElementById('dk-cookie-prefs-modal');
    if (modal) modal.style.display = 'flex';
  };

  window.closeCookiePreferencesModal = function () {
    var modal = document.getElementById('dk-cookie-prefs-modal');
    if (modal) modal.style.display = 'none';
  };

  window.saveCustomCookiePreferences = function (useToggles) {
    if (!useToggles) {
      saveCookieConsent(false, false, 'custom_essential');
    } else {
      var prefEl = document.getElementById('dk-cc-toggle-pref');
      var anaEl = document.getElementById('dk-cc-toggle-analytics');
      saveCookieConsent(prefEl ? prefEl.checked : false, anaEl ? anaEl.checked : false, 'custom');
    }
    removeBanner();
    closeCookiePreferencesModal();
    if (typeof window.showToastNotification === 'function') window.showToastNotification('KVKK çerez tercihleriniz tarih damgasıyla kaydedildi.');
  };

  window.clearAllNonEssentialStorage = function () {
    saveCookieConsent(false, false, 'withdrawn');
    if (typeof window.showToastNotification === 'function') {
      window.showToastNotification('Tercih ve analitik çerez onayları geri çekildi.');
    } else {
      dkNotify('Tercih ve analitik çerez onaylarınız sıfırlandı.');
    }
  };

  window.submitKvkkRequest = function () {
    var nameEl = document.getElementById('dk-kvkk-req-name');
    var emailEl = document.getElementById('dk-kvkk-req-email');
    var typeEl = document.getElementById('dk-kvkk-req-type');
    var fbEl = document.getElementById('dk-kvkk-req-feedback');
    var name = nameEl ? nameEl.value.trim() : '';
    var email = emailEl ? emailEl.value.trim() : '';
    if (!name || !email || email.indexOf('@') === -1) {
      if (fbEl) {
        fbEl.style.display = 'block';
        fbEl.style.background = '#fef2f2';
        fbEl.style.color = '#b91c1c';
        fbEl.textContent = 'Lütfen geçerli ad soyad ve e-posta adresi giriniz.';
      }
      return;
    }
    var refNo = 'KVKK-' + Date.now().toString().slice(-6);
    try {
      var arr = JSON.parse(localStorage.getItem(DSAR_STORAGE_KEY) || '[]') || [];
      arr.unshift({ refNo: refNo, name: name, email: email, type: typeEl ? typeEl.value : 'Bilgi Talebi', timestamp: new Date().toISOString() });
      localStorage.setItem(DSAR_STORAGE_KEY, JSON.stringify(arr));
    } catch (e) {}
    if (nameEl) nameEl.value = '';
    if (emailEl) emailEl.value = '';
    if (fbEl) {
      fbEl.style.display = 'block';
      fbEl.style.background = '#ecfdf5';
      fbEl.style.color = '#065f46';
      fbEl.textContent = refNo + ' referans numarasıyla KVKK Madde 11 başvurunuz oluşturuldu. Talebinizi destek@diyetkalfa.com üzerinden de iletebilirsiniz.';
    }
  };

  window.switchLegalTab = function (docKey) {
    ensureLegalUIInjected();
    var doc = LEGAL_DOCS[docKey] || LEGAL_DOCS.kvkk;
    var badgeEl = document.getElementById('legal-doc-badge');
    var titleEl = document.getElementById('legal-doc-title');
    var subEl = document.getElementById('legal-doc-subtitle');
    var bodyEl = document.getElementById('legal-doc-body');

    if (badgeEl) badgeEl.textContent = doc.badge;
    if (titleEl) titleEl.textContent = doc.title;
    if (subEl) subEl.textContent = doc.subtitle;
    if (bodyEl) bodyEl.innerHTML = doc.body + LEGAL_IMPRINT_HTML;

    ['kvkk', 'cookies', 'terms', 'distance', 'refund', 'iso'].forEach(function (k) {
      var btn = document.getElementById('ltab-' + k);
      if (btn) btn.classList.toggle('active', k === docKey);
    });
  };

  window.openLegalModal = function (docKey) {
    ensureLegalUIInjected();
    window.switchLegalTab(docKey || 'kvkk');
    var modal = document.getElementById('modal-legal-doc');
    if (modal) modal.style.display = 'flex';
    var bodyEl = document.getElementById('legal-doc-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  };

  window.closeLegalModal = function () {
    var modal = document.getElementById('modal-legal-doc');
    if (modal) modal.style.display = 'none';
  };

  window.printLegalModalDoc = function () {
    var titleEl = document.getElementById('legal-doc-title');
    var subEl = document.getElementById('legal-doc-subtitle');
    var bodyEl = document.getElementById('legal-doc-body');
    var title = titleEl ? titleEl.textContent : 'Yasal Bilgilendirme';
    var sub = subEl ? subEl.textContent : '';
    var body = bodyEl ? bodyEl.innerHTML : '';
    var w = window.open('', '_blank', 'width=820,height=720');
    if (!w) { window.print(); return; }
    w.document.write('<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><title>' + title + ' - DiyetKalfa</title><style>body{font-family:system-ui,-apple-system,sans-serif;padding:32px;color:#0f172a;line-height:1.6;max-width:760px;margin:0 auto;}h1{font-size:20px;margin:0 0 6px;}p.sub{color:#475569;font-size:13px;margin:0 0 18px;border-bottom:1px solid #e2e8f0;padding-bottom:12px;}h4{font-size:14px;margin:16px 0 6px;}ul{padding-left:18px;}</style></head><body><h1>' + title + '</h1><p class="sub">' + sub + '</p>' + body + '</body></html>');
    w.document.close();
    w.focus();
    setTimeout(function () { w.print(); }, 250);
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      window.closeLegalModal();
      window.closeCookiePreferencesModal();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCookieBannerIfNeeded);
  } else {
    injectCookieBannerIfNeeded();
  }

  /* Unified 15px Luxury Navbar Typography, Layout (1280px, <=1120px Drawer) & Mega-Menu Handler */
  function injectUnifiedNavbarStyles() {
    if (document.getElementById('dk-unified-navbar-v5')) return;
    var st = document.createElement('style');
    st.id = 'dk-unified-navbar-v5';
    st.textContent =
      'header.app-header.dk-top-architecture { position: sticky !important; top: 12px !important; z-index: 1000 !important; max-width: 1280px !important; width: calc(100% - 28px) !important; margin: 12px auto 0 !important; border-radius: 18px !important; background: rgba(255,255,255,0.92) !important; backdrop-filter: blur(16px) !important; -webkit-backdrop-filter: blur(16px) !important; border: 1px solid rgba(15,23,42,0.08) !important; box-shadow: 0 10px 30px -14px rgba(15,23,42,0.12) !important; }\n' +
      'header.app-header.dk-top-architecture .dk-main-command-header { width: 100% !important; }\n' +
      'header.app-header.dk-top-architecture .dk-command-inner { position: relative !important; max-width: 1280px !important; margin: 0 auto !important; padding: 10px 22px !important; display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 18px !important; flex-wrap: nowrap !important; }\n' +
      'header.app-header.dk-top-architecture .dk-brand-pod { display: inline-flex !important; align-items: center !important; gap: 10px !important; flex-shrink: 0 !important; text-decoration: none !important; background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; transition: transform 0.25s ease !important; }\n' +
      'header.app-header.dk-top-architecture .dk-brand-pod:hover { transform: scale(1.02) !important; }\n' +
      'img[src*="logo-emblem.png?v=20261215"], .dk-embossed-logo { background: transparent !important; border: none !important; box-shadow: none !important; filter: none !important; object-fit: contain !important; transition: transform 0.25s ease !important; }\n' +
      'header.app-header.dk-top-architecture .dk-embossed-logo, header.app-header.dk-top-architecture .dk-brand-pod img { height: 40px !important; max-height: 40px !important; width: auto !important; display: block !important; mix-blend-mode: multiply; }\n' +
      '#dk-panel-sidebar img[src*="logo-emblem.png?v=20261215"], #dk-panel-sidebar img.dk-logo-processed { height: 38px !important; max-height: 38px !important; width: auto !important; mix-blend-mode: multiply; }\n' +
      'footer.dk-light-footer img[src*="logo-emblem.png?v=20261215"], footer.dk-light-footer img.dk-logo-processed { height: 36px !important; max-height: 36px !important; width: auto !important; object-fit: contain !important; mix-blend-mode: normal !important; }\n' +
      'img.dk-logo-processed { mix-blend-mode: normal !important; }\n' +
      '.dk-brand-lockup-link { display: inline-flex !important; align-items: center !important; gap: 10px !important; text-decoration: none !important; background: transparent !important; border: none !important; box-shadow: none !important; transition: transform 0.25s ease !important; }\n' +
      '.dk-brand-lockup-link:hover { transform: scale(1.02) !important; }\n' +
      '.dk-brand-lockup-text { font-family: "Plus Jakarta Sans", "Inter", sans-serif !important; font-size: 18px !important; font-weight: 800 !important; letter-spacing: -0.025em !important; line-height: 1 !important; display: inline-flex !important; align-items: baseline !important; white-space: nowrap !important; }\n' +
      '.dk-brand-lockup-diyet { color: #0f172a !important; }\n' +
      '.dk-brand-lockup-kalfa { color: #059669 !important; }\n' +
      'header.app-header.dk-top-architecture .dk-segmented-nav { display: flex !important; align-items: center !important; gap: 26px !important; background: transparent !important; border: none !important; padding: 0 !important; box-shadow: none !important; flex-wrap: nowrap !important; }\n' +
      'header.app-header.dk-top-architecture .dropdown-solutions-container { position: static !important; display: inline-flex !important; align-items: center !important; }\n' +
      'header.app-header.dk-top-architecture .dk-segmented-nav > a.dk-nav-pill, header.app-header.dk-top-architecture .dk-segmented-nav > a.dk-nav-pill.active, header.app-header.dk-top-architecture .dk-segmented-nav > a.dk-nav-pill[aria-current="page"], header.app-header.dk-top-architecture #btn-toggle-solutions { font-family: "Plus Jakarta Sans", "Inter", sans-serif !important; font-size: 15px !important; font-weight: 600 !important; letter-spacing: -0.01em !important; color: #1e293b !important; white-space: nowrap !important; text-decoration: none !important; background: transparent !important; background-color: transparent !important; border: none !important; border-bottom: none !important; padding: 8px 4px !important; border-radius: 0 !important; display: inline-flex !important; align-items: center !important; gap: 5px !important; cursor: pointer !important; transition: color 0.2s ease !important; box-shadow: none !important; }\n' +
      'header.app-header.dk-top-architecture .dk-segmented-nav > a.dk-nav-pill:hover, header.app-header.dk-top-architecture #btn-toggle-solutions:hover { color: #065f46 !important; background: transparent !important; background-color: transparent !important; border: none !important; box-shadow: none !important; }\n' +
      'html, body { background-color: #f8fafc; }\n' +
      'header.app-header.dk-top-architecture #solutions-dropdown-panel.dk-bento-mega-menu, header.app-header.dk-top-architecture #solutions-dropdown-panel.solutions-dropdown-box { position: absolute !important; top: calc(100% + 10px) !important; left: 50% !important; right: auto !important; animation: none !important; transform: translateX(-50%) !important; width: min(1140px, calc(100vw - 32px)) !important; max-width: 1140px !important; padding: 26px 28px !important; border-radius: 22px !important; box-sizing: border-box !important; background: #ffffff !important; border: 1px solid rgba(15, 23, 42, 0.09) !important; box-shadow: 0 32px 72px -18px rgba(15, 23, 42, 0.22) !important; z-index: 10050 !important; overflow: hidden !important; pointer-events: none; visibility: hidden; opacity: 0; transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s ease; }\n' +
      'header.app-header.dk-top-architecture #solutions-dropdown-panel.dk-mega-open, header.app-header.dk-top-architecture #solutions-dropdown-panel.open, header.app-header.dk-top-architecture #solutions-dropdown-panel.show { display: block !important; pointer-events: auto !important; visibility: visible !important; opacity: 1 !important; }\n' +
      '.dk-page-glass-transition { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 999999; background: radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.08) 0%, rgba(248, 250, 252, 0.94) 60%, rgba(241, 245, 249, 0.96) 100%); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; opacity: 0; pointer-events: none; transition: opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1); }\n' +
      '.dk-page-glass-transition.is-visible { opacity: 1; pointer-events: auto; }\n' +
      '@keyframes dkSoftReveal { from { opacity: 0; transform: translate3d(0, 12px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }\n' +
      '.dk-stagger-in { animation: dkSoftReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; will-change: transform, opacity; }\n' +
      '@media (prefers-reduced-motion: reduce) { .dk-stagger-in, #solutions-dropdown-panel, .dk-page-glass-transition { animation: none !important; transition: none !important; transform: none !important; } }\n' +
      '#solutions-dropdown-panel a, #solutions-dropdown-panel span, #solutions-dropdown-panel p, #solutions-dropdown-panel div, #solutions-dropdown-panel h3 { white-space: normal !important; word-break: normal !important; overflow-wrap: break-word !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-split { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) 250px !important; gap: 22px !important; align-items: stretch !important; width: 100% !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-col { min-width: 0 !important; display: flex !important; flex-direction: column !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-cat-label { font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 11px !important; font-weight: 800 !important; letter-spacing: 0.08em !important; text-transform: uppercase !important; color: #059669 !important; padding: 0 10px 10px !important; border-bottom: 1px solid #f1f5f9 !important; margin-bottom: 8px !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-cat-list { display: flex !important; flex-direction: column !important; gap: 4px !important; min-width: 0 !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-item { display: grid !important; grid-template-columns: 24px minmax(0, 1fr) !important; gap: 8px !important; align-items: start !important; padding: 9px 10px !important; border-radius: 12px !important; text-decoration: none !important; background: transparent !important; border: none !important; box-shadow: none !important; min-width: 0 !important; transition: background 0.18s ease !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-item:hover { background: #f0fdf4 !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-num { font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 11.5px !important; font-weight: 700 !important; color: #059669 !important; line-height: 1.4 !important; font-variant-numeric: tabular-nums !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-copy { min-width: 0 !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-title { font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 13.5px !important; font-weight: 700 !important; color: #0f172a !important; line-height: 1.3 !important; margin-bottom: 3px !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-item:hover .dk-mega-title { color: #065f46 !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-desc { font-family: "Inter", sans-serif !important; font-size: 12px !important; font-weight: 400 !important; color: #64748b !important; line-height: 1.42 !important; display: -webkit-box !important; -webkit-line-clamp: 2 !important; -webkit-box-orient: vertical !important; overflow: hidden !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-aside { min-width: 0 !important; background: radial-gradient(circle at 82% 18%, #0d5c46 0%, #05291f 62%, #02140f 100%) !important; color: #ffffff !important; border-radius: 18px !important; padding: 26px 22px !important; display: flex !important; flex-direction: column !important; justify-content: center !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-aside-tag { display: inline-block !important; font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 10px !important; font-weight: 800 !important; letter-spacing: 0.1em !important; color: #6ee7b7 !important; background: rgba(16, 185, 129, 0.18) !important; border: 1px solid rgba(52, 211, 153, 0.35) !important; padding: 4px 10px !important; border-radius: 999px !important; margin-bottom: 12px !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-aside-title { font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 18px !important; font-weight: 800 !important; color: #ffffff !important; line-height: 1.28 !important; margin: 0 0 10px !important; }\n' +
      '#solutions-dropdown-panel .dk-mega-aside-desc { font-family: "Inter", sans-serif !important; font-size: 12.5px !important; color: rgba(255, 255, 255, 0.82) !important; line-height: 1.55 !important; margin: 0 !important; }\n' +
      '@media (max-width: 1024px) { #solutions-dropdown-panel .dk-mega-split { grid-template-columns: 1fr !important; max-height: 75vh !important; overflow-y: auto !important; } }\n' +
      'header.app-header.dk-top-architecture #solutions-chevron { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 14px !important; height: 14px !important; transition: transform 0.22s ease !important; }\n' +
      'header.app-header.dk-top-architecture .dk-action-pod { display: inline-flex !important; align-items: center !important; gap: 10px !important; flex-shrink: 0 !important; white-space: nowrap !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-sim, header.app-header.dk-top-architecture .dk-btn-sim.active { font-family: "Plus Jakarta Sans", "Inter", sans-serif !important; font-size: 15px !important; font-weight: 600 !important; color: #1e293b !important; text-decoration: none !important; padding: 8px 4px !important; border-radius: 0 !important; background: transparent !important; background-color: transparent !important; border: none !important; box-shadow: none !important; white-space: nowrap !important; transition: color 0.2s ease !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-sim:hover { color: #065f46 !important; background: transparent !important; background-color: transparent !important; }\n' +
      'header a:focus, nav a:focus, header button:focus, nav button:focus, header a:focus-visible, nav a:focus-visible, header button:focus-visible, nav button:focus-visible { outline: none !important; box-shadow: none !important; background-color: transparent !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-start:focus, header.app-header.dk-top-architecture .dk-btn-panel-return:focus { background: linear-gradient(135deg, #059669 0%, #047857 100%) !important; }\n' +
      'header.app-header.dk-top-architecture .dk-action-divider { width: 1px !important; height: 18px !important; background: #e2e8f0 !important; display: inline-block !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-login { font-family: "Plus Jakarta Sans", "Inter", sans-serif !important; font-size: 14.5px !important; font-weight: 600 !important; color: #0f172a !important; background: #ffffff !important; border: 1px solid #cbd5e1 !important; padding: 8px 15px !important; border-radius: 10px !important; text-decoration: none !important; white-space: nowrap !important; transition: all 0.2s ease !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-login:hover { border-color: #059669 !important; color: #065f46 !important; background: #f0fdf4 !important; }\n' +
      'header.app-header.dk-top-architecture .dk-action-pod.dk-is-logged-in .dk-btn-login, header.app-header.dk-top-architecture .dk-action-pod.dk-is-logged-in .dk-btn-start:not(.dk-btn-panel-return) { display: none !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-start { font-family: "Plus Jakarta Sans", "Inter", sans-serif !important; font-size: 14.5px !important; font-weight: 700 !important; color: #ffffff !important; background: linear-gradient(135deg, #059669 0%, #047857 100%) !important; border: none !important; padding: 9px 17px !important; border-radius: 10px !important; text-decoration: none !important; display: inline-flex !important; align-items: center !important; gap: 6px !important; white-space: nowrap !important; box-shadow: 0 6px 16px -4px rgba(5,150,105,0.4) !important; transition: transform 0.2s ease, box-shadow 0.2s ease !important; }\n' +
      'header.app-header.dk-top-architecture .dk-btn-start:hover { transform: translateY(-1px) !important; box-shadow: 0 10px 22px -4px rgba(5,150,105,0.5) !important; }\n' +
      'header.app-header.dk-top-architecture .dk-mobile-actions { display: none !important; align-items: center !important; gap: 8px !important; }\n' +
      'header.app-header.dk-top-architecture .dk-mobile-cta { font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 13px !important; font-weight: 700 !important; color: #065f46 !important; background: #ecfdf5 !important; border: 1px solid rgba(5,150,105,0.25) !important; padding: 7px 13px !important; border-radius: 9px !important; text-decoration: none !important; white-space: nowrap !important; }\n' +
      'header.app-header.dk-top-architecture .dk-mobile-menu-btn { width: 38px !important; height: 38px !important; border-radius: 10px !important; border: 1px solid #e2e8f0 !important; background: #ffffff !important; color: #0f172a !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; cursor: pointer !important; }\n' +
      '@media (max-width: 1120px) {\n' +
      '  header.app-header.dk-top-architecture { width: calc(100% - 20px) !important; top: 8px !important; margin: 8px auto 0 !important; border-radius: 14px !important; }\n' +
      '  header.app-header.dk-top-architecture .dk-command-inner { padding: 9px 14px !important; }\n' +
      '  header.app-header.dk-top-architecture .dk-segmented-nav, header.app-header.dk-top-architecture .dk-btn-sim, header.app-header.dk-top-architecture .dk-action-divider, header.app-header.dk-top-architecture .dk-btn-login, header.app-header.dk-top-architecture .dk-btn-start, header.app-header.dk-top-architecture .dk-btn-panel-return { display: none !important; }\n' +
      '  header.app-header.dk-top-architecture .dk-mobile-actions { display: inline-flex !important; }\n' +
      '  header.app-header.dk-top-architecture .dk-embossed-logo { height: 34px !important; }\n' +
      '}\n' +
      'footer.dk-light-footer, footer#section-contact.dk-light-footer { background: radial-gradient(600px circle at 20% 0%, rgba(16, 185, 129, 0.14), transparent 60%), linear-gradient(180deg, #062C22 0%, #031B15 100%) !important; color: #e2e8f0 !important; border-top: 1px solid rgba(16, 185, 129, 0.25) !important; padding: 72px 24px 34px !important; margin-top: 56px !important; position: relative !important; }\n' +
      '.dk-prefooter-wrap { max-width: 1240px; margin: 56px auto -44px; padding: 0 24px; position: relative; z-index: 4; }\n' +
      '.dk-prefooter-wrap + footer.dk-light-footer { margin-top: 0 !important; padding-top: 96px !important; }\n' +
      '.dk-prefooter-card { background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 55%, #ecfdf5 100%); border: 1.5px solid rgba(5, 150, 105, 0.24); border-radius: 24px; padding: 38px 44px; display: flex; align-items: center; justify-content: space-between; gap: 28px; flex-wrap: wrap; box-shadow: 0 24px 56px -18px rgba(3, 27, 21, 0.28); color: #0f172a; }\n' +
      '.dk-prefooter-eyebrow { font-family: "Plus Jakarta Sans", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 0.12em; color: #059669; text-transform: uppercase; margin-bottom: 8px; }\n' +
      '.dk-prefooter-title { font-family: "Plus Jakarta Sans", sans-serif; font-size: clamp(22px, 2.6vw, 30px); font-weight: 800; color: #0f172a; letter-spacing: -0.025em; margin: 0; line-height: 1.2; max-width: 620px; }\n' +
      '.dk-prefooter-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\n' +
      '.dk-prefooter-btn-pri { background: linear-gradient(135deg, #059669 0%, #047857 100%); color: #ffffff; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14px; font-weight: 800; padding: 13px 22px; border-radius: 12px; text-decoration: none; white-space: nowrap; box-shadow: 0 12px 26px -8px rgba(5, 150, 105, 0.42); transition: transform 0.2s ease, filter 0.2s ease; }\n' +
      '.dk-prefooter-btn-pri:hover { transform: translateY(-1px); filter: brightness(1.06); }\n' +
      '.dk-prefooter-btn-sec { background: #ffffff; border: 1px solid #cbd5e1; color: #0f172a; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14px; font-weight: 700; padding: 12px 20px; border-radius: 12px; text-decoration: none; white-space: nowrap; transition: background 0.2s ease, border-color 0.2s ease; }\n' +
      '.dk-prefooter-btn-sec:hover { background: #f8fafc; border-color: #94a3b8; }\n' +
      '.dk-lf-inner { max-width: 1240px !important; margin: 0 auto !important; }\n' +
      '.dk-lf-grid { display: grid !important; grid-template-columns: 1.6fr 1fr 1fr 1fr !important; gap: 48px !important; margin-bottom: 36px !important; }\n' +
      '.dk-lf-col-title { font-family: "Plus Jakarta Sans", sans-serif !important; font-size: 11px !important; font-weight: 700 !important; letter-spacing: 0.1em !important; text-transform: uppercase !important; color: #6EE7B7 !important; margin-bottom: 14px !important; }\n' +
      '.dk-lf-links { list-style: none !important; margin: 0 !important; padding: 0 !important; display: flex !important; flex-direction: column !important; gap: 2px !important; }\n' +
      '.dk-lf-links a { display: inline-block !important; color: rgba(226, 232, 240, 0.8) !important; text-decoration: none !important; font-size: 13.5px !important; font-weight: 500 !important; line-height: 2.1 !important; transition: color 180ms ease, transform 180ms ease !important; }\n' +
      '.dk-lf-links a:hover { color: #FFFFFF !important; transform: translateX(3px) !important; }\n' +
      '.dk-lf-brand-desc { font-size: 13.5px !important; line-height: 1.65 !important; color: rgba(226, 232, 240, 0.78) !important; margin: 14px 0 18px !important; max-width: 360px !important; }\n' +
      '.dk-lf-badges { display: flex !important; flex-wrap: wrap !important; gap: 8px !important; margin-top: 4px !important; }\n' +
      '.dk-lf-badge { display: inline-flex !important; align-items: center !important; gap: 6px !important; font-size: 11.5px !important; font-weight: 600 !important; color: rgba(241, 245, 249, 0.9) !important; background: rgba(255,255,255,0.06) !important; border: 1px solid rgba(255,255,255,0.12) !important; padding: 5px 11px !important; border-radius: 999px !important; }\n' +
      '.dk-lf-badge svg { color: #34D399 !important; flex-shrink: 0 !important; }\n' +
      '.dk-lf-legal-box { background: transparent !important; border: none !important; border-top: 1px solid rgba(255,255,255,0.08) !important; border-left: 2px solid rgba(52, 211, 153, 0.45) !important; border-radius: 0 !important; padding: 18px 0 18px 16px !important; font-size: 12px !important; line-height: 1.65 !important; color: rgba(203, 213, 225, 0.76) !important; margin-bottom: 18px !important; }\n' +
      '.dk-lf-legal-box strong { color: #e2e8f0 !important; font-weight: 700 !important; }\n' +
      '.dk-lf-bottom { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 16px !important; flex-wrap: wrap !important; padding-top: 18px !important; border-top: 1px solid rgba(255,255,255,0.08) !important; font-size: 12.5px !important; color: rgba(148, 163, 184, 0.9) !important; }\n' +
      '.dk-lf-trust-row { display: inline-flex !important; align-items: center !important; flex-wrap: wrap !important; gap: 10px !important; font-size: 12px !important; font-weight: 500 !important; color: rgba(203, 213, 225, 0.8) !important; }\n' +
      '.dk-lf-trust-item { display: inline-flex !important; align-items: center !important; gap: 5px !important; white-space: nowrap !important; }\n' +
      '.dk-lf-trust-item svg { color: #34D399 !important; flex-shrink: 0 !important; }\n' +
      '.dk-lf-trust-dot { color: rgba(148, 163, 184, 0.45) !important; }\n' +
      'footer.dk-light-footer .dk-brand-lockup-diyet { color: #ffffff !important; }\n' +
      'footer.dk-light-footer .dk-brand-lockup-kalfa { color: #34d399 !important; }\n' +
      '@media (max-width: 960px) { .dk-lf-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; } .dk-prefooter-card { padding: 28px 22px; } }\n' +
      '@media (max-width: 640px) { .dk-lf-grid { grid-template-columns: 1fr !important; gap: 28px !important; } .dk-lf-bottom { flex-direction: column !important; align-items: flex-start !important; } }\n' +
      '.dk-mobile-drawer { position: fixed; inset: 0; z-index: 10020; background: rgba(255,255,255,0.98); backdrop-filter: blur(18px); padding: 20px; display: flex; flex-direction: column; justify-content: space-between; opacity: 0; pointer-events: none; transform: translateY(-10px); transition: opacity 0.25s ease, transform 0.25s ease; overflow-y: auto; }\n' +
      '.dk-mobile-drawer.is-open { opacity: 1; pointer-events: auto; transform: translateY(0); }\n' +
      '.dk-mobile-drawer-top { display: flex; align-items: center; justify-content: space-between; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0; margin-bottom: 12px; }\n' +
      '.dk-mobile-drawer-close { width: 38px; height: 38px; border-radius: 10px; border: 1px solid #e2e8f0; background: #f8fafc; color: #0f172a; font-size: 22px; cursor: pointer; }\n' +
      '.dk-mobile-drawer-list { display: flex; flex-direction: column; gap: 6px; }\n' +
      '.dk-mobile-nav-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border-radius: 12px; font-family: "Plus Jakarta Sans", sans-serif; font-size: 15px; font-weight: 600; color: #1e293b; text-decoration: none; background: transparent; border: none; width: 100%; cursor: pointer; text-align: left; }\n' +
      '.dk-mobile-nav-item.active, .dk-mobile-nav-item:hover { background: #ecfdf5; color: #065f46; }\n' +
      '.dk-mobile-solutions-sub { display: none; flex-direction: column; gap: 4px; padding: 4px 0 8px 12px; }\n' +
      '.dk-mobile-solutions-sub.is-open { display: flex; }\n' +
      '.dk-mobile-sol-link { font-size: 13.5px; font-weight: 600; color: #334155; text-decoration: none; padding: 7px 10px; border-radius: 8px; }\n' +
      '.dk-mobile-drawer-footer { display: flex; flex-direction: column; gap: 10px; padding-top: 16px; border-top: 1px solid #e2e8f0; margin-top: 16px; }\n' +
      '.dk-mobile-footer-primary { display: block; text-align: center; padding: 13px; border-radius: 12px; background: linear-gradient(135deg, #059669 0%, #047857 100%); color: #ffffff; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14.5px; font-weight: 700; text-decoration: none; }\n' +
      '.dk-mobile-footer-sec { display: block; text-align: center; padding: 12px; border-radius: 12px; border: 1px solid #cbd5e1; background: #ffffff; color: #0f172a; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14px; font-weight: 700; text-decoration: none; }\n';
    document.head.appendChild(st);
  }
  injectUnifiedNavbarStyles();

  if (typeof window.toggleSolutionsMenu !== 'function') {
    window.toggleSolutionsMenu = function (e) {
      if (e) e.stopPropagation();
      var panel = document.getElementById('solutions-dropdown-panel');
      var chev = document.getElementById('solutions-chevron');
      if (!panel) return;
      var open = panel.classList.toggle('dk-mega-open');
      panel.style.display = open ? 'block' : '';
      if (chev) chev.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
    };
    document.addEventListener('click', function (ev) {
      var panel = document.getElementById('solutions-dropdown-panel');
      var wrap = document.querySelector('.dropdown-solutions-container');
      if (panel && wrap && !wrap.contains(ev.target)) {
        panel.classList.remove('dk-mega-open');
        panel.style.display = '';
        var chev = document.getElementById('solutions-chevron');
        if (chev) chev.style.transform = 'rotate(0deg)';
      }
    });
  }

  function syncArchitecturalHeaderScroll() {
    var hdr = document.querySelector('header.app-header.dk-top-architecture');
    if (!hdr) return;
    if ((window.scrollY || window.pageYOffset || 0) > 24) {
      hdr.classList.add('is-scrolled');
    } else {
      hdr.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', syncArchitecturalHeaderScroll, { passive: true });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncArchitecturalHeaderScroll);
  } else {
    syncArchitecturalHeaderScroll();
  }

  var DK_MEGA_MODULES_12 = [
    { cat: 'Beslenme & Bilimsel Analiz', num: '01', slug: 'beslenme-planlayici', title: '7 Günlük Beslenme Planlayıcı', desc: 'DSÖ 2024 ve TÜBER bilimsel kılavuzları bazlı otomatik makro motoru' },
    { cat: 'Beslenme & Bilimsel Analiz', num: '02', slug: 'besin-degisim', title: 'Akıllı Besin Değişim Cetveli', desc: 'Kalori ve karbonhidrat eşdeğerli porsiyon dönüşümü' },
    { cat: 'Beslenme & Bilimsel Analiz', num: '03', slug: 'biyokimya-homair', title: 'Biyokimya & HOMA-IR Takibi', desc: 'Kan parametreleri ve insülin direnci referans aralığı' },
    { cat: 'Beslenme & Bilimsel Analiz', num: '04', slug: 'turkomp-kutuphanesi', title: 'Türkomp 13.440+ Besin Kütüphanesi', desc: 'Glisemik indeks ve mikro/makro besin veritabanı' },
    { cat: 'Danışan & Merkez Operasyonu', num: '05', slug: 'vucut-analizi-bia', title: 'Vücut Kompozisyonu & BIA Analizi', desc: 'Yağ, kas, su oranı ve haftalık gelişim grafikleri' },
    { cat: 'Danışan & Merkez Operasyonu', num: '06', slug: 'dijital-anamnez', title: 'Dijital Anamnez & Danışan Formu', desc: 'Hastalık öyküsü, alerjen ve alışkanlık kaydı' },
    { cat: 'Danışan & Merkez Operasyonu', num: '07', slug: 'danisan-kasasi', title: 'Danışan Kasası & Yerel Arşiv', desc: 'KVKK uyumlu cihaz içi şifreli danışan dosyaları' },
    { cat: 'Danışan & Merkez Operasyonu', num: '08', slug: 'randevu-hatirlatici', title: 'Randevu & WhatsApp Hatırlatıcı', desc: 'Seans takvimi ve otomatik danışan bilgilendirme' },
    { cat: 'Kurumsal Çıktı & Büyüme', num: '09', slug: 'antetli-a4-pdf', title: 'Kurumsal Antetli A4 PDF Çıktı', desc: 'Kendi logonuzla tek tıkla yazdırılabilir plan' },
    { cat: 'Kurumsal Çıktı & Büyüme', num: '10', slug: 'akilli-pazar-listesi', title: 'Akıllı Pazar & Alışveriş Listesi', desc: '7 günlük menüden otomatik kategorize alışveriş listesi' },
    { cat: 'Kurumsal Çıktı & Büyüme', num: '11', slug: 'seans-tahsilat', title: 'Seans Paketi & Tahsilat Yönetimi', desc: 'Kalan seans, paket yenileme ve gelir takibi' },
    { cat: 'Kurumsal Çıktı & Büyüme', num: '12', slug: 'biolink-reels-studyosu', title: 'Bio Link & Sosyal Medya Stüdyosu', desc: 'Kişisel randevu vitrini ve içerik kurguları' }
  ];

  function handleSolutionLinkClick(e, slug) {
    if (typeof window.selectSolutionModule === 'function') {
      e.preventDefault();
      window.selectSolutionModule(slug, false, true);
      var panel = document.getElementById('solutions-dropdown-panel');
      if (panel) panel.classList.remove('dk-mega-open');
      var drawer = document.getElementById('dk-mobile-drawer');
      if (drawer) {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return false;
    }
    return true;
  }
  window.dkHandleSolutionClick = handleSolutionLinkClick;

  function upgradeSolutionsMegaMenu() {
    var panel = document.getElementById('solutions-dropdown-panel');
    if (!panel) return;
    var cats = [
      'Beslenme & Bilimsel Analiz',
      'Danışan & Merkez Operasyonu',
      'Kurumsal Çıktı & Büyüme'
    ];
    var idxGlobal = 0;
    var catsHtml = cats.map(function (catName) {
      var list = DK_MEGA_MODULES_12.filter(function (m) { return m.cat === catName; });
      var items = list.map(function (m) {
        var delay = (idxGlobal++) * 16;
        return '<a href="cozumler.html?modul=' + m.slug + '" class="dk-mega-item" data-dk-slug="' + m.slug + '" style="transition-delay:' + delay + 'ms;" onclick="return window.dkHandleSolutionClick ? window.dkHandleSolutionClick(event, \'' + m.slug + '\') : true;">' +
          '<span class="dk-mega-num">' + m.num + '</span>' +
          '<div class="dk-mega-copy"><div class="dk-mega-title">' + m.title + '</div><div class="dk-mega-desc">' + m.desc + '</div></div>' +
        '</a>';
      }).join('');
      return '<div class="dk-mega-col"><div class="dk-mega-cat-label">' + catName + '</div><div class="dk-mega-cat-list">' + items + '</div></div>';
    }).join('');

    panel.innerHTML =
      '<div class="dk-mega-split">' +
        catsHtml +
        '<aside class="dk-mega-aside">' +
          '<div>' +
            '<span class="dk-mega-aside-tag">TEK PAKET | TAM YETKİ</span>' +
            '<h3 class="dk-mega-aside-title">12 Modülün Tamamı Tek Panelde</h3>' +
            '<p class="dk-mega-aside-desc">Ayrı eklenti ücreti olmadan beslenme planlamadan tahsilat takibine tüm altyapıyı tek merkezden yönetin.</p>' +
          '</div>' +
        '</aside>' +
      '</div>';

    // Çözümler açılır menüsünün takılı kalmasını kesin önleyen evrensel kapatma yöneticisi
    if (!window.__dkMegaGuardBound) {
      window.__dkMegaGuardBound = true;
      var closeMega = function () {
        var p = document.getElementById('solutions-dropdown-panel');
        var b = document.getElementById('btn-toggle-solutions');
        var chev = document.getElementById('solutions-chevron');
        if (p) {
          p.classList.remove('dk-mega-open', 'open', 'show');
          p.style.display = 'none';
        }
        if (b) b.setAttribute('aria-expanded', 'false');
        if (chev) chev.style.transform = 'rotate(0deg)';
      };
      window.dkCloseSolutionsMega = closeMega;

      // Tekil, çakışmasız Çözümler aç/kapa yöneticisi (inline onclick="toggleSolutionsMenu(event)" ile birebir uyumlu)
      window.toggleSolutionsMenu = function (ev) {
        if (ev) { ev.preventDefault(); ev.stopPropagation(); }
        var p = document.getElementById('solutions-dropdown-panel');
        var b = document.getElementById('btn-toggle-solutions');
        var chev = document.getElementById('solutions-chevron');
        if (!p) return;
        var willOpen = !p.classList.contains('dk-mega-open');
        if (willOpen) {
          p.style.display = 'block';
          p.classList.add('dk-mega-open');
          if (b) b.setAttribute('aria-expanded', 'true');
          if (chev) chev.style.transform = 'rotate(180deg)';
        } else {
          closeMega();
        }
      };

      var toggleBtn = document.getElementById('btn-toggle-solutions');
      if (toggleBtn && !toggleBtn.getAttribute('onclick')) {
        toggleBtn.addEventListener('click', window.toggleSolutionsMenu);
      }

      document.addEventListener('click', function (ev) {
        var p = document.getElementById('solutions-dropdown-panel');
        if (!p || !p.classList.contains('dk-mega-open')) return;
        var container = ev.target && ev.target.closest ? ev.target.closest('.dropdown-solutions-container') : null;
        if (!container) closeMega();
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeMega();
      });
      window.addEventListener('scroll', closeMega, { passive: true });
      window.addEventListener('blur', closeMega);
      panel.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('a')) closeMega();
      });
    }
  }

  window.dkShowTransitionOverlay = function (subtitle) {
    try {
      var el = document.getElementById('dk-glass-transition');
      if (!el) {
        el = document.createElement('div');
        el.id = 'dk-glass-transition';
        el.className = 'dk-page-glass-transition';
        el.innerHTML =
          '<div style="display:inline-flex;align-items:center;gap:10px;">' +
            '<img src="logo-emblem.png?v=20261215" alt="DiyetKalfa" style="height:40px;width:auto;object-fit:contain;">' +
            '<span style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:24px;font-weight:800;letter-spacing:-0.025em;"><span style="color:#0f172a;">Diyet</span><span style="color:#059669;">Kalfa</span></span>' +
          '</div>' +
          '<div id="dk-glass-trans-sub" style="font-family:\'Inter\',sans-serif;font-size:13px;font-weight:600;color:#475569;"></div>' +
          '<div style="width:180px;height:3px;background:#e2e8f0;border-radius:999px;overflow:hidden;">' +
            '<div style="width:72%;height:100%;background:linear-gradient(90deg,#10b981,#059669);border-radius:999px;"></div>' +
          '</div>';
        document.body.appendChild(el);
      }
      var subEl = document.getElementById('dk-glass-trans-sub');
      if (subEl) subEl.textContent = subtitle || 'Yükleniyor...';
      requestAnimationFrame(function () { el.classList.add('is-visible'); });
    } catch (e) {}
  };

  function hasValidSupabaseTokenSync() {
    try {
      var q = new URLSearchParams(window.location.search);
      if (q.get('auth_required') === '1' || q.get('session_replaced') === '1') {
        localStorage.removeItem('dk_user_session');
        localStorage.removeItem('dk_license_status');
        return false;
      }
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/.test(k)) {
          var raw = localStorage.getItem(k);
          if (!raw) continue;
          var parsed = JSON.parse(raw);
          var token = parsed && (parsed.access_token || (parsed.currentSession && parsed.currentSession.access_token));
          var expAt = parsed && (parsed.expires_at || (parsed.currentSession && parsed.currentSession.expires_at));
          if (token && (!expAt || (expAt * 1000) > Date.now())) {
            return true;
          }
        }
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  function applyHeaderSessionState(hdr, isLoggedIn) {
    if (!hdr) return;
    var actionPod = hdr.querySelector('.dk-action-pod');
    if (!actionPod) return;
    var isLoginPage = /giris\.html/i.test(window.location.pathname || '');
    var loginBtn = actionPod.querySelector('.dk-btn-login');
    var startBtn = actionPod.querySelector('.dk-btn-start:not(.dk-btn-panel-return)');
    var retBtn = actionPod.querySelector('.dk-btn-panel-return');

    if (isLoggedIn) {
      actionPod.classList.add('dk-is-logged-in');
      if (loginBtn) loginBtn.style.setProperty('display', 'none', 'important');
      if (startBtn) startBtn.style.setProperty('display', 'none', 'important');
      if (!retBtn) {
        retBtn = document.createElement('a');
        retBtn.href = 'panel.html';
        retBtn.className = 'dk-btn-start dk-btn-panel-return';
        retBtn.innerHTML = '<span>Panele Dön</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
        actionPod.appendChild(retBtn);
      }
      retBtn.style.removeProperty('display');
    } else {
      actionPod.classList.remove('dk-is-logged-in');
      if (retBtn) retBtn.remove();
      if (loginBtn) {
        if (isLoginPage) {
          loginBtn.style.setProperty('display', 'none', 'important');
        } else {
          loginBtn.style.removeProperty('display');
        }
      }
      if (startBtn) {
        startBtn.style.removeProperty('display');
        if (isLoginPage) {
          startBtn.href = 'kayit.html?paket=ucretsiz';
          startBtn.innerHTML = '<span>Ücretsiz Kayıt Ol &rarr;</span>';
        }
      }
    }

    var mobCta = hdr.querySelector('.dk-mobile-cta');
    if (mobCta) {
      if (isLoggedIn) {
        mobCta.href = 'panel.html';
        mobCta.textContent = 'Panele Dön →';
        mobCta.style.cssText = 'background:#059669 !important;color:#ffffff !important;border-color:#059669 !important;';
      } else {
        mobCta.href = isLoginPage ? 'kayit.html?paket=ucretsiz' : 'giris.html';
        mobCta.textContent = isLoginPage ? 'Kayıt Ol' : 'Giriş Yap';
        mobCta.style.cssText = '';
      }
    }
    var mobFootPri = document.querySelector('#dk-mobile-drawer .dk-mobile-footer-primary');
    if (mobFootPri) {
      mobFootPri.href = isLoggedIn ? 'panel.html' : 'kayit.html?paket=ucretsiz';
      mobFootPri.textContent = isLoggedIn ? 'Panele Dön →' : 'Ücretsiz Başla →';
    }
  }

  /* Bespoke Mobile Header Actions & Frosted Drawer + Real Supabase Session-Aware Panele Dön */
  function initMobileNavDrawer() {
    upgradeSolutionsMegaMenu();
    var hdr = document.querySelector('header.app-header.dk-top-architecture');
    if (!hdr) return;
    var isLoggedIn = hasValidSupabaseTokenSync();
    var actionPod = hdr.querySelector('.dk-action-pod');
    applyHeaderSessionState(hdr, isLoggedIn);
    if (window.DKSupabase && typeof window.DKSupabase.getSession === 'function') {
      window.DKSupabase.getSession().then(function (sess) {
        applyHeaderSessionState(hdr, Boolean(sess && sess.user));
      }).catch(function () {});
    }
    if (actionPod && !hdr.querySelector('.dk-mobile-actions')) {
      var mobActions = document.createElement('div');
      mobActions.className = 'dk-mobile-actions';
      mobActions.innerHTML =
        (isLoggedIn
          ? '<a href="panel.html" class="dk-mobile-cta" style="background:#059669 !important;color:#ffffff !important;border-color:#059669 !important;">Panele Dön →</a>'
          : '<a href="giris.html" class="dk-mobile-cta">Giriş Yap</a>') +
        '<button type="button" id="dk-mobile-menu-toggle" class="dk-mobile-menu-btn" aria-label="Menüyü Aç" aria-expanded="false">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
        '</button>';
      actionPod.appendChild(mobActions);
    }

    if (document.getElementById('dk-mobile-drawer')) return;
    var path = (window.location.pathname || '').split('/').pop() || 'index.html';
    var activeHref = path.split('?')[0] || 'index.html';
    var activePill = hdr.querySelector('.dk-nav-pill.active');
    if (activePill && activePill.getAttribute('href')) {
      activeHref = activePill.getAttribute('href');
    }

    var arrowSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
    var chevSvg = '<svg id="dk-mob-sol-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="transition: transform 0.25s ease;" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

    var drawer = document.createElement('div');
    drawer.id = 'dk-mobile-drawer';
    drawer.className = 'dk-mobile-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div>' +
        '<div class="dk-mobile-drawer-top">' +
          '<a href="index.html" style="display:inline-flex;align-items:center;"><img src="logo-emblem.png?v=20261215" alt="DiyetKalfa" style="height:34px;width:auto;"></a>' +
          '<button type="button" id="dk-mobile-drawer-close" class="dk-mobile-drawer-close" aria-label="Menüyü Kapat">×</button>' +
        '</div>' +
        '<nav class="dk-mobile-drawer-list" aria-label="Mobil Menü">' +
          '<a href="index.html" class="dk-mobile-nav-item' + (activeHref === 'index.html' ? ' active' : '') + '"><span>Ana Sayfa</span>' + arrowSvg + '</a>' +
          '<a href="ozellikler.html" class="dk-mobile-nav-item' + (activeHref === 'ozellikler.html' ? ' active' : '') + '"><span>Özellikler</span>' + arrowSvg + '</a>' +
          '<button type="button" id="dk-mob-sol-toggle" class="dk-mobile-nav-item" aria-expanded="false"><span>Çözümler</span>' + chevSvg + '</button>' +
          '<div id="dk-mob-sol-sub" class="dk-mobile-solutions-sub">' +
            DK_MEGA_MODULES_12.map(function (m) {
              return '<a href="cozumler.html?modul=' + m.slug + '" class="dk-mobile-sol-link" onclick="return window.dkHandleSolutionClick ? window.dkHandleSolutionClick(event, \'' + m.slug + '\') : true;"><span style="color:#059669;font-weight:700;margin-right:6px;">' + m.num + '</span>' + m.title + '</a>';
            }).join('') +
          '</div>' +
          '<a href="fiyatlar.html" class="dk-mobile-nav-item' + (activeHref === 'fiyatlar.html' ? ' active' : '') + '"><span>Fiyatlar</span>' + arrowSvg + '</a>' +
          '<a href="sss.html" class="dk-mobile-nav-item' + (activeHref === 'sss.html' ? ' active' : '') + '"><span>SSS</span>' + arrowSvg + '</a>' +
          '<a href="iletisim.html" class="dk-mobile-nav-item' + (activeHref === 'iletisim.html' ? ' active' : '') + '"><span>İletişim</span>' + arrowSvg + '</a>' +
        '</nav>' +
      '</div>' +
      '<div class="dk-mobile-drawer-footer">' +
        (isLoggedIn
          ? '<a href="panel.html" class="dk-mobile-footer-primary">Panele Dön →</a>'
          : '<a href="kayit.html?paket=ucretsiz" class="dk-mobile-footer-primary">Ücretsiz Başla →</a>') +
        '<a href="demo.html" class="dk-mobile-footer-sec" style="width:100%;">Canlı Demo</a>' +
      '</div>';

    document.body.appendChild(drawer);

    var items = drawer.querySelectorAll('.dk-mobile-nav-item');
    items.forEach(function (item, idx) {
      item.style.transitionDelay = (idx * 35) + 'ms';
    });

    window.openDkMobileDrawer = function () {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      var btn = document.getElementById('dk-mobile-menu-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    window.closeDkMobileDrawer = function () {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      var btn = document.getElementById('dk-mobile-menu-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    var openBtn = document.getElementById('dk-mobile-menu-toggle');
    var closeBtn = document.getElementById('dk-mobile-drawer-close');
    var solToggle = document.getElementById('dk-mob-sol-toggle');
    var solSub = document.getElementById('dk-mob-sol-sub');
    var solChev = document.getElementById('dk-mob-sol-chev');

    if (openBtn) openBtn.addEventListener('click', window.openDkMobileDrawer);
    if (closeBtn) closeBtn.addEventListener('click', window.closeDkMobileDrawer);
    if (solToggle && solSub) {
      solToggle.addEventListener('click', function () {
        var expanded = solSub.classList.toggle('is-open');
        solToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        if (solChev) solChev.style.transform = expanded ? 'rotate(180deg)' : 'rotate(0deg)';
      });
    }
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', window.closeDkMobileDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        window.closeDkMobileDrawer();
      }
    });
  }

  /* Instant Zero-Flicker Brand Lockup (Static Transparent logo-emblem.png?v=20261215 — No Delayed Canvas Swap) */
  function initLuxuryBrandLockup() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img[src*="logo-emblem.png?v=20261215"], img[src*="logo-emblem.png?v=20261215"]'));
    if (!imgs.length) return;
    imgs.forEach(function (img) {
      if (img.dataset.dkLogoUpgraded === '1') return;
      img.dataset.dkLogoUpgraded = '1';
      var parent = img.parentElement;
      var inHeader = Boolean(img.closest('header.app-header, .dk-mobile-drawer-top'));
      var inFooter = Boolean(img.closest('footer.dk-light-footer'));
      var inSidebar = Boolean(img.closest('#dk-panel-sidebar'));
      var isDarkHeroLogo = Boolean(img.closest('.dk-giris-showcase, .dk-dark-stage, [style*="02140f"], [style*="06281e"]'));

      if ((inHeader || inFooter || inSidebar) && !isDarkHeroLogo && parent) {
        if (img.getAttribute('src') !== 'logo-emblem.png?v=20261215') {
          img.src = 'logo-emblem.png?v=20261215';
        }
        img.classList.add('dk-logo-processed');
        parent.classList.add('dk-brand-lockup-link');
        if (!parent.querySelector('.dk-brand-lockup-text')) {
          var span = document.createElement('span');
          span.className = 'dk-brand-lockup-text';
          span.innerHTML = '<span class="dk-brand-lockup-diyet">Diyet</span><span class="dk-brand-lockup-kalfa">Kalfa</span>';
          parent.appendChild(span);
        }
      } else if (img.getAttribute('src') && img.getAttribute('src').indexOf('logo-emblem.png?v=20261215') >= 0 && img.getAttribute('src').indexOf('?v=202612') < 0) {
        img.src = 'logo-emblem.png?v=20261215';
        img.classList.add('dk-logo-processed');
      }
    });
  }

  /* Flagship Dark Emerald-Obsidian Pre-Footer CTA & 4-Column Dark Footer */
  function upgradeFlagshipDarkFooter() {
    var footer = document.querySelector('footer.dk-light-footer');
    if (!footer || footer.dataset.dkDarkUpgraded === '1') return;
    footer.dataset.dkDarkUpgraded = '1';

    var path = (window.location.pathname || '').toLowerCase();
    var isHomePath = /\/(index\.html)?$/.test(path) || path === '' || path === '/diyetkalfa/' || path === '/diyetkalfa';
    var isPromoPage = !isHomePath && !/(giris|kayit|odeme|panel)\.html/.test(path) && !footer.classList.contains('no-cta-stage');
    var isDemoPage = /demo\.html/.test(path);
    var curYear = new Date().getFullYear();
    if (isPromoPage && !document.getElementById('dk-prefooter-cta-wrap')) {
      var pre = document.createElement('section');
      pre.id = 'dk-prefooter-cta-wrap';
      pre.className = 'dk-prefooter-wrap';
      pre.setAttribute('aria-label', 'Çalışma Alanı Başlat');
      pre.innerHTML =
        '<div class="dk-prefooter-card">' +
          '<div>' +
            '<div class="dk-prefooter-eyebrow">DİJİTAL BESLENME MERKEZİ STANDARDI</div>' +
            '<h2 class="dk-prefooter-title">Beslenme Planlama ve Merkez Yönetiminizi Tek Ekranda Birleştirin</h2>' +
          '</div>' +
          '<div class="dk-prefooter-actions">' +
            '<a href="kayit.html?paket=ucretsiz" class="dk-prefooter-btn-pri">Ücretsiz Çalışma Alanı Aç &rarr;</a>' +
            (isDemoPage
              ? '<a href="fiyatlar.html" class="dk-prefooter-btn-sec">Paketleri İncele</a>'
              : '<a href="demo.html" class="dk-prefooter-btn-sec">Canlı Demoyu İncele</a>') +
          '</div>' +
        '</div>';
      footer.parentNode.insertBefore(pre, footer);
    }

    var shieldSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>';
    var dbSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>';
    var lockSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

    footer.innerHTML =
      '<div class="dk-lf-inner">' +
        '<div class="dk-lf-grid">' +
          '<div>' +
            '<a href="index.html" class="dk-brand-lockup-link"><img src="logo-emblem.png?v=20261215" alt="DiyetKalfa" class="dk-logo-processed" style="height:36px;width:auto;"><span class="dk-brand-lockup-text"><span class="dk-brand-lockup-diyet">Diyet</span><span class="dk-brand-lockup-kalfa">Kalfa</span></span></a>' +
            '<p class="dk-lf-brand-desc">Beslenme uzmanları ve danışmanlık merkezleri için DSÖ 2024 ve TÜBER kılavuzları baz alınarak geliştirilmiş modern planlama ve merkez yönetim platformu.</p>' +
            '<div class="dk-lf-badges">' +
              '<span class="dk-lf-badge">' + shieldSvg + '<span>6698 KVKK Uyumlu Altyapı</span></span>' +
              '<span class="dk-lf-badge">' + dbSvg + '<span>Geniş Besin Kompozisyon Veritabanı</span></span>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<div class="dk-lf-col-title">ÇÖZÜM MODÜLLERİ</div>' +
            '<ul class="dk-lf-links">' +
              '<li><a href="cozumler.html?modul=beslenme-planlayici">7 Günlük Beslenme Planlayıcı</a></li>' +
              '<li><a href="cozumler.html?modul=besin-degisim">Akıllı Besin Değişim Cetveli</a></li>' +
              '<li><a href="cozumler.html?modul=biyokimya-homair">Biyokimya &amp; HOMA-IR Takibi</a></li>' +
              '<li><a href="cozumler.html?modul=vucut-analizi-bia">Vücut Analizi &amp; BIA Grafikleri</a></li>' +
              '<li><a href="cozumler.html?modul=antetli-a4-pdf">Kurumsal Antetli A4 PDF</a></li>' +
              '<li><a href="cozumler.html?modul=seans-tahsilat">Seans &amp; Tahsilat Yönetimi</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<div class="dk-lf-col-title">PLATFORM &amp; DESTEK</div>' +
            '<ul class="dk-lf-links">' +
              '<li><a href="ozellikler.html">Platform Özellikleri</a></li>' +
              '<li><a href="fiyatlar.html">Paketler &amp; Fiyatlandırma</a></li>' +
              '<li><a href="demo.html">Etkileşimli Canlı Demo</a></li>' +
              '<li><a href="sss.html">Sıkça Sorulan Sorular (SSS)</a></li>' +
              '<li><a href="iletisim.html">Teknik Destek &amp; İletişim</a></li>' +
              '<li><a href="giris.html">Çalışma Alanı Girişi</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<div class="dk-lf-col-title">YASAL &amp; GÜVENLİK</div>' +
            '<ul class="dk-lf-links">' +
              '<li><a href="javascript:void(0)" onclick="openLegalModal(\'kvkk\')">KVKK Aydınlatma Metni</a></li>' +
              '<li><a href="javascript:void(0)" onclick="openLegalModal(\'terms\')">Kullanım Koşulları</a></li>' +
              '<li><a href="javascript:void(0)" onclick="openLegalModal(\'distance\')">Mesafeli Satış Sözleşmesi</a></li>' +
              '<li><a href="javascript:void(0)" onclick="openLegalModal(\'refund\')">İptal &amp; İade Politikası</a></li>' +
              '<li><a href="javascript:void(0)" onclick="openLegalModal(\'cookies\')">Çerez Politikası</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="dk-lf-legal-box">' +
          '<strong>Yasal Uyarı &amp; Bilimsel Kaynak Atfı:</strong> DiyetKalfa, yalnızca yetkili beslenme uzmanlarının planlama süreçlerini kolaylaştıran bir karar destek yazılımıdır; tıbbi tanı veya tedavi amacı taşımaz. Hesaplamalarda DSÖ 2024 ve TÜBER bilimsel kılavuzları ile Geniş Besin Kompozisyon Veritabanı referans alınmıştır.' +
        '</div>' +
        '<div class="dk-lf-bottom">' +
          '<span>© ' + curYear + ' DiyetKalfa Yazılım ve Teknoloji Hizmetleri | Türkiye</span>' +
          '<div class="dk-lf-trust-row">' +
            '<span class="dk-lf-trust-item">' + lockSvg + '<span>256-Bit SSL Şifreleme</span></span>' +
            '<span class="dk-lf-trust-dot" aria-hidden="true">·</span>' +
            '<span class="dk-lf-trust-item">' + shieldSvg + '<span>Güvenli Veri Mimarisi</span></span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initMobileNavDrawer();
      upgradeFlagshipDarkFooter();
      initLuxuryBrandLockup();
    });
  } else {
    initMobileNavDrawer();
    upgradeFlagshipDarkFooter();
    initLuxuryBrandLockup();
  }

  /* Luxury Above-the-Fold Stagger & Scroll-Reveal (IntersectionObserver, Single-Run Cascade) */
  function initDkScrollReveal() {
    if (/panel\.html/i.test(window.location.pathname || '')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 1. Above-the-Fold Staggered Choreography (0ms, 80ms, 160ms, 240ms, 300ms)
    var heroRoot = document.querySelector('.dk-hero-grid, .dk-sol-hero, .demo-hero, .login-container, .register-card-wrap');
    if (heroRoot) {
      var hEyebrow = heroRoot.querySelector('.dk-eyebrow, .demo-badge, .login-kicker');
      var hTitle = heroRoot.querySelector('h1, .login-side-title');
      var hDesc = heroRoot.querySelector('p, .demo-subtitle, .login-side-desc');
      var hCtas = heroRoot.querySelector('.dk-sol-ctas, .demo-trust-pills, .dk-hero-cta-primary');
      var hStage = heroRoot.querySelector('.dk-obsidian-stage, .dk-sol-stage-card, .login-preview-card');
      [
        [hEyebrow, 0],
        [hTitle, 80],
        [hDesc, 160],
        [hCtas && hCtas.classList.contains('dk-hero-cta-primary') ? hCtas.parentElement : hCtas, 240],
        [hStage, 300]
      ].forEach(function (pair) {
        var el = pair[0];
        if (!el) return;
        el.classList.add('dk-hero-stagger');
        el.style.animationDelay = pair[1] + 'ms';
      });
    }

    // 2. Scroll Reveal (IntersectionObserver, 70ms Stagger, Run Once)
    var textSel = 'main h1, main h2, section h1, section h2, section > p, .dk-wf-head > *, .section-header > *';
    var cardSel = '.feature-card, .dk-pcard, .faq-item, .bench-card, .dk-iso-card, .dk-why-card, .contact-item, .dk-step-card, .dk-sol-detail-card, tbody tr';
    var stageSel = '.dk-obsidian-stage, .dk-wf-stage, .dk-sol-stage-card, .bottom-cta-banner, .dk-pcard-popular, .login-preview-card';

    var targets = [];
    document.querySelectorAll(textSel).forEach(function (el) {
      if (el.classList.contains('dk-hero-stagger')) return;
      if (!el.classList.contains('dk-reveal-text')) el.classList.add('dk-reveal-text');
      targets.push(el);
    });
    document.querySelectorAll(stageSel).forEach(function (el) {
      if (el.classList.contains('dk-hero-stagger')) return;
      if (!el.classList.contains('dk-reveal-stage')) el.classList.add('dk-reveal-stage');
      targets.push(el);
    });
    document.querySelectorAll(cardSel).forEach(function (el) {
      if (!el.classList.contains('dk-reveal-card')) el.classList.add('dk-reveal-card');
      var parent = el.parentElement;
      if (parent) {
        var siblings = Array.prototype.filter.call(parent.children, function (c) {
          return c.matches && c.matches(cardSel);
        });
        var idx = siblings.indexOf(el);
        if (idx > 0) el.style.transitionDelay = ((idx % 4) * 70) + 'ms';
      }
      targets.push(el);
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.classList.add('is-revealed');
      } else {
        io.observe(el);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDkScrollReveal);
  } else {
    initDkScrollReveal();
  }
})();
