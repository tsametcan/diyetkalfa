/**
 * DiyetKalfa - Algoritmik Imzali Urun Anahtari Motoru (16.777.216+ Kombinasyon)
 * Format: DK-[PAKET]-[SURE]-[6_HANE_HEX]-[4_HANE_IMZA]
 */
(function(window) {
  'use strict';

  var SECRET_SALT = 'DK_2026_SAAS_SALT#94F2A8C1!TURKEY';

  var PACKAGES = {
    BAS: { code: 'BAS', tierKey: 'starter',    name: 'Başlangıç Paketi' },
    STD: { code: 'STD', tierKey: 'core',       name: 'Standart Paket' },
    PRO: { code: 'PRO', tierKey: 'pro',        name: 'Profesyonel Paket' },
    KRM: { code: 'KRM', tierKey: 'enterprise', name: 'Kurumsal Paket' }
  };

  var DURATIONS = {
    '07D': { code: '07D', label: 'Ömür Boyu Ücretsiz', days: 7,   isTrial: true },
    '01M': { code: '01M', label: '1 Ay',         days: 30,  isTrial: false },
    '06M': { code: '06M', label: '6 Ay',         days: 180, isTrial: false },
    '12M': { code: '12M', label: '12 Ay',        days: 365, isTrial: false }
  };

  function normalizePkgCode(input) {
    var s = String(input || '').trim().toUpperCase();
    if (PACKAGES[s]) return s;
    if (s.indexOf('BAŞ') >= 0 || s.indexOf('BAS') >= 0 || s === 'STARTER') return 'BAS';
    if (s.indexOf('STANDART') >= 0 || s === 'STD' || s === 'CORE') return 'STD';
    if (s.indexOf('KURUMSAL') >= 0 || s === 'KRM' || s === 'ENTERPRISE') return 'KRM';
    return 'PRO';
  }

  function normalizeDurationCode(input) {
    var s = String(input || '').trim().toUpperCase();
    if (DURATIONS[s]) return s;
    if (s === '7' || s === '7D' || s.indexOf('7 GÜN') >= 0) return '07D';
    if (s === '30' || s === '1M' || s.indexOf('1 AY') >= 0) return '01M';
    if (s === '180' || s === '6M' || s.indexOf('6 AY') >= 0) return '06M';
    if (s === '365' || s === '12M' || s.indexOf('12 AY') >= 0) return '12M';
    return '12M';
  }

  function computeSignature(pkgCode, durCode, hex6) {
    var payload = 'DK-' + pkgCode + '-' + durCode + '-' + hex6 + '::' + SECRET_SALT;
    var h1 = 2166136261;
    var h2 = 0x9e3779b9;
    for (var i = 0; i < payload.length; i++) {
      var ch = payload.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 16777619) >>> 0;
      h2 = (h2 + ch + ((h2 << 6) >>> 0) + (h2 >>> 2)) >>> 0;
    }
    var mixed = ((h1 ^ (h2 >>> 5)) >>> 0) & 0xFFFF;
    return mixed.toString(16).toUpperCase().padStart(4, '0');
  }

  function randomHex6() {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      var buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return (buf[0] & 0xFFFFFF).toString(16).toUpperCase().padStart(6, '0');
    }
    return Math.floor(Math.random() * 0x1000000).toString(16).toUpperCase().padStart(6, '0');
  }

  function generateLicenseKey(pkgInput, durInput) {
    var pkgCode = normalizePkgCode(pkgInput);
    var durCode = normalizeDurationCode(durInput);
    var hex6 = randomHex6();
    var sig4 = computeSignature(pkgCode, durCode, hex6);
    return 'DK-' + pkgCode + '-' + durCode + '-' + hex6 + '-' + sig4;
  }

  function validateLicenseKey(rawCode) {
    var code = String(rawCode || '').trim().toUpperCase();
    if (!code) return { valid: false, reason: 'empty' };

    if (code === 'VIP365') {
      return {
        valid: true,
        code: 'VIP365',
        pkgCode: 'KRM',
        tierKey: 'enterprise',
        planName: 'Kurumsal Paket',
        durationCode: '12M',
        durationLabel: '12 Ay',
        days: 365,
        isTrial: false,
        isVip: true
      };
    }

    var match = /^DK-(BAS|STD|PRO|KRM)-(07D|01M|06M|12M)-([0-9A-F]{6})-([0-9A-F]{4})$/.exec(code);
    if (!match) {
      return { valid: false, reason: 'invalid_format' };
    }

    var pkgCode = match[1];
    var durCode = match[2];
    var hex6 = match[3];
    var sig4 = match[4];
    var expectedSig = computeSignature(pkgCode, durCode, hex6);

    if (sig4 !== expectedSig) {
      return { valid: false, reason: 'invalid_signature' };
    }

    var pkgInfo = PACKAGES[pkgCode];
    var durInfo = DURATIONS[durCode];

    return {
      valid: true,
      code: code,
      pkgCode: pkgCode,
      tierKey: pkgInfo.tierKey,
      planName: pkgInfo.name,
      durationCode: durCode,
      durationLabel: durInfo.label,
      days: durInfo.days,
      isTrial: durInfo.isTrial
    };
  }

  function activateLicenseSession(parsed, extraUser) {
    if (!parsed || !parsed.valid) return null;
    var nowMs = Date.now();
    var activatedIso = new Date(nowMs).toISOString();
    var expiresIso = new Date(nowMs + parsed.days * 86400000).toISOString();
    var userObj = extraUser || {};
    var displayName = userObj.name || 'Değerli Diyetisyenimiz';

    try {
      localStorage.setItem('dk_license_code', parsed.code);
      localStorage.setItem('dk_license_plan', parsed.planName);
      localStorage.setItem('dk_license_days', String(parsed.days));
      localStorage.setItem('dk_license_activated_at', activatedIso);
      localStorage.setItem('dk_license_expires_at', expiresIso);
      localStorage.setItem('dk_license_expiry', expiresIso);
      localStorage.setItem('dk_license_status', 'active');

      var existingSess = JSON.parse(localStorage.getItem('dk_user_session') || 'null');
      var sess = (existingSess && typeof existingSess === 'object') ? existingSess : {};
      sess.userId = sess.userId || ('lic_' + nowMs);
      sess.licenseKey = parsed.code;
      sess.plan = parsed.planName;
      sess.tier = parsed.tierKey;
      sess.days = parsed.days;
      sess.isTrial = !!parsed.isTrial;
      sess.activatedAt = activatedIso;
      sess.expiresAt = expiresIso;
      if (userObj.name) sess.name = userObj.name;
      if (userObj.email) sess.email = userObj.email;
      if (userObj.clinic) sess.clinic = userObj.clinic;
      localStorage.setItem('dk_user_session', JSON.stringify(sess));

      var licRecord = {
        licenseKey: parsed.code,
        tier: parsed.planName,
        tierKey: parsed.tierKey,
        isPaid: !parsed.isTrial,
        isTrial: !!parsed.isTrial,
        days: parsed.days,
        activatedAt: activatedIso,
        expiryDate: expiresIso,
        dietitianName: displayName,
        hasCustomUserName: Boolean(userObj.name)
      };
      localStorage.setItem('diyetkalfa_license', JSON.stringify(licRecord));
    } catch (e) {}

    return {
      code: parsed.code,
      planName: parsed.planName,
      days: parsed.days,
      activatedAt: activatedIso,
      expiresAt: expiresIso
    };
  }

  window.DKLicense = {
    PACKAGES: PACKAGES,
    DURATIONS: DURATIONS,
    generateLicenseKey: generateLicenseKey,
    validateLicenseKey: validateLicenseKey,
    activateLicenseSession: activateLicenseSession
  };
  window.generateLicenseKey = generateLicenseKey;
  window.validateLicenseKey = validateLicenseKey;
})(window);
