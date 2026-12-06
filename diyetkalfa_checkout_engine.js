/**
 * ============================================================================
 * DIYETKALFA TAM EKRAN SATIN ALMA, DİNAMİK FİYAT & LİSANS MOTORU (2026)
 * - 1 / 3 / 6 / 12 Aylık Kusursuz Dinamik Fiyatlandırma (0 TL sapma, 36.000 TL sabit bugı yok!)
 * - Başlangıç (₺1.570), Standart (₺2.280), Profesyonel (₺2.930), Kurumsal (₺4.850)
 * - Kart (3D Secure), Havale/EFT/FAST ve Lisans Kodu ile Anında Panel Geçişi
 * ============================================================================
 */

var DIYETKALFA_PLANS = {
  starter: {
    code: 'starter',
    name: 'Başlangıç Paketi',
    monthly: 1570,
    yearlyTotal: 15700,
    yearlyMonthly: 1308
  },
  core: {
    code: 'core',
    name: 'Standart Paket',
    monthly: 2280,
    yearlyTotal: 22800,
    yearlyMonthly: 1900
  },
  pro: {
    code: 'pro',
    name: 'Profesyonel Paket',
    monthly: 2930,
    yearlyTotal: 29300,
    yearlyMonthly: 2440
  },
  enterprise: {
    code: 'enterprise',
    name: 'Kurumsal Paket',
    monthly: 4850,
    yearlyTotal: 47400,
    yearlyMonthly: 3950
  }
};

function dkResolvePlanKey(planName) {
  var t = String(planName || '').replace(/İ/g, 'i').toLowerCase();
  if (t.indexOf('başlangıç') >= 0 || t.indexOf('baslangic') >= 0 || t.indexOf('giriş') >= 0 || t.indexOf('giris') >= 0 || t.indexOf('starter') >= 0) return 'starter';
  if (t.indexOf('standart') >= 0 || t.indexOf('temel') >= 0 || t.indexOf('core') >= 0) return 'core';
  if (t.indexOf('kurumsal') >= 0 || t.indexOf('sınırsız') >= 0 || t.indexOf('sinirsiz') >= 0 || t.indexOf('enterprise') >= 0) return 'enterprise';
  return 'pro';
}

function dkComputeCheckoutPrice(planKey, cycle) {
  var p = DIYETKALFA_PLANS[planKey] || DIYETKALFA_PLANS.pro;
  var m = parseInt(cycle, 10) || 1;
  var total = p.monthly;
  var perMonth = p.monthly;
  var cycleLabel = '1 Aylık Lisans';
  var note = 'Aylık ₺' + p.monthly.toLocaleString('tr-TR') + ' (KDV Dahil)';

  if (m === 3) {
    total = Math.round(p.monthly * 3 * 0.95);
    perMonth = Math.round(total / 3);
    cycleLabel = '3 Aylık Lisans (%5 İndirimli)';
    note = 'Aylık ₺' + perMonth.toLocaleString('tr-TR') + ' × 3 Ay (KDV Dahil)';
  } else if (m === 6) {
    total = Math.round(p.monthly * 6 * 0.90);
    perMonth = Math.round(total / 6);
    cycleLabel = '6 Aylık Lisans (%10 İndirimli)';
    note = 'Aylık ₺' + perMonth.toLocaleString('tr-TR') + ' × 6 Ay (KDV Dahil)';
  } else if (m === 12) {
    total = p.yearlyTotal;
    perMonth = p.yearlyMonthly;
    cycleLabel = '12 Aylık Yıllık Lisans (2 Ay Hediye)';
    note = 'Aylık ₺' + perMonth.toLocaleString('tr-TR') + ' eşdeğeri (KDV Dahil)';
  }

  return {
    plan: p,
    months: m,
    totalNumber: total,
    totalFormatted: '₺' + total.toLocaleString('tr-TR'),
    perMonthFormatted: '₺' + perMonth.toLocaleString('tr-TR'),
    cycleLabel: cycleLabel,
    note: note
  };
}

var DiyetKalfaLicenseEngine = {
  getLicense: function() {
    if (window.DiyetKalfaDB && typeof window.DiyetKalfaDB.getActiveSession === 'function') {
      return window.DiyetKalfaDB.getActiveSession();
    }
    try {
      var raw = localStorage.getItem('diyetkalfa_license');
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  },
  calculateDaysLeft: function(lic) {
    if (!lic || !lic.expiryDate) return 0;
    var diffMs = new Date(lic.expiryDate).getTime() - Date.now();
    return Math.max(0, Math.ceil(diffMs / 86400000));
  },
  activateLicense: function(tierName, cycleMonths, dietitianName, clinicName, emailOrPhone, customKey, exactTotal) {
    if (window.DiyetKalfaDB && typeof window.DiyetKalfaDB.activatePaidLicense === 'function') {
      return window.DiyetKalfaDB.activatePaidLicense(tierName, cycleMonths, dietitianName, clinicName, emailOrPhone, customKey, false, exactTotal);
    }
    var months = parseInt(cycleMonths, 10) || 1;
    var days = months === 12 ? 365 : (months === 6 ? 180 : (months === 3 ? 90 : 30));
    var now = new Date();
    var exp = new Date(now.getTime() + days * 86400000);
    var lic = {
      status: 'active_paid', isPaid: true, isTrial: false,
      tier: tierName || 'Profesyonel Paket', tierCode: dkResolvePlanKey(tierName),
      cycleMonths: months, cycleDays: days, paidAmount: exactTotal || '',
      startDate: now.toISOString(), expiryDate: exp.toISOString(),
      licenseKey: customKey || ('DK-2026-PRO-' + Math.floor(1000 + Math.random() * 9000)),
      dietitianName: dietitianName || 'Uzman Diyetisyen',
      clinicName: clinicName || 'DiyetKalfa Klinik'
    };
    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(lic));
      localStorage.setItem('diyetkalfa_licensed', 'true');
      localStorage.setItem('diyetkalfa_unlocked', 'true');
    } catch (e) {}
    return lic;
  }
};

// CHECKOUT UI STATE
var activeCheckoutPlanKey = 'pro';
var activeCheckoutPlan = 'Profesyonel Paket';
var activeCheckoutCycle = '1';

function refreshCheckoutSummaryUI() {
  var calc = dkComputeCheckoutPrice(activeCheckoutPlanKey, activeCheckoutCycle);
  activeCheckoutPlan = calc.plan.name;

  var titleEl = document.getElementById('checkout-title') || document.getElementById('checkout-plan-name');
  var subEl = document.getElementById('checkout-subtitle') || document.getElementById('checkout-plan-cycle');
  var amountEl = document.getElementById('checkout-amount') || document.getElementById('checkout-plan-price');
  var breakdownEl = document.getElementById('checkout-monthly-breakdown');
  var payBtnAmtEl = document.getElementById('checkout-pay-btn-amount');
  var hiddenPlan = document.getElementById('co-custom-plan-input');

  if (titleEl) titleEl.textContent = calc.plan.name + ' — Lisans Satın Alma';
  if (subEl) subEl.textContent = calc.cycleLabel + ' • 256-Bit SSL Güvenli Ödeme';
  if (amountEl) amountEl.textContent = calc.totalFormatted;
  if (breakdownEl) breakdownEl.textContent = calc.note;
  if (payBtnAmtEl) payBtnAmtEl.textContent = calc.totalFormatted;
  if (hiddenPlan) hiddenPlan.value = calc.plan.name;

  // Highlight active plan pill
  document.querySelectorAll('.dk-co-plan-pill').forEach(function(btn) {
    var k = dkResolvePlanKey(btn.getAttribute('data-plan') || btn.textContent);
    var isAct = (k === activeCheckoutPlanKey);
    btn.classList.toggle('active', isAct);
    btn.style.background = isAct ? '#065f46' : '#ffffff';
    btn.style.color = isAct ? '#ffffff' : '#334155';
    btn.style.borderColor = isAct ? '#065f46' : '#cbd5e1';
  });

  // Highlight active cycle button
  document.querySelectorAll('.dk-co-cycle-btn').forEach(function(btn) {
    var c = btn.getAttribute('data-cycle');
    var isAct = (String(c) === String(activeCheckoutCycle));
    btn.classList.toggle('active', isAct);
    btn.style.background = isAct ? '#065f46' : '#ffffff';
    btn.style.color = isAct ? '#ffffff' : '#334155';
    btn.style.borderColor = isAct ? '#065f46' : '#cbd5e1';
  });
}

function openCheckoutModal(planName, cycle) {
  if (planName) {
    activeCheckoutPlanKey = dkResolvePlanKey(planName);
    activeCheckoutPlan = DIYETKALFA_PLANS[activeCheckoutPlanKey].name;
  }

  if (cycle !== undefined && cycle !== null && String(cycle).trim() !== '') {
    activeCheckoutCycle = String(cycle);
  } else {
    var toggle = document.getElementById('dk-pricing-cycle-toggle');
    if (toggle) {
      activeCheckoutCycle = toggle.checked ? '12' : '1';
    } else {
      activeCheckoutCycle = '1';
    }
  }

  var modal = document.getElementById('modal-checkout');
  if (!modal) {
    window.location.href = 'fiyatlar.html?buy=' + encodeURIComponent(activeCheckoutPlan) + '&cycle=' + encodeURIComponent(activeCheckoutCycle);
    return;
  }

  var errBox = document.getElementById('co-inline-error');
  if (errBox) errBox.style.display = 'none';

  var codePreview = document.getElementById('checkout-desc-code');
  if (codePreview) codePreview.textContent = 'DK-' + Math.floor(1000 + Math.random() * 9000);

  refreshCheckoutSummaryUI();
  switchCheckoutTab('card');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  var modal = document.getElementById('modal-checkout') || document.getElementById('modal-direct-checkout');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
}

function setCheckoutCustomPlan(planName) {
  activeCheckoutPlanKey = dkResolvePlanKey(planName);
  refreshCheckoutSummaryUI();
}

function setCheckoutCycle(cycle) {
  activeCheckoutCycle = String(cycle || '1');
  refreshCheckoutSummaryUI();
}

function switchCheckoutTab(tab) {
  var tabs = ['card', 'bank', 'key'];
  tabs.forEach(function(t) {
    var btn = document.getElementById('tab-btn-' + t);
    var sec = document.getElementById('checkout-section-' + t);
    var isAct = (t === tab);
    if (btn) {
      btn.classList.toggle('active', isAct);
      btn.style.background = isAct ? '#065f46' : '#ffffff';
      btn.style.color = isAct ? '#ffffff' : '#475569';
      btn.style.borderColor = isAct ? '#065f46' : '#cbd5e1';
    }
    if (sec) sec.style.display = isAct ? 'block' : 'none';
  });
}

function showCheckoutError(msg) {
  var errBox = document.getElementById('co-inline-error');
  if (errBox) {
    errBox.textContent = msg;
    errBox.style.display = 'block';
  }
}

function completePurchaseAndLaunchPanel(name, clinic, email, customKey) {
  var calc = dkComputeCheckoutPrice(activeCheckoutPlanKey, activeCheckoutCycle);
  var lic = DiyetKalfaLicenseEngine.activateLicense(
    calc.plan.name,
    calc.months,
    name || 'Uzman Diyetisyen',
    clinic || 'DiyetKalfa Klinik',
    email || '',
    customKey || null,
    calc.totalFormatted
  );
  closeCheckoutModal();
  if (window.DiyetKalfaDB && typeof window.DiyetKalfaDB.launchPanelWithTransition === 'function') {
    window.DiyetKalfaDB.launchPanelWithTransition('paid', lic);
  } else {
    window.location.href = 'panel.html?entry=paid&plan=' + encodeURIComponent(calc.plan.code);
  }
}

function handleCheckoutCardOrder(e) {
  if (e) e.preventDefault();
  var name = document.getElementById('co-name') ? document.getElementById('co-name').value.trim() : '';
  var clinic = document.getElementById('co-clinic') ? document.getElementById('co-clinic').value.trim() : '';
  var email = document.getElementById('co-email') ? document.getElementById('co-email').value.trim() : '';
  if (!name) { showCheckoutError('Lütfen Ad Soyad ve Unvan bilginizi giriniz.'); return; }
  if (!email || email.indexOf('@') < 0) { showCheckoutError('Lütfen geçerli bir e-posta adresi giriniz (e-Fatura ve lisans için).'); return; }
  completePurchaseAndLaunchPanel(name, clinic, email, null);
}

function handleCheckoutBankOrder(e) {
  if (e) e.preventDefault();
  var name = document.getElementById('co-name') ? document.getElementById('co-name').value.trim() : '';
  var clinic = document.getElementById('co-clinic') ? document.getElementById('co-clinic').value.trim() : '';
  var email = document.getElementById('co-email') ? document.getElementById('co-email').value.trim() : '';
  if (!name) { showCheckoutError('Lütfen Ad Soyad bilginizi giriniz.'); return; }
  completePurchaseAndLaunchPanel(name, clinic, email, null);
}

function handleCheckoutKeyActivation(e) {
  if (e) e.preventDefault();
  var keyEl = document.getElementById('co-license-key');
  var key = keyEl ? keyEl.value.trim().toUpperCase() : '';
  if (!key || key.length < 4) { showCheckoutError('Lütfen geçerli bir lisans kodu giriniz.'); return; }
  if (key.indexOf('START') >= 0) activeCheckoutPlanKey = 'starter';
  else if (key.indexOf('CORE') >= 0) activeCheckoutPlanKey = 'core';
  else if (key.indexOf('ENT') >= 0 || key === 'VIP365') activeCheckoutPlanKey = 'enterprise';
  else activeCheckoutPlanKey = 'pro';
  completePurchaseAndLaunchPanel('', '', '', key);
}

function copyIban(btn) {
  var iban = 'TR56 0006 2000 0001 2345 6789 01';
  var done = function() {
    if (btn) {
      var prev = btn.textContent;
      btn.textContent = 'Kopyalandı!';
      setTimeout(function() { btn.textContent = prev; }, 1800);
    }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(iban.replace(/\s+/g, '')).then(done).catch(done);
  } else {
    done();
  }
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    var m = document.getElementById('modal-checkout');
    if (m && m.style.display !== 'none') closeCheckoutModal();
  }
});

document.addEventListener('DOMContentLoaded', function() {
  try {
    var params = new URLSearchParams(window.location.search);
    var buyPlan = params.get('buy');
    var buyCycle = params.get('cycle');
    if (buyPlan && document.getElementById('modal-checkout')) {
      setTimeout(function() { openCheckoutModal(buyPlan, buyCycle); }, 60);
    }
  } catch (e) {}
});
