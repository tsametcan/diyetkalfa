/**
 * ============================================================================
 * DIYETKALFA LICENSE, USER DATABASE, PANEL TRANSITION & FEATURE GATING (2026)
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
        '2.640 Besin & Değişim Cetveli Veritabanı',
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
        'Biyokimya & HOMA-IR Tahlil Laboratuvarı + Dijital Anamnez',
        'Akıllı Randevu Takvimi & Gerçek SMS Bildirimi',
        'Otomatik Pazar & Market Listesi',
        'White-Label Kendi Logonuzla PDF Reçete'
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
        'Biyokimya & HOMA-IR Laboratuvarı + 2.640 Besin',
        'White-Label Kurumsal Marka & PDF Reçete'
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
      var found = false;
      for (var i = 0; i < db.length; i++) {
        if (db[i].email && userObj.email && db[i].email.toLowerCase() === userObj.email.toLowerCase()) {
          db[i] = userObj;
          found = true;
          break;
        }
      }
      if (!found) db.push(userObj);
      localStorage.setItem('diyetkalfa_users_db', JSON.stringify(db));
    } catch (e) {}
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

    var licObj = {
      userId: 'USR-' + Date.now(),
      status: 'trial',
      accessType: 'trial',
      isTrial: true,
      isPaid: false,
      tier: info.planName || cfg.name,
      tierCode: cfg.code,
      cycleMonths: 0,
      cycleDays: 7,
      paidAmount: '₺0 (7 Gün Ücretsiz Deneme)',
      startDate: now.toISOString(),
      expiryDate: expiry.toISOString(),
      licenseKey: key,
      dietitianName: (function() {
        var nm = (info.name || 'Uzman Diyetisyen').trim();
        if (info.title && !/^(uzm\.?|dyt\.?|dr\.?|prof\.?)/i.test(nm)) {
          return info.title + ' ' + nm;
        }
        return nm;
      })(),
      clinicName: info.clinic || ((info.name || 'DiyetKalfa') + ' Beslenme Kliniği'),
      email: info.email || '',
      phone: info.phone || '',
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
      saveUserToDb(licObj);
    } catch (e) {}

    return licObj;
  }

  function activatePaidLicense(tierName, cycleMonths, dietitianName, clinicName, emailOrPhone, customKey, autoRedirectToPanel, exactTotalText) {
    var cfg = getPackageConfig(tierName || 'Profesyonel Paket');
    var months = parseInt(cycleMonths, 10) || 1;
    var days = (months === 12) ? 365 : (months === 6) ? 180 : (months === 3) ? 90 : 30;
    var prefix = cfg.code === 'starter' ? 'START' : cfg.code === 'core' ? 'CORE' : cfg.code === 'enterprise' ? 'ENT' : 'PRO';
    var key = customKey || ('DK-2026-' + prefix + '-' + Math.floor(1000 + Math.random() * 9000));

    var existing = getActiveSession();
    var now = new Date();
    var expiry = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    var isEmail = emailOrPhone && String(emailOrPhone).indexOf('@') >= 0;

    var licObj = {
      userId: (existing && existing.userId) ? existing.userId : ('USR-' + Date.now()),
      status: 'active_paid',
      accessType: 'paid',
      isTrial: false,
      isPaid: true,
      tier: cfg.name,
      tierCode: cfg.code,
      cycleMonths: months,
      cycleDays: days,
      startDate: now.toISOString(),
      expiryDate: expiry.toISOString(),
      licenseKey: key,
      dietitianName: dietitianName || (existing && existing.dietitianName) || 'Uzman Diyetisyen',
      clinicName: clinicName || (existing && existing.clinicName) || 'DiyetKalfa Beslenme Kliniği',
      email: isEmail ? emailOrPhone : ((existing && existing.email) || ''),
      phone: !isEmail ? (emailOrPhone || '') : ((existing && existing.phone) || ''),
      paidAmount: exactTotalText || ((months === 12) ? cfg.yearlyTotal : cfg.monthlyPrice),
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
      saveUserToDb(licObj);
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

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /**
   * 3. Lüks Klinik Paneli Geçiş Ekranı (Satın Alma veya 7 Gün Ücretsiz Deneme Sonrası)
   */
  function launchPanelWithTransition(mode, licObj) {
    var lic = licObj || getActiveSession() || {};
    var isPaid = (mode === 'paid' || lic.isPaid);
    var tierName = lic.tier || 'Profesyonel Paket';
    var dietitian = lic.dietitianName || 'Uzman Diyetisyen';
    var cycleText = isPaid
      ? ((lic.cycleMonths === 12 ? '12 Aylık Yıllık' : (lic.cycleMonths || 1) + ' Aylık') + ' Lisans • ' + (lic.paidAmount || ''))
      : '7 Günlük Ücretsiz Deneme (0 TL)';
    var badgeLabel = isPaid ? 'SATIN ALMA ONAYLANDI • LİSANS AKTİF' : '7 GÜNLÜK ÜCRETSİZ DENEME BAŞLATILDI';
    var targetUrl = 'panel.html?entry=' + (isPaid ? 'paid' : 'trial') + '&plan=' + encodeURIComponent(lic.tierCode || 'pro');

    var old = document.getElementById('dk-panel-launch-overlay');
    if (old) old.remove();

    if (!document.getElementById('dk-launch-style')) {
      var st = document.createElement('style');
      st.id = 'dk-launch-style';
      st.textContent =
        '@keyframes dkLaunchFade{from{opacity:0}to{opacity:1}}' +
        '@keyframes dkLaunchSpin{to{transform:rotate(360deg)}}' +
        '#dk-panel-launch-overlay{position:fixed;inset:0;width:100vw;height:100vh;z-index:9999999;background:radial-gradient(circle at 18% 18%,rgba(16,185,129,0.10) 0%,transparent 48%),radial-gradient(circle at 82% 82%,rgba(217,119,6,0.09) 0%,transparent 48%),rgba(255,255,255,0.98);backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;animation:dkLaunchFade .25s ease-out;}' +
        '.dk-launch-card{position:relative;overflow:hidden;background:#ffffff;border:1.5px solid #d1fae5;border-radius:26px;max-width:490px;width:100%;padding:36px 34px 30px;text-align:center;box-shadow:0 28px 70px rgba(6,95,70,0.14);}' +
        '.dk-launch-bar-top{position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#065f46 0%,#10b981 55%,#d97706 100%);}' +
        '.dk-launch-step{display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;color:#94a3b8;transition:color .25s ease;}' +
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
        '<div class="dk-launch-bar-top"></div>' +
        '<img src="logo.png" alt="DiyetKalfa" style="height:60px;width:auto;object-fit:contain;margin:0 auto 14px;display:block;filter:drop-shadow(0 8px 18px rgba(6,78,59,0.16));">' +
        '<div style="display:inline-block;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;font-size:11px;font-weight:900;padding:4px 12px;border-radius:999px;letter-spacing:0.05em;margin-bottom:14px;">' + badgeLabel + '</div>' +
        '<div style="position:relative;width:82px;height:82px;margin:0 auto 12px;">' +
          '<svg width="82" height="82" viewBox="0 0 88 88">' +
            '<circle cx="44" cy="44" r="36" fill="none" stroke="#e2e8f0" stroke-width="5"/>' +
            '<circle id="dk-launch-arc" cx="44" cy="44" r="36" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round" stroke-dasharray="226.2" stroke-dashoffset="190" transform="rotate(-90 44 44)" style="transition:stroke-dashoffset .55s cubic-bezier(0.22,1,0.36,1);"/>' +
          '</svg>' +
          '<div id="dk-launch-center" style="position:absolute;inset:14px;border-radius:50%;background:#f0fdf4;display:flex;align-items:center;justify-content:center;">' +
            '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#065f46" stroke-width="2.3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' +
          '</div>' +
        '</div>' +
        '<h2 style="font-size:22px;font-weight:900;color:#0f172a;margin:0 0 4px;">Hoş Geldiniz, ' + esc(dietitian) + '</h2>' +
        '<div style="font-size:13px;font-weight:800;color:#047857;margin-bottom:14px;">' + esc(tierName) + ' • ' + esc(cycleText) + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;text-align:left;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px 14px;margin-bottom:16px;">' +
          '<div class="dk-launch-step active" id="dk-ls-1"><span class="dk-launch-dot"></span><span>' + (isPaid ? 'Ödeme ve kurumsal lisans anahtarınız doğrulandı' : '7 günlük ücretsiz deneme lisansınız tanımlandı') + '</span></div>' +
          '<div class="dk-launch-step" id="dk-ls-2"><span class="dk-launch-dot"></span><span>DSÖ 2024 reçete, 2.640 besin ve kasa modülleri açılıyor</span></div>' +
          '<div class="dk-launch-step" id="dk-ls-3"><span class="dk-launch-dot"></span><span>Klinik çalışma alanınız hazırlanıyor...</span></div>' +
        '</div>' +
        '<div style="width:100%;height:6px;background:#e2e8f0;border-radius:999px;overflow:hidden;">' +
          '<div id="dk-launch-progress" style="width:22%;height:100%;background:linear-gradient(90deg,#065f46,#10b981,#d97706);border-radius:999px;transition:width .55s cubic-bezier(0.22,1,0.36,1);"></div>' +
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
    var lic = getActiveSession() || registerTrialUser({ name: 'Uzman Diyetisyen', planName: 'Profesyonel Paket' });
    lic.isTrial = true;
    lic.isPaid = false;
    lic.status = 'trial_expired_payment_due';
    lic.expiryDate = new Date(Date.now() - 3600000).toISOString();
    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(lic));
      saveUserToDb(lic);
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
      }
      localStorage.removeItem('diyetkalfa_licensed');
      localStorage.removeItem('diyetkalfa_unlocked');
    } catch (e) {}
    window.location.href = 'fiyatlar.html?expired=1';
  }

  function loginExistingOrAuthorizedUser(email) {
    var cleanEmail = String(email || '').trim().toLowerCase();
    var db = getUsersDb();
    var found = null;
    for (var i = 0; i < db.length; i++) {
      if (db[i].email && db[i].email.toLowerCase() === cleanEmail) {
        found = db[i];
        break;
      }
    }
    if (!found) {
      found = getActiveSession();
    }
    if (!found) {
      found = registerTrialUser({
        name: cleanEmail ? cleanEmail.split('@')[0] : 'Uzman Diyetisyen',
        email: cleanEmail || 'diyetisyen@klinik.com',
        clinic: 'DiyetKalfa Klinik',
        planName: 'Profesyonel Paket'
      });
    } else {
      try {
        localStorage.setItem('diyetkalfa_license', JSON.stringify(found));
        localStorage.setItem('diyetkalfa_licensed', 'true');
        localStorage.setItem('diyetkalfa_unlocked', 'true');
      } catch (e) {}
    }
    return found;
  }

  window.DiyetKalfaDB = {
    PACKAGE_CONFIGS: PACKAGE_CONFIGS,
    resolveTierCode: resolveTierCode,
    getPackageConfig: getPackageConfig,
    getUsersDb: getUsersDb,
    getActiveSession: getActiveSession,
    loginExistingOrAuthorizedUser: loginExistingOrAuthorizedUser,
    registerTrialUser: registerTrialUser,
    activatePaidLicense: activatePaidLicense,
    launchPanelWithTransition: launchPanelWithTransition,
    triggerSeventhDayExpiration: triggerSeventhDayExpiration,
    kickUnpaidUserFromSystem: kickUnpaidUserFromSystem
  };

})(window);
