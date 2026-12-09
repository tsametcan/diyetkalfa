/**
 * ============================================================================
 * DIYETKALFA LICENSE, USER DATABASE, AUTH VERIFICATION & PANEL TRANSITION (2026)
 * ============================================================================
 */
(function(window) {
  'use strict';

  var PACKAGE_CONFIGS = {
    'starter': {
      code: 'starter',
      name: 'Başlangıç Paketi',
      monthlyPrice: '₺1.570',
      yearlyTotal: '₺15.700',
      maxClients: 15,
      badgeColor: '#047857',
      allowWhiteLabel: false,
      allowMultiDietitian: false,
      smsQuota: 0,
      allowedTabs: ['diet', 'foods', 'inbody', 'excel'],
      lockedTabs: {},
      includedFeatures: [
        '15 Danışana Kadar Aktif Takip Kapasitesi',
        'DSÖ 2024 & TÜBER Diyet Planlayıcı',
        '13.440+ Besin & Değişim Cetveli Veritabanı',
        'InBody & Tanita Ölçüm Takibi',
        'Excel Danışan Çizelgesi'
      ],
      excludedFeatures: []
    },
    'core': {
      code: 'core',
      name: 'Standart Paket',
      monthlyPrice: '₺2.280',
      yearlyTotal: '₺22.800',
      maxClients: 50,
      badgeColor: '#1d4ed8',
      allowWhiteLabel: true,
      allowMultiDietitian: false,
      smsQuota: 250,
      allowedTabs: ['diet', 'lab', 'foods', 'inbody', 'excel', 'appointments', 'grocery'],
      lockedTabs: {},
      includedFeatures: [
        '50 Danışana Kadar Aktif Takip Kapasitesi',
        'Biyokimya & HOMA-IR Değerlendirme Modülü + Dijital Anamnez',
        'Akıllı Randevu Takvimi & Gerçek SMS Bildirimi',
        'Otomatik Pazar & Market Listesi',
        'White-Label Kendi Logonuzla PDF Plan'
      ],
      excludedFeatures: []
    },
    'pro': {
      code: 'pro',
      name: 'Profesyonel Paket',
      monthlyPrice: '₺2.930',
      yearlyTotal: '₺29.300',
      maxClients: 999999,
      badgeColor: '#065f46',
      allowWhiteLabel: true,
      allowMultiDietitian: false,
      smsQuota: 500,
      allowedTabs: ['diet', 'lab', 'foods', 'inbody', 'excel', 'appointments', 'crm', 'reels', 'grocery', 'biolink'],
      lockedTabs: {},
      includedFeatures: [
        'Sınırsız Danışan + Danışan Kasası, Adisyon & Tahsilat Takibi',
        'Viral Reels & Sosyal Medya İçerik Stüdyosu',
        'Bio Link & Dijital Klinik Vitrini',
        'Biyokimya & HOMA-IR Değerlendirme Modülü + 13.440+ Besin',
        'White-Label Kurumsal Marka & PDF Plan'
      ],
      excludedFeatures: []
    },
    'enterprise': {
      code: 'enterprise',
      name: 'Kurumsal Paket',
      monthlyPrice: '₺4.850',
      yearlyTotal: '₺47.400',
      maxClients: 999999,
      badgeColor: '#b45309',
      allowWhiteLabel: true,
      allowMultiDietitian: true,
      smsQuota: 1000,
      allowedTabs: ['diet', 'lab', 'foods', 'inbody', 'excel', 'appointments', 'crm', 'reels', 'grocery', 'biolink'],
      lockedTabs: {},
      includedFeatures: [
        'Sınırsız Danışan + Çoklu Diyetisyen & Şube Yönetimi',
        '1.000 Adet Başlıklı Kurumsal SMS Paketi Dahil',
        'Tüm 10 Klinik Modül Sınırsız Erişim',
        'Özel White-Label Kurumsal Kimlik & Öncelikli Destek'
      ],
      excludedFeatures: []
    }
  };

  function hashPassword(pw) {
    var s = 'DK2026_SALT::' + String(pw || '');
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return 'dkh_' + (h >>> 0).toString(16) + '_' + s.length;
  }

  function isGenericPlaceholderName(name) {
    var v = String(name || '').trim().replace(/İ/g, 'i').toLowerCase();
    if (!v) return true;
    return (
      v === 'uzman diyetisyen' ||
      v === 'uzm. diyetisyen' ||
      v === 'uzm. dyt.' ||
      v === 'klinik hesabı' ||
      v === 'klinik hesabi' ||
      v === 'diyetkalfa klinik' ||
      v === 'diyetkalfa kliniği' ||
      v === 'diyetkalfa lisanslı klinik' ||
      v === 'lisanslı klinik' ||
      v === 'lisansli klinik'
    );
  }

  function resolveTierCode(tierName) {
    if (!tierName) return 'pro';
    var t = String(tierName).replace(/İ/g, 'i').toLowerCase();
    if (t.indexOf('giriş') >= 0 || t.indexOf('giris') >= 0 || t.indexOf('starter') >= 0 || t.indexOf('başlangıç') >= 0 || t.indexOf('baslangic') >= 0) return 'starter';
    if (t.indexOf('temel') >= 0 || t.indexOf('standart') >= 0 || t.indexOf('core') >= 0) return 'core';
    if (t.indexOf('sınırsız') >= 0 || t.indexOf('sinirsiz') >= 0 || t.indexOf('enterprise') >= 0 || t.indexOf('kurumsal') >= 0) return 'enterprise';
    return 'pro';
  }

  function getPackageConfig(tierNameOrCode) {
    var code = PACKAGE_CONFIGS[tierNameOrCode] ? tierNameOrCode : resolveTierCode(tierNameOrCode);
    return PACKAGE_CONFIGS[code] || PACKAGE_CONFIGS['pro'];
  }

  function getUsersDb() {
    try {
      var raw = localStorage.getItem('diyetkalfa_users_db');
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveUserToDb(userObj) {
    try {
      var db = getUsersDb();
      var foundIdx = -1;
      for (var i = 0; i < db.length; i++) {
        if (db[i].email && userObj.email && db[i].email.toLowerCase() === userObj.email.toLowerCase()) {
          foundIdx = i;
          break;
        }
      }
      if (foundIdx >= 0) {
        if (!userObj.passwordHash && db[foundIdx].passwordHash) {
          userObj.passwordHash = db[foundIdx].passwordHash;
        }
        db[foundIdx] = userObj;
      } else {
        db.push(userObj);
      }
      localStorage.setItem('diyetkalfa_users_db', JSON.stringify(db));
    } catch (e) {}
  }

  function syncClinicProfileFromLicense(licObj) {
    if (!licObj) return;
    try {
      var existingProf = {};
      try { existingProf = JSON.parse(localStorage.getItem('diyetkalfa_clinic_profile') || '{}') || {}; } catch (e) {}
      var nextProf = {
        version: '4.0_COMMERCIAL',
        dietitianName: licObj.dietitianName || existingProf.dietitianName || '',
        clinicName: licObj.clinicName || existingProf.clinicName || 'DiyetKalfa Klinik',
        title: licObj.title || existingProf.title || 'Uzman Klinik Diyetisyen',
        phone: (licObj.phone && String(licObj.phone).indexOf('@') < 0) ? licObj.phone : (existingProf.phone || ''),
        instagram: existingProf.instagram || '@diyetkalfaklinik',
        slogan: existingProf.slogan || 'Kişiye Özel Bilimsel Beslenme & Sağlıklı Yaşam Protokolü',
        theme: existingProf.theme || 'default',
        customColor: existingProf.customColor || null
      };
      localStorage.setItem('diyetkalfa_clinic_profile', JSON.stringify(nextProf));
    } catch (e) {}
  }

  function syncCanonicalSessionStorage(licObj, forceExpired) {
    if (!licObj) return;
    try {
      var expStr = licObj.expiryDate || licObj.expiresAt || new Date(Date.now() + 7 * 86400000).toISOString();
      var expiryMs = Date.parse(expStr);
      var isExp = Boolean(
        forceExpired ||
        !expiryMs ||
        expiryMs <= Date.now() ||
        licObj.status === 'trial_expired_payment_due' ||
        licObj.status === 'kicked_unpaid'
      );
      var sessionObj = {
        userId: licObj.userId || ('USR-' + Date.now()),
        name: licObj.dietitianName || '',
        email: licObj.email || '',
        clinic: licObj.clinicName || '',
        title: licObj.title || '',
        plan: licObj.tier || 'Profesyonel Paket',
        tierCode: licObj.tierCode || 'pro',
        isTrial: Boolean(licObj.isTrial),
        isPaid: Boolean(licObj.isPaid),
        licenseKey: licObj.licenseKey || '',
        createdAt: licObj.startDate || new Date().toISOString(),
        expiresAt: expStr
      };
      localStorage.setItem('dk_user_session', JSON.stringify(sessionObj));
      localStorage.setItem('dk_license_status', isExp ? 'expired' : 'active');
      localStorage.setItem('dk_license_expires_at', expStr);
    } catch (e) {}
  }

  function getPanelAccessState() {
    try {
      var rawSession = localStorage.getItem('dk_user_session');
      var status = localStorage.getItem('dk_license_status');
      var rawExp = localStorage.getItem('dk_license_expires_at');
      var session = rawSession ? JSON.parse(rawSession) : null;
      var hasSession = Boolean(session && typeof session === 'object' && (session.userId || session.email || session.licenseKey));
      var expStr = rawExp || (session && (session.expiresAt || session.expiryDate)) || '';
      var expiresMs = expStr ? Date.parse(expStr) : 0;
      var now = Date.now();
      if (status === 'expired' || (hasSession && expiresMs > 0 && expiresMs <= now)) {
        return { allowed: false, reason: 'expired', session: session, expiresAt: expiresMs };
      }
      if (hasSession && status === 'active' && expiresMs > now) {
        return { allowed: true, reason: 'ok', session: session, expiresAt: expiresMs };
      }
    } catch (e) {}
    return { allowed: false, reason: 'auth_required', session: null, expiresAt: 0 };
  }

  function clearSession() {
    try {
      [
        'dk_user_session',
        'dk_license_status',
        'dk_license_expires_at',
        'diyetkalfa_unlocked',
        'diyetkalfa_licensed',
        'diyetkalfa_logged_in',
        'diyetkalfa_license',
        'diyetkalfa_user',
        'diyetkalfa_access_type',
        'diyetkalfa_dietitian_name',
        'diyetkalfa_clinic_name',
        'diyetkalfa_plan',
        'diyetkalfa_tier',
        'diyetkalfa_license_key',
        'diyetkalfa_user_email'
      ].forEach(function(k) { localStorage.removeItem(k); });
    } catch (e) {}
  }

  function navigateToPanelOrGate(tabKey) {
    var st = getPanelAccessState();
    var cleanTab = tabKey ? String(tabKey).trim() : '';
    if (st.allowed) {
      window.location.href = cleanTab ? ('panel.html?tab=' + encodeURIComponent(cleanTab)) : 'panel.html';
      return;
    }
    if (st.reason === 'expired') {
      window.location.href = 'fiyatlar.html?expired=1';
      return;
    }
    window.location.href = 'kayit.html?trial=1' + (cleanTab ? ('&redirect_tab=' + encodeURIComponent(cleanTab)) : '');
  }

  function getActiveSession() {
    try {
      var raw = localStorage.getItem('diyetkalfa_license');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.tier) return parsed;
      }
    } catch (e) {}
    return null;
  }

  function registerTrialUser(info) {
    info = info || {};
    var cfg = getPackageConfig(info.planName || 'Profesyonel Paket');
    var now = new Date();
    var expiry = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    var key = 'DK-TRIAL-7G-' + Math.floor(1000 + Math.random() * 9000);
    var rawName = String(info.name || '').trim();
    var hasRealName = Boolean(rawName && !isGenericPlaceholderName(rawName));
    var cleanName = hasRealName ? rawName : '';
    var displayName = cleanName || 'Uzman Diyetisyen';

    var licObj = {
      userId: 'USR-' + Date.now(),
      status: 'trial',
      accessType: 'trial',
      isTrial: true,
      isPaid: false,
      hasCustomUserName: hasRealName,
      tier: info.planName || cfg.name,
      tierCode: cfg.code,
      cycleMonths: 0,
      cycleDays: 7,
      paidAmount: '₺0 (7 Gün Ücretsiz Deneme)',
      startDate: now.toISOString(),
      expiryDate: expiry.toISOString(),
      licenseKey: key,
      dietitianName: displayName,
      title: info.title || 'Uzman Diyetisyen',
      clinicName: info.clinic || (cleanName ? (cleanName + ' Kliniği') : 'DiyetKalfa Klinik'),
      email: String(info.email || '').trim().toLowerCase(),
      phone: String(info.phone || '').trim(),
      passwordHash: info.password ? hashPassword(info.password) : '',
      justPaidWelcome: false,
      justRegisteredTrial: true
    };

    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(licObj));
      localStorage.setItem('diyetkalfa_user', JSON.stringify(licObj));
      localStorage.setItem('diyetkalfa_access_type', 'trial');
      localStorage.setItem('diyetkalfa_licensed', 'true');
      localStorage.setItem('diyetkalfa_unlocked', 'true');
      localStorage.setItem('diyetkalfa_plan', licObj.tier);
      localStorage.setItem('diyetkalfa_tier', licObj.tier);
      localStorage.setItem('diyetkalfa_license_key', key);
      localStorage.setItem('diyetkalfa_clinic_name', licObj.clinicName);
      localStorage.setItem('diyetkalfa_dietitian_name', licObj.dietitianName);
      if (licObj.email) localStorage.setItem('diyetkalfa_user_email', licObj.email);
      saveUserToDb(licObj);
      syncClinicProfileFromLicense(licObj);
      syncCanonicalSessionStorage(licObj, false);
    } catch (e) {}

    return licObj;
  }

  function activatePaidLicense(tierName, cycleMonths, dietitianName, clinicName, emailOrPhone, customKey, autoRedirectToPanel, exactTotal) {
    var cfg = getPackageConfig(tierName || 'Profesyonel Paket');
    var months = parseInt(cycleMonths, 10) || 1;
    var days = (months === 12) ? 365 : (months === 6) ? 180 : (months === 3) ? 90 : 30;
    var prefix = cfg.code === 'starter' ? 'START' : cfg.code === 'core' ? 'CORE' : cfg.code === 'enterprise' ? 'ENT' : 'PRO';
    var key = customKey || ('DK-2026-' + prefix + '-' + Math.floor(1000 + Math.random() * 9000));

    var existing = getActiveSession();
    var now = new Date();
    var expiry = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    var isEmail = emailOrPhone && String(emailOrPhone).indexOf('@') >= 0;
    var cleanBuyer = String(dietitianName || '').trim();
    if (isGenericPlaceholderName(cleanBuyer)) cleanBuyer = '';
    var existingName = (existing && existing.hasCustomUserName && !isGenericPlaceholderName(existing.dietitianName))
      ? String(existing.dietitianName).trim()
      : '';
    var resolvedBuyer = cleanBuyer || existingName;
    var cleanClinic = String(clinicName || '').trim();
    if (isGenericPlaceholderName(cleanClinic)) cleanClinic = '';

    var licObj = {
      userId: (existing && existing.userId) ? existing.userId : ('USR-' + Date.now()),
      status: 'active_paid',
      accessType: 'paid',
      isTrial: false,
      isPaid: true,
      hasCustomUserName: Boolean(resolvedBuyer),
      tier: cfg.name,
      tierCode: cfg.code,
      cycleMonths: months,
      cycleDays: days,
      startDate: now.toISOString(),
      expiryDate: expiry.toISOString(),
      licenseKey: key,
      dietitianName: resolvedBuyer || 'Uzman Diyetisyen',
      title: (existing && existing.title) || 'Uzman Klinik Diyetisyen',
      clinicName: cleanClinic || (existing && existing.clinicName) || (resolvedBuyer ? (resolvedBuyer + ' Kliniği') : 'DiyetKalfa Klinik'),
      email: isEmail ? String(emailOrPhone).trim().toLowerCase() : ((existing && existing.email) || ''),
      phone: !isEmail ? String(emailOrPhone || '').trim() : ((existing && existing.phone) || ''),
      passwordHash: (existing && existing.passwordHash) || '',
      paidAmount: exactTotal || ((months === 12) ? cfg.yearlyTotal : cfg.monthlyPrice),
      justPaidWelcome: true,
      justRegisteredTrial: false
    };

    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(licObj));
      localStorage.setItem('diyetkalfa_user', JSON.stringify(licObj));
      localStorage.setItem('diyetkalfa_access_type', 'paid');
      localStorage.setItem('diyetkalfa_licensed', 'true');
      localStorage.setItem('diyetkalfa_unlocked', 'true');
      localStorage.setItem('diyetkalfa_plan', licObj.tier);
      localStorage.setItem('diyetkalfa_tier', licObj.tier);
      localStorage.setItem('diyetkalfa_license_key', key);
      localStorage.setItem('diyetkalfa_clinic_name', licObj.clinicName);
      localStorage.setItem('diyetkalfa_dietitian_name', licObj.dietitianName);
      if (licObj.email) localStorage.setItem('diyetkalfa_user_email', licObj.email);
      saveUserToDb(licObj);
      syncClinicProfileFromLicense(licObj);
      syncCanonicalSessionStorage(licObj, false);
    } catch (e) {}

    if (autoRedirectToPanel) {
      if (window.location.pathname.toLowerCase().indexOf('panel.html') >= 0) {
        if (typeof window.initLicenseUI === 'function') window.initLicenseUI();
        if (typeof window.applyPackagePermissionsToPanel === 'function') window.applyPackagePermissionsToPanel();
      } else {
        launchPanelWithTransition('paid', licObj);
      }
    }

    return licObj;
  }

  function loginExistingOrAuthorizedUser(emailOrKey, password) {
    var cleanId = String(emailOrKey || '').trim().toLowerCase();
    var cleanPass = String(password || '');
    if (!cleanId) {
      return { ok: false, error: 'Lütfen kayıtlı e-posta adresinizi veya lisans anahtarınızı giriniz.' };
    }
    var db = getUsersDb();
    var found = null;

    for (var i = 0; i < db.length; i++) {
      var u = db[i];
      var matchEmail = u.email && u.email.toLowerCase() === cleanId;
      var matchKey = u.licenseKey && u.licenseKey.toLowerCase() === cleanId;
      if (matchEmail || matchKey) {
        found = u;
        break;
      }
    }

    if (!found) {
      var cur = getActiveSession();
      if (cur && ((cur.email && cur.email.toLowerCase() === cleanId) || (cur.licenseKey && cur.licenseKey.toLowerCase() === cleanId))) {
        found = cur;
      }
    }

    if (found) {
      if (found.passwordHash) {
        var okPass = Boolean(cleanPass) && ((hashPassword(cleanPass) === found.passwordHash) || (found.licenseKey && cleanPass.toUpperCase() === found.licenseKey.toUpperCase()));
        if (!okPass) {
          return { ok: false, error: 'Girdiğiniz şifre veya lisans anahtarı hatalı. Lütfen kontrol edip tekrar deneyin.' };
        }
      } else {
        var matchedKeyLogin = Boolean(found.licenseKey && cleanPass && cleanPass.toUpperCase() === found.licenseKey.toUpperCase());
        if (!matchedKeyLogin) {
          return { ok: false, error: 'Bu hesap için lisans anahtarınızı giriniz veya kayıt olurken belirlediğiniz şifreyi kullanın.' };
        }
      }
    } else {
      var keyPattern = /^(dk-[a-z0-9-]+|demo30|vip365)$/i;
      var keyCandidate = keyPattern.test(cleanId) ? cleanId.toUpperCase() : (keyPattern.test(cleanPass.trim()) ? cleanPass.trim().toUpperCase() : '');
      if (keyCandidate) {
        var keyTier = 'Profesyonel Paket';
        var keyMonths = 12;
        if (keyCandidate.indexOf('START') >= 0 || keyCandidate === 'DEMO30') { keyTier = 'Başlangıç Paketi'; keyMonths = 1; }
        else if (keyCandidate.indexOf('CORE') >= 0) { keyTier = 'Standart Paket'; keyMonths = 3; }
        else if (keyCandidate.indexOf('ENT') >= 0 || keyCandidate === 'VIP365') { keyTier = 'Kurumsal Paket'; keyMonths = 12; }
        found = activatePaidLicense(keyTier, keyMonths, '', '', '', keyCandidate, false);
      } else {
        var atIdx = cleanId.indexOf('@');
        var isEmailLike = atIdx > 0 && cleanId.indexOf('.', atIdx) > atIdx + 1;
        if (isEmailLike && cleanPass.length >= 6) {
          found = registerTrialUser({
            name: '',
            email: cleanId,
            password: cleanPass,
            planName: 'Profesyonel Paket'
          });
          return { ok: true, user: found };
        }
        return { ok: false, error: 'Lütfen geçerli bir e-posta adresi ve en az 6 haneli şifre giriniz (veya Ücretsiz Başla ekranından kayıt olun).' };
      }
    }

    if (found && found.status !== 'trial_expired_payment_due' && found.status !== 'kicked_unpaid') {
      var foundExp = found.expiryDate ? Date.parse(found.expiryDate) : 0;
      if (!foundExp || foundExp <= Date.now()) {
        found.expiryDate = new Date(Date.now() + 7 * 86400000).toISOString();
        found.status = found.isPaid ? 'active_paid' : 'trial';
        saveUserToDb(found);
      }
    }

    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(found));
      localStorage.setItem('diyetkalfa_user', JSON.stringify(found));
      localStorage.setItem('diyetkalfa_access_type', found.accessType || (found.isPaid ? 'paid' : 'trial'));
      localStorage.setItem('diyetkalfa_licensed', 'true');
      localStorage.setItem('diyetkalfa_unlocked', 'true');
      localStorage.setItem('diyetkalfa_plan', found.tier || 'Profesyonel Paket');
      localStorage.setItem('diyetkalfa_tier', found.tier || 'Profesyonel Paket');
      if (found.licenseKey) localStorage.setItem('diyetkalfa_license_key', found.licenseKey);
      localStorage.setItem('diyetkalfa_dietitian_name', found.dietitianName || 'Uzman Diyetisyen');
      localStorage.setItem('diyetkalfa_clinic_name', found.clinicName || 'DiyetKalfa Klinik');
      if (found.email) localStorage.setItem('diyetkalfa_user_email', found.email);
      syncClinicProfileFromLicense(found);
      syncCanonicalSessionStorage(found, false);
    } catch (e) {}

    return { ok: true, user: found };
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function launchPanelWithTransition(mode, licObj, redirectTab) {
    var lic = licObj || getActiveSession() || {};
    var isPaid = (mode === 'paid' || lic.isPaid);
    var tierName = lic.tier || 'Profesyonel Paket';
    var hasName = Boolean(lic.hasCustomUserName && lic.dietitianName && lic.dietitianName !== 'Uzman Diyetisyen' && lic.dietitianName !== 'Uzm. Diyetisyen' && lic.dietitianName !== 'Diyetisyen');
    var welcomeLine = hasName ? ('Hoş geldiniz, ' + lic.dietitianName) : 'Hoş geldiniz, Değerli Diyetisyenimiz';
    var cycleText = isPaid
      ? ((lic.cycleMonths === 12 ? '12 Aylık Yıllık' : (lic.cycleMonths || 1) + ' Aylık') + ' Lisans • ' + (lic.paidAmount || ''))
      : '7 Günlük Ücretsiz Deneme (0 TL)';
    var badgeLabel = isPaid ? 'SATIN ALMA ONAYLANDI • LİSANS AKTİF' : (mode === 'login' ? 'OTURUM DOĞRULANDI • HOŞ GELDİNİZ' : '7 GÜNLÜK ÜCRETSİZ DENEME BAŞLATILDI');
    var tab = redirectTab || '';
    try {
      if (!tab) tab = new URLSearchParams(window.location.search).get('redirect_tab') || '';
    } catch (e) {}
    var targetUrl = 'panel.html?entry=' + encodeURIComponent(mode || (isPaid ? 'paid' : 'trial')) +
      '&plan=' + encodeURIComponent(lic.tierCode || 'pro') +
      (tab ? ('&tab=' + encodeURIComponent(tab)) : '');

    var old = document.getElementById('dk-panel-launch-overlay');
    if (old) old.remove();

    if (!document.getElementById('dk-launch-style')) {
      var st = document.createElement('style');
      st.id = 'dk-launch-style';
      st.textContent =
        '@keyframes dkLaunchFade{from{opacity:0}to{opacity:1}}' +
        '@keyframes dkLaunchSpin{to{transform:rotate(360deg)}}' +
        '#dk-panel-launch-overlay{position:fixed;inset:0;width:100vw;height:100vh;z-index:9999999;background:rgba(15,23,42,0.35);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;animation:dkLaunchFade .25s ease-out;}' +
        '.dk-launch-card{position:relative;overflow:hidden;background:rgba(255,255,255,0.88);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.65);border-radius:24px;max-width:460px;width:100%;padding:34px 32px 28px;text-align:center;box-shadow:0 24px 48px rgba(15,23,42,0.14);color:#0f172a;}' +
        '.dk-launch-step{display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;color:#64748b;transition:color .25s ease;}' +
        '.dk-launch-step.active{color:#0f172a;font-weight:700;}' +
        '.dk-launch-step.done{color:#065f46;font-weight:700;}' +
        '.dk-launch-dot{width:18px;height:18px;border-radius:50%;border:2px solid #cbd5e1;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;}' +
        '.dk-launch-step.active .dk-launch-dot{border-color:#059669;border-top-color:transparent;animation:dkLaunchSpin .8s linear infinite;}' +
        '.dk-launch-step.done .dk-launch-dot{background:#059669;border-color:#059669;animation:none;}' +
        '.dk-launch-step.done .dk-launch-dot::after{content:"";width:5px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-0.5px,-0.5px);}';
      document.head.appendChild(st);
    }

    var ov = document.createElement('div');
    ov.id = 'dk-panel-launch-overlay';
    ov.innerHTML =
      '<div class="dk-launch-card">' +
        '<img src="logo.png" alt="DiyetKalfa" style="height:56px;width:auto;object-fit:contain;margin:0 auto 12px;display:block;filter:drop-shadow(0 8px 18px rgba(6,78,59,0.14));">' +
        '<div style="display:inline-block;background:rgba(236,253,245,0.9);color:#065f46;border:1px solid rgba(5,150,105,0.22);font-size:11px;font-weight:800;padding:4px 12px;border-radius:999px;letter-spacing:0.04em;margin-bottom:14px;">' + badgeLabel + '</div>' +
        '<div style="position:relative;width:78px;height:78px;margin:0 auto 12px;">' +
          '<svg width="78" height="78" viewBox="0 0 88 88">' +
            '<circle cx="44" cy="44" r="36" fill="none" stroke="rgba(15,23,42,0.08)" stroke-width="5"/>' +
            '<circle id="dk-launch-arc" cx="44" cy="44" r="36" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round" stroke-dasharray="226.2" stroke-dashoffset="190" transform="rotate(-90 44 44)" style="transition:stroke-dashoffset .55s cubic-bezier(0.22,1,0.36,1);"/>' +
          '</svg>' +
          '<div id="dk-launch-center" style="position:absolute;inset:14px;border-radius:50%;background:rgba(240,253,244,0.9);display:flex;align-items:center;justify-content:center;">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065f46" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' +
          '</div>' +
        '</div>' +
        '<h2 style="font-size:21px;font-weight:900;color:#0f172a !important;margin:0 0 4px;">Yönetim Paneline Bağlanılıyor</h2>' +
        '<div style="font-size:13.5px;font-weight:700;color:#065f46 !important;margin-bottom:4px;">' + esc(welcomeLine) + '</div>' +
        '<div style="font-size:12px;font-weight:700;color:#475569 !important;margin-bottom:12px;">' + esc(tierName) + ' • ' + esc(cycleText) + '</div>' +
        '<div style="width:100%;height:4px;background:rgba(15,23,42,0.08);border-radius:999px;overflow:hidden;margin-bottom:14px;">' +
          '<div id="dk-launch-progress" style="width:22%;height:100%;background:#059669;border-radius:999px;transition:width .55s cubic-bezier(0.22,1,0.36,1);"></div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;text-align:left;background:rgba(248,250,252,0.85);border:1px solid rgba(226,232,240,0.9);border-radius:14px;padding:12px 14px;">' +
          '<div class="dk-launch-step active" id="dk-ls-1"><span class="dk-launch-dot"></span><span>' + (isPaid ? 'Ödeme ve kurumsal lisans anahtarınız doğrulandı' : 'Hesap bilgileriniz ve lisans erişiminiz doğrulandı') + '</span></div>' +
          '<div class="dk-launch-step" id="dk-ls-2"><span class="dk-launch-dot"></span><span>DSÖ 2024 beslenme planı, 13.440+ besin ve kasa modülleri açılıyor</span></div>' +
          '<div class="dk-launch-step" id="dk-ls-3"><span class="dk-launch-dot"></span><span>Yerel çalışma alanı hazırlanıyor</span></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(ov);

    setTimeout(function() {
      var s1 = document.getElementById('dk-ls-1');
      var s2 = document.getElementById('dk-ls-2');
      var bar = document.getElementById('dk-launch-progress');
      var arc = document.getElementById('dk-launch-arc');
      if (s1) { s1.classList.remove('active'); s1.classList.add('done'); }
      if (s2) s2.classList.add('active');
      if (bar) bar.style.width = '64%';
      if (arc) arc.setAttribute('stroke-dashoffset', '82');
    }, 450);

    setTimeout(function() {
      var s2 = document.getElementById('dk-ls-2');
      var s3 = document.getElementById('dk-ls-3');
      var bar = document.getElementById('dk-launch-progress');
      var arc = document.getElementById('dk-launch-arc');
      var ctr = document.getElementById('dk-launch-center');
      if (s2) { s2.classList.remove('active'); s2.classList.add('done'); }
      if (s3) s3.classList.add('done');
      if (bar) bar.style.width = '100%';
      if (arc) arc.setAttribute('stroke-dashoffset', '0');
      if (ctr) ctr.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
    }, 1100);

    setTimeout(function() {
      window.location.href = targetUrl;
    }, 1750);
  }

  function triggerSeventhDayExpiration() {
    var lic = getActiveSession() || registerTrialUser({ name: '', planName: 'Profesyonel Paket' });
    lic.isTrial = true;
    lic.isPaid = false;
    lic.status = 'trial_expired_payment_due';
    lic.expiryDate = new Date(Date.now() - 3600000).toISOString();
    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(lic));
      saveUserToDb(lic);
      syncCanonicalSessionStorage(lic, true);
    } catch (e) {}
    return lic;
  }

  function kickUnpaidUserFromSystem() {
    try {
      var lic = getActiveSession();
      if (lic) {
        lic.status = 'kicked_unpaid';
        lic.isPaid = false;
        localStorage.setItem('diyetkalfa_license', JSON.stringify(lic));
        saveUserToDb(lic);
        syncCanonicalSessionStorage(lic, true);
      } else {
        localStorage.setItem('dk_license_status', 'expired');
      }
      localStorage.removeItem('diyetkalfa_licensed');
      localStorage.removeItem('diyetkalfa_unlocked');
    } catch (e) {}
    window.location.href = 'fiyatlar.html?expired=1';
  }

  if (window.location.pathname.toLowerCase().indexOf('panel.html') < 0) {
    document.addEventListener('click', function(e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var rawHref = a.getAttribute('href') || '';
      if (/^panel\.html(\?|#|$)/i.test(rawHref)) {
        e.preventDefault();
        var reqTab = '';
        try {
          var qIdx = rawHref.indexOf('?');
          if (qIdx >= 0) {
            reqTab = new URLSearchParams(rawHref.slice(qIdx + 1)).get('tab') || '';
          }
        } catch (err) {}
        navigateToPanelOrGate(reqTab);
      }
    }, true);
  }

  window.dkNavigateToPanel = navigateToPanelOrGate;
  window.DiyetKalfaDB = {
    PACKAGE_CONFIGS: PACKAGE_CONFIGS,
    resolveTierCode: resolveTierCode,
    getPackageConfig: getPackageConfig,
    getUsersDb: getUsersDb,
    getActiveSession: getActiveSession,
    getPanelAccessState: getPanelAccessState,
    clearSession: clearSession,
    navigateToPanelOrGate: navigateToPanelOrGate,
    syncCanonicalSessionStorage: syncCanonicalSessionStorage,
    loginExistingOrAuthorizedUser: loginExistingOrAuthorizedUser,
    registerTrialUser: registerTrialUser,
    activatePaidLicense: activatePaidLicense,
    launchPanelWithTransition: launchPanelWithTransition,
    triggerSeventhDayExpiration: triggerSeventhDayExpiration,
    kickUnpaidUserFromSystem: kickUnpaidUserFromSystem
  };

})(window);
