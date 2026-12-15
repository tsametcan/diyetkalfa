/* ========================================================================== */
/* KALFA — DIYETKALFA 25+ SENARYOLU ILERI ZEKA DIJITAL REHBER (v2.0)          */
/* ========================================================================== */
(function () {
  if (window.__DK_KALFA_LOADED__) return;
  window.__DK_KALFA_LOADED__ = true;

  var SESSION_KEY = 'dk_kalfa_chat_history_v2';

  function normalizeTr(str) {
    return String(str || '')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'i')
      .replace(/ı/g, 'i')
      .toLowerCase()
      .replace(/ş/g, 's')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function getPageContext() {
    var p = (window.location.pathname || '').toLowerCase();
    if (p.indexOf('fiyatlar') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. Paketler, aylık, 6 aylık ve yıllık dönem fiyatları hakkında merak ettiğiniz her şeyi sorabilirsiniz.',
        chips: ['Paketleri karşılaştır', 'Yıllık dönem fiyatları', 'Kalfa Ücretsiz sınırı ne?', 'İade şartları neler?']
      };
    }
    if (p.indexOf('kayit') >= 0 || p.indexOf('odeme') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. Çalışma alanınızı kurarken plan seçimi, 3D Secure ödeme veya e-Fatura hakkında anında yardımcı olabilirim.',
        chips: ['Kalfa Ücretsiz sınırı ne?', '3D Secure ve e-Fatura', 'Sitede renkler nasıl değişir?', 'İade koşulları neler?']
      };
    }
    if (p.indexOf('panel') >= 0 || p.indexOf('demo') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. 7 günlük planlayıcı, tema rengi, A4 PDF, HOMA-IR veya JSON yedekleme hakkında hemen sorabilirsiniz.',
        chips: ['Sitede renkler nasıl değişir?', 'A4 PDF ve su takibi', 'Bilgisayar formatlanırsa?', 'HOMA-IR nasıl çalışır?']
      };
    }
    if (p.indexOf('giris') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. Oturum açma, şifre yenileme veya cihaz uyumluluğu konusunda size hemen yol gösterebilirim.',
        chips: ['Giriş yapamıyorum', 'Telefondan kullanılır mı?', 'Ücretsiz plan nasıl açılır?', 'Verilerim güvende mi?']
      };
    }
    if (p.indexOf('iletisim') >= 0) {
      return {
        greeting: 'Merhaba, ben <strong>Kalfa</strong>. Çoğu soruyu saniyeler içinde yanıtlayabilirim; dilerseniz ekibimize doğrudan destek kaydı da açabilirim.',
        chips: ['Paketleri karşılaştır', 'Verilerim güvende mi?', 'Sitede renkler nasıl değişir?', 'Yetkiliyle görüşmek istiyorum']
      };
    }
    return {
      greeting: 'Merhaba, ben <strong>Kalfa</strong> — DiyetKalfa\'nın 7/24 dijital rehberiyim. Modüller, fiyatlar, tema özelleştirme veya teknik detaylar hakkında dilediğinizi sorabilirsiniz.',
      chips: ['Paketleri karşılaştır', 'Sitede renkler nasıl değişir?', 'Telefondan kullanılır mı?', 'Verilerim güvende mi?']
    };
  }

  /* 25+ Senaryolu Kök & Eş Anlamlı Ağırlıklı Bilgi Tabanı */
  var INTENTS = [
    {
      id: 'human_support',
      phrases: ['yetkiliyle gorus', 'insanla konus', 'destek kaydi', 'destek talebi', 'mail at', 'eposta gonder', 'canli temsilci', 'musteri hizmetleri', 'biriyle gorus', 'ekibe ilet', 'sikayet et'],
      stems: ['yetkili', 'temsilci', 'sikayet', 'ulasam', 'ararmisiniz', 'telefon numarasi'],
      reply: 'Memnuniyetle. Konuyu uzman ekibimize doğrudan iletmeniz için aşağıya <strong>Kurumsal Destek Talebi</strong> kartını açtım; mesajınız <strong>destek@diyetkalfa.com</strong> adresine kayıt numarasıyla aktarılır.',
      ctas: [{ label: 'İletişim Sayfası →', href: 'iletisim.html' }],
      showTicketForm: true
    },
    {
      id: 'theme_color_brand',
      phrases: ['renkler nasil degis', 'rengi nasil degis', 'tema rengi', 'kendi rengim', 'karanlik mod', 'gece modu', 'logo ekle', 'antet degis', 'marka ayarlari'],
      stems: ['renk', 'tema', 'tasarim', 'gorunum', 'logo', 'antet', 'marka', 'yesil', 'mavi', 'mor', 'murdum', 'lacivert'],
      reply: 'Çalışma panelindeki <strong>Merkez &amp; Marka Ayarları</strong> bölümünden merkezinizin <strong>kurumsal tema rengini</strong> (Zümrüt, Mürdüm, Adaçayı, Lacivert vb.) ve <strong>merkez logonuzu</strong> tek tıkla seçebilirsiniz. Seçtiğiniz renk ve logo tüm <strong>7 Günlük A4 PDF</strong> programlarına otomatik uygulanır; tanıtım sayfaları ise sabit kurumsal zümrüt-inci arayüzünde çalışır.',
      ctas: [{ label: 'Canlı Demoda Rengi Dene →', href: 'demo.html' }]
    },
    {
      id: 'personal_diet_boundary',
      phrases: ['bana diyet yaz', 'diyet yaz', 'bana liste ver', 'kilo vermek istiyorum', 'zayiflamak istiyorum', 'ne yemeliyim', 'kac kilo vermeliyim', 'kalori hesapla bana', 'diyet listesi ver'],
      stems: ['zayifla', 'kilover', 'gobek', 'yag yak', 'diyet yaz'],
      reply: 'DiyetKalfa bireylere otomatik diyet yazan bir uygulama değil, <strong>beslenme uzmanları ve diyetisyenler için geliştirilmiş profesyonel bir planlama ve merkez yönetim yazılımıdır</strong>. Sağlıklı ve size özel bir beslenme programı için mutlaka yetkili bir uzman diyetisyene danışmanızı öneririz.',
      ctas: [{ label: 'Platformu İncele →', href: 'ozellikler.html' }, { label: 'Canlı Demo →', href: 'demo.html', secondary: true }]
    },
    {
      id: 'identity_jokes',
      phrases: ['sen kimsin', 'sen nesin', 'yapay zeka misin', 'seni kim yapti', 'adin ne', 'kahve fali', 'saka yap', 'espri yap', 'fal bak', 'hava durumu', 'mac sonucu'],
      stems: ['kimsin', 'nesin', 'robot', 'bot', 'yapay zeka', 'fali', 'saka', 'espri', 'sohbet'],
      reply: 'Ben <strong>Kalfa</strong> — DiyetKalfa\'nın 7/24 aktif dijital rehberiyim. Kahve falı bakamıyorum ama <strong>13.440+ Türkomp besin verisi</strong>, DSÖ 2024 hesaplamaları, paket seçimi ve panel modülleri konusunda saniyeler içinde nokta atışı yardımcı olabilirim!',
      ctas: [{ label: 'Canlı Demoyu Gör →', href: 'demo.html' }]
    },
    {
      id: 'greeting',
      phrases: ['merhaba', 'selam', 'gunaydin', 'iyi aksamlar', 'iyi gunler', 'nasilsin', 'naber', 'hey', 'selamlar', 'iyi calismalar'],
      stems: ['merhaba', 'selam', 'gunaydin', 'nasilsin', 'naber', 'slm'],
      exactWords: ['sa', 'hey', 'hi', 'hello'],
      reply: 'Merhaba, hoş geldiniz! Ben <strong>Kalfa</strong>. Size paket fiyatları, modüller, 7 günlük A4 PDF çıktısı veya ücretsiz başlangıç hakkında nasıl yardımcı olabilirim?',
      ctas: [{ label: 'Paketleri Gör →', href: 'fiyatlar.html' }, { label: 'Canlı Demo →', href: 'demo.html', secondary: true }]
    },
    {
      id: 'thanks_bye',
      phrases: ['tesekkur ederim', 'cok tesekkurler', 'sag ol', 'eline saglik', 'gorusuruz', 'hoscakal', 'kolay gelsin'],
      stems: ['tesekkur', 'sagol', 'eyvallah', 'harika', 'super', 'tamam', 'anladim', 'mukemmel'],
      reply: 'Rica ederim, her zaman buradayım! Başka bir sorunuz olursa dilediğiniz an yazabilirsiniz; dilerseniz <strong>3 danışana kadar ömür boyu ücretsiz</strong> çalışma alanınızı hemen açabilirsiniz.',
      ctas: [{ label: 'Ücretsiz Başla →', href: 'kayit.html?trial=1' }]
    },
    {
      id: 'expensive_student_discount',
      phrases: ['pahali degil mi', 'cok pahali', 'indirim var mi', 'ogrenci indirimi', 'yeni mezunum', 'kupon kodu', 'kampanya var mi', 'cok para'],
      stems: ['pahali', 'indirim', 'kupon', 'kampanya', 'ucuz', 'ogrenci', 'stajyer', 'mezun', 'butce'],
      reply: 'DiyetKalfa\'da <strong>3 danışana kadar ömür boyu ücretsiz</strong> başlangıç planıyla hiçbir ücret ödemeden başlayabilirsiniz. Ücretli planlarda yıllık tek ödeme seçeneğinde Başlangıç planı aylık <strong>₺950 birim tutar</strong> ile sunulur; tek bir danışan seans ücreti bile aylık yazılım maliyetini fazlasıyla karşılar.',
      ctas: [{ label: 'Ücretsiz Başla →', href: 'kayit.html?trial=1' }, { label: 'Fiyatları İncele →', href: 'fiyatlar.html', secondary: true }]
    },
    {
      id: 'backup_offline_format',
      phrases: ['bilgisayarim bozulursa', 'format atarsam', 'bilgisayar degisirse', 'verilerim silinir mi', 'danisanlarim silinir mi', 'yedek nasil alinir', 'cevrimdisi calisir mi', 'internet giderse'],
      stems: ['format', 'bozul', 'yedek', 'silinir', 'cevrimdisi', 'offline', 'elektrik', 'aktar', 'json'],
      reply: 'Danışan verileriniz KVKK güvenliği gereği harici açık sunuculara gönderilmeden cihazınızın yerel kasasında tutulur. Paneldeki <strong>Tek Tıkla Yedek Al (JSON / Excel)</strong> özelliğiyle tüm verilerinizi saniyeler içinde indirebilir, format veya cihaz değişiminde tek tıkla geri yükleyebilirsiniz.',
      ctas: [{ label: 'Özellikleri İncele →', href: 'ozellikler.html' }]
    },
    {
      id: 'trust_kvkk_security',
      phrases: ['guvenilir mi', 'verilerim calinir mi', 'kvkk uyumlu mu', 'guvenli mi', 'kapanir mi', 'gercek mi', 'dolandirici'],
      stems: ['guvenilir', 'dolandir', 'sahte', 'calinir', 'kvkk', 'guvenlik', 'gizlilik', 'ssl', 'sifreleme'],
      reply: 'DiyetKalfa, <strong>6698 Sayılı KVKK</strong> ilkelerine uygun yerel-öncelikli veri kasası ve <strong>256-Bit SSL</strong> ile çalışır; danışan sağlık verileriniz üçüncü taraf reklam veya bulut ağlarına aktarılmaz. Tüm ödemeler <strong>3D Secure</strong> korumasıyla alınır ve resmi e-Fatura düzenlenir.',
      ctas: [{ label: 'KVKK Metnini Oku →', action: 'legal:kvkk' }]
    },
    {
      id: 'devices_mobile_install',
      phrases: ['telefondan kullanilir mi', 'uygulama indir', 'kurulum gerekli mi', 'tabletten acilir mi', 'mac uyumlu mu', 'app store', 'play store'],
      stems: ['telefon', 'tablet', 'ipad', 'mobil', 'windows', 'uygulama', 'indir', 'kurulum', 'tarayici'],
      exactWords: ['mac', 'ios', 'android'],
      reply: 'Hiçbir program indirmenize veya kurulum yapmanıza gerek yoktur. DiyetKalfa tamamen tarayıcı üzerinden <strong>bilgisayar (Windows/Mac), tablet (iPad) ve cep telefonlarında</strong> tam uyumlu ve hızlı çalışır.',
      ctas: [{ label: 'Tarayıcıda Dene →', href: 'demo.html' }]
    },
    {
      id: 'login_password_account',
      phrases: ['giris yapamiyorum', 'sifremi unuttum', 'hesabima giremiyorum', 'oturum acamiyorum', 'sifre yanlis', 'eposta yanlis'],
      stems: ['sifre', 'giris', 'hesabim', 'oturum', 'unuttum', 'cikis'],
      reply: 'Çalışma alanınıza kayıt olurken belirlediğiniz <strong>e-posta adresi ve şifrenizle</strong> giriş yapabilirsiniz. Şifrenizi hatırlamıyorsanız giriş ekranındaki <strong>Şifremi Unuttum</strong> adımını kullanabilir veya yeni hesabınızı saniyeler içinde oluşturabilirsiniz.',
      ctas: [{ label: 'Giriş Ekranı →', href: 'giris.html' }, { label: 'Kayıt Ol →', href: 'kayit.html?trial=1', secondary: true }]
    },
    {
      id: 'non_dietitian_scope',
      phrases: ['diyetisyen degilim', 'kimler kullanabilir', 'antrenor kullanabilir mi', 'doktor kullanabilir mi', 'yasam kocu', 'kullanabilir miyim'],
      stems: ['antrenor', 'doktor', 'hekim', 'kocu', 'mesleki', 'yetki'],
      exactWords: ['pt'],
      reply: 'DiyetKalfa, <strong>yetkili diyetisyenler ve beslenme danışmanlık merkezlerinin</strong> planlama ve takip süreçlerini hızlandırmak üzere geliştirilmiş bir karar destek yazılımıdır. Tıbbi tanı veya tedavi amacı taşımaz; mesleki uygulama sorumluluğu yetkili sağlık profesyoneline aittir.',
      ctas: [{ label: 'Kullanım Koşulları →', action: 'legal:terms' }]
    },
    {
      id: 'billing_refund_invoice',
      phrases: ['iade sartlari', 'iptal edebilir miyim', 'fatura kesiliyor mu', 'kdv dahil mi', 'taksit var mi', '3d secure', 'odeme yontemleri', '14 gun iade'],
      stems: ['fatura', 'kdv', 'vergi', 'sirket', 'kart', 'taksit', 'odeme', 'iptal', 'iade', 'cayma'],
      reply: 'Tüm fiyatlara <strong>%20 KDV dahildir</strong>; ödemeler <strong>3D Secure</strong> korumalı kredi/banka kartıyla alınır ve adınıza resmi <strong>e-Fatura / e-Arşiv</strong> kesilir. İptal &amp; İade Politikası kapsamında, ücretli pakette 3\'ten fazla danışan kaydı veya 3\'ten fazla A4 PDF üretilmediği sürece ilk <strong>14 gün</strong> içinde ücret iadesi talep edebilirsiniz.',
      ctas: [{ label: 'İptal & İade Politikası →', action: 'legal:refund' }, { label: 'Paketleri Gör →', href: 'fiyatlar.html', secondary: true }]
    },
    {
      id: 'pricing_packages',
      phrases: ['paketleri karsilastir', 'yillik ne kadar', 'fiyatlar ne kadar', 'ucretler neler', 'kalfa ucretsiz', 'kalfa baslangic', 'kalfa profesyonel', 'kalfa kurumsal', 'paket farklari'],
      stems: ['fiyat', 'ucret', 'paket', 'abonelik', 'aylik', 'yillik', 'ucretsiz', 'baslangic', 'profesyonel', 'kurumsal', 'kac lira', 'tasarruf'],
      reply: '<strong>Kalfa Ücretsiz:</strong> ₺0 (3 danışan, 3 temel modül, ömür boyu).<br>' +
        '<strong>Kalfa Başlangıç (6 Modül, Sınırsız Danışan):</strong> Aylık <strong>₺1.250</strong> | 6 Aylık <strong>₺6.300</strong> | Yıllık <strong>₺11.400</strong>.<br>' +
        '<strong>Kalfa Profesyonel (9 Modül, Sınırsız Danışan):</strong> Aylık <strong>₺2.200</strong> | 6 Aylık <strong>₺11.100</strong> | Yıllık <strong>₺19.800</strong>.<br>' +
        '<strong>Kalfa Kurumsal (12 Tam Modül, Önerilen):</strong> Aylık <strong>₺3.300</strong> | 6 Aylık <strong>₺16.800</strong> | Yıllık <strong>₺30.000</strong> (KDV dahil).',
      ctas: [{ label: 'Fiyatları Karşılaştır →', href: 'fiyatlar.html' }, { label: 'Hemen Başla →', href: 'kayit.html?paket=kurumsal', secondary: true }]
    },
    {
      id: 'meal_planner',
      phrases: ['7 gunluk plan', 'beslenme planlayici', 'turk mutfagi', 'ogun plani', 'menu olustur'],
      stems: ['planlayici', 'menu', 'ogun', 'dso', 'tuber', 'makro', 'kalori'],
      reply: '<strong>7 Günlük Beslenme Planlayıcı</strong>; DSÖ 2024 ve TÜBER bilimsel kılavuzları baz alınarak, her danışanın kolayca bulabileceği yerel Türk mutfağı havuzuyla saniyeler içinde makro-mikro dengeli haftalık liste üretir. İstediğiniz öğünü tek tıkla değiştirebilirsiniz.',
      ctas: [{ label: 'Planlayıcıyı İncele →', href: 'cozumler.html?modul=beslenme-planlayici' }, { label: 'Canlı Demo →', href: 'demo.html', secondary: true }]
    },
    {
      id: 'turkomp_exchange',
      phrases: ['besin degisim', 'turkomp', 'porsiyon olcusu', 'el olcusu', 'glisemik indeks'],
      stems: ['turkomp', 'besin', 'degisim', 'cetvel', 'glisemik', 'porsiyon'],
      reply: '<strong>Besin Değişim &amp; Türkomp Kütüphanesi</strong>, Türkomp Ulusal Gıda Kompozisyon Veri Tabanı kaynaklı <strong>13.440+ besin</strong> için makro, lif, sodyum ve glisemik indeks değerlerini anlık aramanızı ve pratik el ölçüleriyle değişim kurmanızı sağlar.',
      ctas: [{ label: 'Türkomp Modülü →', href: 'cozumler.html?modul=besin-degisim' }]
    },
    {
      id: 'homair_biochemistry',
      phrases: ['homa ir', 'homair', 'kan tahlili', 'biyokimya', 'insulin direnci'],
      stems: ['homair', 'homa', 'biyokimya', 'tahlil', 'insulin', 'glukoz', 'hba1c', 'tsh'],
      reply: '<strong>Biyokimya &amp; HOMA-IR Modülü</strong> (Profesyonel ve Kurumsal planlarda); açlık glukozu ve insülin değerlerinden otomatik HOMA-IR hesaplar, kan parametrelerini referans aralıklarına göre düzenli biçimde takip etmenizi sağlar.',
      ctas: [{ label: 'Biyokimya Modülü →', href: 'cozumler.html?modul=biyokimya-homair' }]
    },
    {
      id: 'bia_body_analysis',
      phrases: ['vucut analizi', 'bia grafigi', 'yag orani', 'kas kutlesi', 'inbody'],
      stems: ['bia', 'inbody', 'tanita', 'vucut', 'yag', 'kas', 'olcum', 'grafik'],
      reply: '<strong>Vücut Analizi &amp; BIA Grafikleri</strong> (Profesyonel ve Kurumsal planlarda); yağ oranı, kas kütlesi ve bel-kalça değişimlerini seans bazlı karşılaştırmalı grafiklere dönüştürür.',
      ctas: [{ label: 'BIA Modülü →', href: 'cozumler.html?modul=vucut-analizi-bia' }]
    },
    {
      id: 'pdf_water_carafe',
      phrases: ['a4 pdf', 'su takibi', 'cam matara', 'hidrasyon', 'pdf cikti'],
      stems: ['pdf', 'cikti', 'yazdir', 'matara', 'hidrasyon', 'bardak'],
      reply: '<strong>Kurumsal Antetli 7 Günlük A4 PDF</strong> çıktısı; kendi merkez logonuz ve tema renginizle tek tıkla üretilir. Makro özetinin hemen altında otomatik hesaplanan <strong>Günlük Su Hedefi &amp; 7 Günlük Su Takip Çizelgesi</strong> yer alır.',
      ctas: [{ label: 'A4 PDF Önizle →', href: 'cozumler.html?modul=antetli-a4-pdf' }]
    },
    {
      id: 'grocery_list',
      phrases: ['pazar listesi', 'alisveris listesi', 'market listesi'],
      stems: ['pazar', 'alisveris', 'market', 'reyon'],
      reply: '<strong>Akıllı Pazar Listesi</strong>, 7 günlük beslenme planındaki tüm malzemeleri otomatik olarak <strong>Manav, Protein, Süt &amp; Probiyotik, Bakliyat</strong> reyonlarına göre gruplayıp tek tıkla paylaşılabilir hale getirir.',
      ctas: [{ label: 'Pazar Listesi Modülü →', href: 'cozumler.html?modul=pazar-listesi' }]
    },
    {
      id: 'clients_anamnesis',
      phrases: ['danisan kasasi', 'anamnez formu', 'danisan kaydi', 'excel aktar'],
      stems: ['danisan', 'anamnez', 'kasa', 'excel', 'csv'],
      reply: '<strong>Danışan Kasası &amp; Dijital Anamnez</strong> ile tüm danışan kartlarınızı, sağlık öykülerini ve seans notlarını tek merkezde yönetebilir; Profesyonel ve Kurumsal planlarda <strong>Excel/CSV</strong> olarak dışa aktarabilirsiniz.',
      ctas: [{ label: 'Danışan Kasası →', href: 'cozumler.html?modul=danisan-kasasi' }]
    },
    {
      id: 'appointments_reminders',
      phrases: ['randevu takvimi', 'sms hatirlatici', 'whatsapp hatirlatici'],
      stems: ['randevu', 'takvim', 'hatirlatici', 'sms', 'whatsapp'],
      reply: '<strong>Akıllı Randevu Takvimi</strong> (Profesyonel ve Kurumsal planlarda); seans planlamanızı düzenler ve danışanlarınıza tek tıkla <strong>SMS veya WhatsApp</strong> hatırlatma mesajı hazırlamanızı sağlar.',
      ctas: [{ label: 'Randevu Modülü →', href: 'cozumler.html?modul=randevu-takvimi' }]
    },
    {
      id: 'cashbox_sessions',
      phrases: ['seans takibi', 'tahsilat yonetimi', 'kasa takibi', 'gelir gider'],
      stems: ['tahsilat', 'seans', 'gelir', 'cari', 'muhasebe'],
      reply: '<strong>Seans &amp; Tahsilat Yönetimi</strong> (Kalfa Kurumsal planında); danışan paket seans sayılarını, kalan hakları ve aylık tahsilat özetini tek ekrandan izlemenizi sağlar.',
      ctas: [{ label: 'Tahsilat Modülü →', href: 'cozumler.html?modul=seans-tahsilat' }]
    },
    {
      id: 'reels_biolink',
      phrases: ['reels studyosu', 'bio link', 'instagram icerik', 'dijital vitrin'],
      stems: ['reels', 'instagram', 'icerik', 'sosyal', 'biolink', 'vitrin'],
      reply: '<strong>Kalfa Kurumsal</strong> planında yer alan <strong>Reels &amp; İçerik Stüdyosu</strong> ile danışan bilgilendirme senaryoları üretebilir, <strong>Bio Link Vitrini</strong> ile merkezinize özel çevrimiçi iletişim sayfası oluşturabilirsiniz.',
      ctas: [{ label: 'Bio Link & Reels →', href: 'cozumler.html?modul=bio-link' }]
    },
    {
      id: 'live_demo',
      phrases: ['canli demo', 'nasil deneyebilirim', 'test etmek istiyorum', 'nasil calisir'],
      stems: ['demo', 'dene', 'test', 'incele'],
      reply: 'Kredi kartı veya kayıt gerektirmeden <strong>Canlı Demo</strong> üzerinden 7 günlük planlayıcıyı, tema rengi değişimini ve A4 PDF çıktısını hemen test edebilirsiniz.',
      ctas: [{ label: 'Canlı Demoyu Aç →', href: 'demo.html' }]
    }
  ];

  function scoreIntent(intent, norm, tokens) {
    var score = 0;
    if (intent.phrases) {
      for (var i = 0; i < intent.phrases.length; i++) {
        if (norm.indexOf(intent.phrases[i]) >= 0) score += 8;
      }
    }
    if (intent.exactWords) {
      for (var e = 0; e < intent.exactWords.length; e++) {
        if (tokens.indexOf(intent.exactWords[e]) >= 0) score += 6;
      }
    }
    if (intent.stems) {
      for (var j = 0; j < intent.stems.length; j++) {
        var st = intent.stems[j];
        if (st.indexOf(' ') >= 0) {
          if (norm.indexOf(st) >= 0) score += 5;
        } else {
          for (var t = 0; t < tokens.length; t++) {
            if (tokens[t] === st) { score += 5; break; }
            if (st.length >= 3 && tokens[t].indexOf(st) === 0) { score += 4; break; }
            if (st.length >= 4 && tokens[t].indexOf(st) >= 0) { score += 3; break; }
          }
        }
      }
    }
    return score;
  }

  function resolveAnswer(rawText) {
    var norm = normalizeTr(rawText);
    var tokens = norm ? norm.split(' ') : [];
    var best = null;
    var bestScore = 0;

    for (var i = 0; i < INTENTS.length; i++) {
      var sc = scoreIntent(INTENTS[i], norm, tokens);
      if (sc > bestScore) {
        bestScore = sc;
        best = INTENTS[i];
      }
    }

    if (best && bestScore >= 3) {
      return {
        html: best.reply,
        ctas: (best.ctas || []).slice(0, 2),
        showTicketForm: Boolean(best.showTicketForm),
        fallbackChips: null
      };
    }

    return {
      html: 'Bu konuda size en doğru bilgiyi verebilmem için aşağıdaki en yakın başlıklardan birini seçebilir veya sorunuzu biraz daha detaylandırabilirsiniz.<div style="margin-top:8px;"><button type="button" class="dk-kalfa-inline-link" data-kalfa-open-ticket="1">Konuyu ekibimize iletmek isterseniz buraya tıklayın</button></div>',
      ctas: [],
      showTicketForm: false,
      fallbackChips: ['Paketleri karşılaştır', 'Sitede renkler nasıl değişir?', 'Verilerim güvende mi?']
    };
  }

  function loadHistory() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistory(arr) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify((arr || []).slice(-30)));
    } catch (e) {}
  }

  function injectStyles() {
    if (document.getElementById('dk-kalfa-styles')) return;
    var st = document.createElement('style');
    st.id = 'dk-kalfa-styles';
    st.textContent =
      '#diyetkalfa-ai-widget, button[onclick*="toggleAiChat"], .dk-floating-assistant, #dk-ai-fab, #ai-chat-fab, .ai-floating-btn { display: none !important; visibility: hidden !important; pointer-events: none !important; }\n' +
      '#dk-kalfa-fab { position: fixed; right: 22px; bottom: 22px; z-index: 99980; display: inline-flex; align-items: center; gap: 9px; padding: 11px 18px 11px 14px; border-radius: 999px; border: 1px solid rgba(110, 231, 183, 0.35); background: linear-gradient(135deg, #064e3b 0%, #031c15 100%); color: #ffffff; font-family: "Plus Jakarta Sans", Inter, sans-serif; font-size: 13.5px; font-weight: 800; letter-spacing: -0.01em; cursor: pointer; box-shadow: 0 18px 38px -10px rgba(2, 20, 15, 0.55), 0 0 0 1px rgba(255,255,255,0.08) inset; transition: transform 0.22s cubic-bezier(0.22,1,0.36,1), box-shadow 0.22s ease; }\n' +
      '#dk-kalfa-fab:hover { transform: translateY(-2px); box-shadow: 0 22px 44px -10px rgba(5, 150, 105, 0.55); }\n' +
      '.dk-kalfa-dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; box-shadow: 0 0 0 3px rgba(52,211,153,0.25); }\n' +
      '#dk-kalfa-panel { position: fixed; right: 22px; bottom: 78px; z-index: 99985; width: 388px; max-width: calc(100vw - 24px); height: 540px; max-height: calc(100vh - 104px); background: #ffffff; border: 1px solid rgba(15,23,42,0.1); border-radius: 22px; box-shadow: 0 28px 64px -16px rgba(2, 20, 15, 0.34); display: none; flex-direction: column; overflow: hidden; font-family: "Inter", system-ui, sans-serif; }\n' +
      '#dk-kalfa-panel.is-open { display: flex; animation: dkKalfaPop 0.24s cubic-bezier(0.22,1,0.36,1); }\n' +
      '@keyframes dkKalfaPop { from { opacity: 0; transform: translateY(12px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }\n' +
      '.dk-kalfa-head { background: linear-gradient(135deg, #064e3b 0%, #031c15 100%); color: #ffffff; padding: 15px 18px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }\n' +
      '.dk-kalfa-head-title { font-family: "Plus Jakarta Sans", sans-serif; font-size: 15px; font-weight: 800; display: flex; align-items: center; gap: 8px; }\n' +
      '.dk-kalfa-head-sub { font-size: 11px; color: #a7f3d0; font-weight: 500; margin-top: 2px; }\n' +
      '.dk-kalfa-close { width: 32px; height: 32px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.08); color: #ffffff; cursor: pointer; font-size: 15px; display: inline-flex; align-items: center; justify-content: center; }\n' +
      '.dk-kalfa-close:hover { background: rgba(255,255,255,0.18); }\n' +
      '.dk-kalfa-body { flex: 1; overflow-y: auto; padding: 14px 14px 10px; background: #f8fafc; display: flex; flex-direction: column; gap: 10px; }\n' +
      '.dk-kalfa-msg { max-width: 88%; padding: 10px 13px; border-radius: 14px; font-size: 13px; line-height: 1.55; word-break: break-word; }\n' +
      '.dk-kalfa-msg.bot { align-self: flex-start; background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; border-bottom-left-radius: 4px; box-shadow: 0 2px 8px rgba(15,23,42,0.04); }\n' +
      '.dk-kalfa-msg.user { align-self: flex-end; background: #042f24; color: #ffffff; border-bottom-right-radius: 4px; }\n' +
      '.dk-kalfa-ctas { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px; }\n' +
      '.dk-kalfa-cta { display: inline-flex; align-items: center; padding: 6px 11px; border-radius: 9px; font-family: "Plus Jakarta Sans", sans-serif; font-size: 11.5px; font-weight: 700; text-decoration: none; cursor: pointer; border: none; background: #059669; color: #ffffff; transition: filter 0.16s ease; }\n' +
      '.dk-kalfa-cta:hover { filter: brightness(1.08); }\n' +
      '.dk-kalfa-cta.sec { background: #ecfdf5; color: #065f46; border: 1px solid rgba(5,150,105,0.25); }\n' +
      '.dk-kalfa-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }\n' +
      '.dk-kalfa-chip { background: #ffffff; border: 1px solid #cbd5e1; color: #0f172a; font-size: 11.5px; font-weight: 600; padding: 6px 10px; border-radius: 999px; cursor: pointer; transition: all 0.16s ease; font-family: inherit; }\n' +
      '.dk-kalfa-chip:hover { border-color: #059669; color: #065f46; background: #ecfdf5; }\n' +
      '.dk-kalfa-inline-link { background: none; border: none; padding: 0; color: #047857; font-size: 12px; font-weight: 700; text-decoration: underline; cursor: pointer; font-family: inherit; text-align: left; }\n' +
      '.dk-kalfa-ticket { margin-top: 8px; padding: 12px; border-radius: 12px; background: #f8fafc; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 7px; }\n' +
      '.dk-kalfa-ticket-title { font-family: "Plus Jakarta Sans", sans-serif; font-size: 12px; font-weight: 800; color: #065f46; }\n' +
      '.dk-kalfa-ticket input, .dk-kalfa-ticket textarea { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 12px; font-family: inherit; background: #ffffff; color: #0f172a; }\n' +
      '.dk-kalfa-ticket button { background: #042f24; color: #ffffff; border: none; border-radius: 8px; padding: 8px 12px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: "Plus Jakarta Sans", sans-serif; }\n' +
      '.dk-kalfa-foot { padding: 10px 12px; border-top: 1px solid #e2e8f0; background: #ffffff; display: flex; gap: 8px; align-items: center; flex-shrink: 0; }\n' +
      '.dk-kalfa-input { flex: 1; border: 1px solid #cbd5e1; border-radius: 11px; padding: 9px 12px; font-size: 13px; font-family: inherit; color: #0f172a; outline: none; }\n' +
      '.dk-kalfa-input:focus { border-color: #059669; box-shadow: 0 0 0 3px rgba(5,150,105,0.12); }\n' +
      '.dk-kalfa-send { width: 38px; height: 38px; border-radius: 11px; border: none; background: #059669; color: #ffffff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }\n' +
      '.dk-kalfa-send:hover { background: #047857; }\n' +
      '@media print { #dk-kalfa-fab, #dk-kalfa-panel { display: none !important; } }\n' +
      '@media (max-width: 520px) { #dk-kalfa-fab { right: 14px; bottom: 14px; } #dk-kalfa-panel { right: 12px; bottom: 70px; width: calc(100vw - 24px); height: 72vh; } }';
    document.head.appendChild(st);
  }

  function buildTicketHtml() {
    var uid = 'dk-tkt-' + Date.now().toString(36) + Math.floor(Math.random() * 999);
    return (
      '<div class="dk-kalfa-ticket" data-ticket-box="' + uid + '">' +
        '<div class="dk-kalfa-ticket-title">Kurumsal Destek Talebi Oluştur (destek@diyetkalfa.com)</div>' +
        '<input type="text" class="dk-tkt-name" placeholder="Adınız Soyadınız">' +
        '<input type="email" class="dk-tkt-email" placeholder="E-posta Adresiniz *">' +
        '<textarea rows="2" class="dk-tkt-msg" placeholder="Talebinizi kısaca yazın *"></textarea>' +
        '<button type="button" data-kalfa-submit-ticket="' + uid + '">Talebi Oluştur &amp; İlet</button>' +
        '<div class="dk-tkt-fb" style="display:none;font-size:11.5px;font-weight:700;color:#065f46;"></div>' +
      '</div>'
    );
  }

  function buildBotBubble(item) {
    var wrap = document.createElement('div');
    wrap.className = 'dk-kalfa-msg bot';
    var html = '<div>' + item.html + '</div>';

    if (item.ctas && item.ctas.length) {
      html += '<div class="dk-kalfa-ctas">';
      item.ctas.forEach(function (c) {
        var cls = 'dk-kalfa-cta' + (c.secondary ? ' sec' : '');
        if (c.action && c.action.indexOf('legal:') === 0) {
          var key = c.action.split(':')[1];
          html += '<button type="button" class="' + cls + '" data-kalfa-legal="' + escHtml(key) + '">' + escHtml(c.label) + '</button>';
        } else {
          html += '<a href="' + escHtml(c.href || '#') + '" class="' + cls + '">' + escHtml(c.label) + '</a>';
        }
      });
      html += '</div>';
    }

    if (item.fallbackChips && item.fallbackChips.length) {
      html += '<div class="dk-kalfa-chips" style="margin-top:8px;">';
      item.fallbackChips.forEach(function (ch) {
        html += '<button type="button" class="dk-kalfa-chip" data-kalfa-q="' + escHtml(ch) + '">' + escHtml(ch) + '</button>';
      });
      html += '</div>';
    }

    if (item.showTicketForm) {
      html += buildTicketHtml();
    }

    wrap.innerHTML = html;
    return wrap;
  }

  function mountKalfa() {
    injectStyles();
    if (document.getElementById('dk-kalfa-fab')) return;

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'dk-kalfa-fab';
    fab.setAttribute('aria-label', 'Kalfa Dijital Rehberi Aç');
    fab.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>' +
      '<span>Kalfa</span>' +
      '<span class="dk-kalfa-dot" aria-hidden="true"></span>';

    var panel = document.createElement('section');
    panel.id = 'dk-kalfa-panel';
    panel.setAttribute('aria-label', 'Kalfa Dijital Rehber');
    panel.innerHTML =
      '<div class="dk-kalfa-head">' +
        '<div>' +
          '<div class="dk-kalfa-head-title">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>' +
            '<span>Kalfa</span>' +
            '<span class="dk-kalfa-dot" aria-hidden="true"></span>' +
          '</div>' +
          '<div class="dk-kalfa-head-sub">DiyetKalfa 7/24 Akıllı Dijital Rehber</div>' +
        '</div>' +
        '<button type="button" class="dk-kalfa-close" id="dk-kalfa-close-btn" aria-label="Kapat">&times;</button>' +
      '</div>' +
      '<div class="dk-kalfa-body" id="dk-kalfa-body"></div>' +
      '<form class="dk-kalfa-foot" id="dk-kalfa-form">' +
        '<input type="text" class="dk-kalfa-input" id="dk-kalfa-input" placeholder="Kalfa\'ya bir şey sorun..." autocomplete="off">' +
        '<button type="submit" class="dk-kalfa-send" aria-label="Gönder">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>' +
        '</button>' +
      '</form>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    var bodyEl = document.getElementById('dk-kalfa-body');
    var inputEl = document.getElementById('dk-kalfa-input');
    var formEl = document.getElementById('dk-kalfa-form');
    var ctx = getPageContext();
    var history = loadHistory();

    function renderInitial() {
      bodyEl.innerHTML = '';
      var welcome = document.createElement('div');
      welcome.className = 'dk-kalfa-msg bot';
      welcome.innerHTML = ctx.greeting;
      bodyEl.appendChild(welcome);

      var chipRow = document.createElement('div');
      chipRow.className = 'dk-kalfa-chips';
      ctx.chips.forEach(function (ch) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'dk-kalfa-chip';
        b.setAttribute('data-kalfa-q', ch);
        b.textContent = ch;
        chipRow.appendChild(b);
      });
      bodyEl.appendChild(chipRow);

      history.forEach(function (m) {
        if (m.role === 'user') {
          var u = document.createElement('div');
          u.className = 'dk-kalfa-msg user';
          u.textContent = m.text;
          bodyEl.appendChild(u);
        } else {
          bodyEl.appendChild(buildBotBubble(m));
        }
      });
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }

    function askQuestion(text) {
      var q = String(text || '').trim();
      if (!q) return;

      var u = document.createElement('div');
      u.className = 'dk-kalfa-msg user';
      u.textContent = q;
      bodyEl.appendChild(u);

      var ans = resolveAnswer(q);
      var botEl = buildBotBubble(ans);
      bodyEl.appendChild(botEl);
      bodyEl.scrollTop = bodyEl.scrollHeight;

      history.push({ role: 'user', text: q });
      history.push({
        role: 'bot',
        html: ans.html,
        ctas: ans.ctas,
        showTicketForm: ans.showTicketForm,
        fallbackChips: ans.fallbackChips
      });
      saveHistory(history);
    }

    renderInitial();

    bodyEl.addEventListener('click', function (ev) {
      var chipBtn = ev.target.closest('[data-kalfa-q]');
      if (chipBtn) {
        askQuestion(chipBtn.getAttribute('data-kalfa-q'));
        return;
      }
      var legalBtn = ev.target.closest('[data-kalfa-legal]');
      if (legalBtn) {
        var k = legalBtn.getAttribute('data-kalfa-legal');
        if (typeof window.openLegalModal === 'function') window.openLegalModal(k);
        return;
      }
      var openTkt = ev.target.closest('[data-kalfa-open-ticket]');
      if (openTkt) {
        var box = document.createElement('div');
        box.className = 'dk-kalfa-msg bot';
        box.innerHTML = '<div>Talebinizi aşağıdan hemen iletebilirsiniz:</div>' + buildTicketHtml();
        bodyEl.appendChild(box);
        bodyEl.scrollTop = bodyEl.scrollHeight;
        return;
      }
      var subTkt = ev.target.closest('[data-kalfa-submit-ticket]');
      if (subTkt) {
        var tktId = subTkt.getAttribute('data-kalfa-submit-ticket');
        var container = bodyEl.querySelector('[data-ticket-box="' + tktId + '"]');
        if (!container) return;
        var nm = (container.querySelector('.dk-tkt-name') || {}).value || 'Ziyaretçi';
        var em = ((container.querySelector('.dk-tkt-email') || {}).value || '').trim();
        var ms = ((container.querySelector('.dk-tkt-msg') || {}).value || '').trim();
        var fb = container.querySelector('.dk-tkt-fb');
        if (!em || em.indexOf('@') < 0 || !ms) {
          if (fb) {
            fb.style.display = 'block';
            fb.style.color = '#b91c1c';
            fb.textContent = 'Lütfen geçerli bir e-posta adresi ve mesaj giriniz.';
          }
          return;
        }
        var refCode = 'DK-TLP-' + Date.now().toString().slice(-6);
        try {
          fetch('https://formsubmit.co/ajax/destek@diyetkalfa.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              _subject: 'Kalfa Destek Talebi (' + refCode + ')',
              TalepNo: refCode,
              AdSoyad: nm,
              Eposta: em,
              Mesaj: ms,
              Sayfa: window.location.href
            })
          }).catch(function () {});
        } catch (e) {}
        if (fb) {
          fb.style.display = 'block';
          fb.style.color = '#065f46';
          fb.innerHTML = 'Talebiniz <strong>' + refCode + '</strong> numarasıyla kaydedildi. Ekibimiz <strong>destek@diyetkalfa.com</strong> üzerinden dönüş yapacaktır.';
        }
        subTkt.disabled = true;
        subTkt.textContent = 'Talep Alındı ✓';
      }
    });

    formEl.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var val = inputEl.value;
      inputEl.value = '';
      askQuestion(val);
    });

    window.openKalfa = function () {
      panel.classList.add('is-open');
      setTimeout(function () { if (inputEl) inputEl.focus(); }, 120);
    };
    window.closeKalfa = function () {
      panel.classList.remove('is-open');
    };
    window.toggleKalfa = function () {
      if (panel.classList.contains('is-open')) window.closeKalfa();
      else window.openKalfa();
    };
    window.toggleAiChat = window.toggleKalfa;

    fab.addEventListener('click', window.toggleKalfa);
    document.getElementById('dk-kalfa-close-btn').addEventListener('click', window.closeKalfa);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountKalfa);
  } else {
    mountKalfa();
  }
})();
