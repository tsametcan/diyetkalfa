/* ========================================================================== */
/* DIYETKALFA — SELF-SERVİS KARTLI SAAS & ANTİ-SUİSTİMAL GÜVENLİK ÇEKİRDEĞİ  */
/* ========================================================================== */
(function () {
  var ACCOUNT_KEY = 'dk_account';
  var BLACKLIST_KEY = 'dk_refund_blacklist_v1';
  var TAB_TOKEN_KEY = 'dk_tab_session_token';
  var SALT = 'DK-2026-SAAS-SEC-V4-9F3A7C1E';

  var DISPOSABLE_DOMAINS = [
    'tempmail', 'temp-mail', '10minutemail', 'guerrillamail', 'mailinator',
    'yopmail', 'trashmail', 'getnada', 'sharklasers', 'dispostable',
    'fakeinbox', 'throwawaymail', 'maildrop', 'mohmal', 'minuteinbox',
    'burnermail', 'emailondeck', 'mintemail', 'spamgourmet', 'mailnesia',
    'tempail', 'tempr.email', 'discard.email', 'mytemp.email'
  ];

  function hashString(str) {
    var s = String(str || '');
    var h1 = 0x811c9dc5;
    var h2 = 5381;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 = ((h2 << 5) + h2) ^ c;
    }
    var p1 = (h1 >>> 0).toString(16).padStart(8, '0');
    var p2 = (h2 >>> 0).toString(16).padStart(8, '0');
    return (p1 + p2).toUpperCase();
  }

  function isDisposableEmail(email) {
    var clean = String(email || '').trim().toLowerCase();
    var at = clean.lastIndexOf('@');
    if (at < 1) return false;
    var domain = clean.slice(at + 1);
    for (var i = 0; i < DISPOSABLE_DOMAINS.length; i++) {
      if (domain.indexOf(DISPOSABLE_DOMAINS[i]) !== -1) return true;
    }
    return false;
  }

  function validateLuhn(cardNumber) {
    var digits = String(cardNumber || '').replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    var sum = 0;
    var shouldDouble = false;
    for (var i = digits.length - 1; i >= 0; i--) {
      var d = parseInt(digits.charAt(i), 10);
      if (shouldDouble) {
        d *= 2;
        if (d > 9) d -= 9;
      }
      sum += d;
      shouldDouble = !shouldDouble;
    }
    return (sum % 10) === 0;
  }

  function validateCardExpiry(mmyy) {
    var m = String(mmyy || '').trim().match(/^(\d{2})\/(\d{2})$/);
    if (!m) return false;
    var month = parseInt(m[1], 10);
    var year = 2000 + parseInt(m[2], 10);
    if (month < 1 || month > 12) return false;
    var now = new Date();
    var expEnd = new Date(year, month, 0, 23, 59, 59);
    return expEnd.getTime() >= now.getTime();
  }

  function computeCardFingerprint(cardNumber) {
    var digits = String(cardNumber || '').replace(/\D/g, '');
    return 'CFP-' + hashString(SALT + '|CARD|' + digits);
  }

  function getBlacklist() {
    try {
      var raw = localStorage.getItem(BLACKLIST_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return (parsed && Array.isArray(parsed.emails) && Array.isArray(parsed.cards))
        ? parsed
        : { emails: [], cards: [] };
    } catch (e) {
      return { emails: [], cards: [] };
    }
  }

  function isRefundBlacklisted(email, cardFp) {
    var bl = getBlacklist();
    var em = String(email || '').trim().toLowerCase();
    if (em && bl.emails.indexOf(em) !== -1) return true;
    if (cardFp && bl.cards.indexOf(cardFp) !== -1) return true;
    return false;
  }

  function recordRefundAbuse(email, cardFp) {
    var bl = getBlacklist();
    var em = String(email || '').trim().toLowerCase();
    if (em && bl.emails.indexOf(em) === -1) bl.emails.push(em);
    if (cardFp && bl.cards.indexOf(cardFp) === -1) bl.cards.push(cardFp);
    try { localStorage.setItem(BLACKLIST_KEY, JSON.stringify(bl)); } catch (e) {}
  }

  function computeIntegritySignature(email, plan, expiresAt, paymentStatus, transactionId) {
    var payload = [
      SALT,
      String(email || '').trim().toLowerCase(),
      String(plan || 'ucretsiz').trim().toLowerCase(),
      String(expiresAt || ''),
      String(paymentStatus || 'free'),
      String(transactionId || '')
    ].join('|');
    return 'SIG-' + hashString(payload);
  }

  function generateSessionToken() {
    return 'SES-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 10).toUpperCase();
  }

  function planDisplayName(slug) {
    var map = {
      ucretsiz: 'Kalfa Ücretsiz',
      baslangic: 'Kalfa Başlangıç',
      profesyonel: 'Kalfa Profesyonel',
      kurumsal: 'Kalfa Kurumsal'
    };
    return map[slug] || 'Kalfa Ücretsiz';
  }

  function saveSignedAccount(opts) {
    var existing = null;
    try { existing = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || 'null'); } catch (e) {}
    var email = String((opts && opts.email) || (existing && existing.email) || '').trim().toLowerCase();
    var name = String((opts && opts.name) || (existing && existing.name) || 'Uzman Diyetisyen').trim();
    var clinic = String((opts && opts.clinic) || (existing && existing.clinic) || 'Beslenme Merkezi').trim();
    var plan = String((opts && opts.plan) || 'ucretsiz').trim().toLowerCase();
    if (['ucretsiz', 'baslangic', 'profesyonel', 'kurumsal'].indexOf(plan) === -1) plan = 'ucretsiz';

    var paymentStatus = (opts && opts.paymentStatus) || (plan === 'ucretsiz' ? 'free' : 'unverified');
    var transactionId = (opts && opts.transactionId) || '';
    var amountPaid = (opts && typeof opts.amountPaid === 'number') ? opts.amountPaid : 0;

    if (plan !== 'ucretsiz' && (paymentStatus !== 'verified' || !transactionId)) {
      plan = 'ucretsiz';
      paymentStatus = 'free';
      transactionId = '';
      amountPaid = 0;
    }

    var expiresAt = (opts && opts.expiresAt) || (plan === 'ucretsiz' ? '2099-12-31T23:59:59.000Z' : new Date(Date.now() + 30 * 86400000).toISOString());
    var token = (opts && opts.rotateSession === false && existing && existing.activeSessionToken)
      ? existing.activeSessionToken
      : generateSessionToken();

    var usage = (opts && opts.usageMetrics) || (existing && existing.usageMetrics) || { createdClients: 0, exportedPdfs: 0 };
    var cardLast4 = (opts && opts.cardLast4) || (existing && existing.cardLast4) || '';
    var cardBrand = (opts && opts.cardBrand) || (existing && existing.cardBrand) || '';
    var cardFingerprint = (opts && opts.cardFingerprint) || (existing && existing.cardFingerprint) || '';
    var period = (opts && opts.period) || (existing && existing.period) || 'aylik';

    var sig = computeIntegritySignature(email, plan, expiresAt, paymentStatus, transactionId);

    var account = {
      email: email,
      name: name,
      clinic: clinic,
      plan: plan,
      planName: planDisplayName(plan),
      period: period,
      expiresAt: expiresAt,
      paymentStatus: paymentStatus,
      transactionId: transactionId,
      amountPaid: amountPaid,
      cardLast4: cardLast4,
      cardBrand: cardBrand,
      cardFingerprint: cardFingerprint,
      usageMetrics: {
        createdClients: Number(usage.createdClients) || 0,
        exportedPdfs: Number(usage.exportedPdfs) || 0
      },
      activeSessionToken: token,
      integritySignature: sig,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
      sessionStorage.setItem(TAB_TOKEN_KEY, token);
      localStorage.setItem('dk_user_session', JSON.stringify({
        email: email,
        name: name,
        clinic: clinic,
        plan: account.planName,
        planSlug: plan,
        expiresAt: expiresAt,
        activeSessionToken: token
      }));
      localStorage.setItem('dk_license_status', 'active');
      localStorage.setItem('dk_license_plan', account.planName);
      localStorage.setItem('dk_license_plan_slug', plan);
      localStorage.setItem('dk_license_expiry', expiresAt);
      localStorage.setItem('dk_license_expires_at', expiresAt);
    } catch (e) {}

    return account;
  }

  function verifySignedAccount() {
    try {
      var raw = localStorage.getItem(ACCOUNT_KEY);
      if (!raw) {
        // Migrate legacy session safely into ucretsiz signed account (never elevate without verified payment)
        var legacyRaw = localStorage.getItem('dk_user_session');
        if (!legacyRaw) return { valid: false, tampered: false, account: null, plan: 'ucretsiz' };
        var legacy = JSON.parse(legacyRaw);
        var migrated = saveSignedAccount({
          email: legacy.email || 'uzman@diyetkalfa.com',
          name: legacy.name || 'Uzman Diyetisyen',
          clinic: legacy.clinic || 'Beslenme Merkezi',
          plan: 'ucretsiz',
          paymentStatus: 'free',
          rotateSession: true
        });
        return { valid: true, tampered: false, account: migrated, plan: 'ucretsiz' };
      }

      var acc = JSON.parse(raw);
      if (!acc || typeof acc !== 'object') {
        return { valid: false, tampered: true, account: null, plan: 'ucretsiz' };
      }

      var expectedSig = computeIntegritySignature(acc.email, acc.plan, acc.expiresAt, acc.paymentStatus, acc.transactionId);
      var paidInvalid = (acc.plan !== 'ucretsiz') && (acc.paymentStatus !== 'verified' || !acc.transactionId);
      var expired = acc.expiresAt && (new Date(acc.expiresAt).getTime() <= Date.now());

      if (acc.integritySignature !== expectedSig || paidInvalid) {
        var resetAcc = saveSignedAccount({
          email: acc.email || 'uzman@diyetkalfa.com',
          name: acc.name || 'Uzman Diyetisyen',
          clinic: acc.clinic || 'Beslenme Merkezi',
          plan: 'ucretsiz',
          paymentStatus: 'free',
          transactionId: '',
          amountPaid: 0,
          usageMetrics: acc.usageMetrics || { createdClients: 0, exportedPdfs: 0 },
          rotateSession: false
        });
        return { valid: true, tampered: true, account: resetAcc, plan: 'ucretsiz' };
      }

      if (expired && acc.plan !== 'ucretsiz') {
        var expAcc = saveSignedAccount({
          email: acc.email,
          name: acc.name,
          clinic: acc.clinic,
          plan: 'ucretsiz',
          paymentStatus: 'free',
          transactionId: '',
          amountPaid: 0,
          usageMetrics: acc.usageMetrics,
          rotateSession: false
        });
        return { valid: true, tampered: false, expired: true, account: expAcc, plan: 'ucretsiz' };
      }

      // Bind tab token if not yet bound on this fresh tab
      if (!sessionStorage.getItem(TAB_TOKEN_KEY) && acc.activeSessionToken) {
        sessionStorage.setItem(TAB_TOKEN_KEY, acc.activeSessionToken);
      }

      return { valid: true, tampered: false, account: acc, plan: acc.plan };
    } catch (e) {
      return { valid: false, tampered: true, account: null, plan: 'ucretsiz' };
    }
  }

  function incrementUsageMetric(key) {
    var check = verifySignedAccount();
    if (!check.account) return;
    var acc = check.account;
    if (!acc.usageMetrics) acc.usageMetrics = { createdClients: 0, exportedPdfs: 0 };
    if (key === 'createdClients') acc.usageMetrics.createdClients += 1;
    if (key === 'exportedPdfs') acc.usageMetrics.exportedPdfs += 1;
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(acc));
    } catch (e) {}
  }

  function initSingleSessionGuard(onConflict) {
    window.addEventListener('storage', function (ev) {
      if (ev.key !== ACCOUNT_KEY || !ev.newValue) return;
      try {
        var nextAcc = JSON.parse(ev.newValue);
        var myToken = sessionStorage.getItem(TAB_TOKEN_KEY);
        if (myToken && nextAcc && nextAcc.activeSessionToken && nextAcc.activeSessionToken !== myToken) {
          if (typeof onConflict === 'function') onConflict(nextAcc);
        }
      } catch (e) {}
    });
  }

  window.DKSecurity = {
    isDisposableEmail: isDisposableEmail,
    validateLuhn: validateLuhn,
    validateCardExpiry: validateCardExpiry,
    computeCardFingerprint: computeCardFingerprint,
    isRefundBlacklisted: isRefundBlacklisted,
    recordRefundAbuse: recordRefundAbuse,
    computeIntegritySignature: computeIntegritySignature,
    saveSignedAccount: saveSignedAccount,
    verifySignedAccount: verifySignedAccount,
    incrementUsageMetric: incrementUsageMetric,
    initSingleSessionGuard: initSingleSessionGuard,
    planDisplayName: planDisplayName
  };
})();
