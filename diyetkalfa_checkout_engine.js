/**
 * ============================================================================
 * DIYETKALFA TAM EKRAN KURUMSAL SATIN ALMA, DİNAMİK KDV & LİSANS MOTORU (2026)
 * - 100vw x 100vh Tam Ekran Kurumsal Ödeme Merkezi (fiyatlar.html?paket=...&checkout=1)
 * - Başlangıç (₺1.570), Standart (₺2.280), Profesyonel (₺2.930), Kurumsal (₺4.850)
 * - Otomatik KDV (%20) Hesaplama, 4'lü Kart Formatı (VISA / Mastercard / TROY)
 * - Kart (3D Secure), Havale/EFT/FAST Bildirimi ve Lisans Kodu Aktivasyonu
 * ============================================================================
 */

var DIYETKALFA_PLANS = {
  starter: {
    code: 'starter',
    slug: 'baslangic',
    name: 'Başlangıç Paketi',
    monthly: 1570,
    yearlyTotal: 15700,
    yearlyMonthly: 1308,
    features: [
      '50 Danışan Dosyası Kapasitesi',
      'DSÖ 2024 & TÜBER Bilimsel Kılavuzları Bazlı Planlayıcı',
      '13.440+ Besin Cetveli (Kaynak: Türkomp Ulusal Gıda Kompozisyon Veri Tabanı)',
      'Aylık 250 Klinik SMS Kotası & Pazar Listesi'
    ]
  },
  core: {
    code: 'core',
    slug: 'standart',
    name: 'Standart Paket',
    monthly: 2280,
    yearlyTotal: 22800,
    yearlyMonthly: 1900,
    features: [
      '150 Danışan Dosyası + HOMA-IR Değerlendirme',
      'White-Label Kendi Logonuz & Antetinizle PDF',
      'InBody & Tanita Ölçüm Veri Kaydı + Dijital Anamnez',
      'Akıllı Randevu Takvimi & Otomatik Hatırlatma SMS'
    ]
  },
  pro: {
    code: 'pro',
    slug: 'profesyonel',
    name: 'Profesyonel Paket',
    monthly: 2930,
    yearlyTotal: 29300,
    yearlyMonthly: 2440,
    features: [
      'Sınırsız Danışan & Tahsilat / Seans Paketi Kasası',
      'Viral Reels & Sosyal Medya AI Stüdyosu',
      'Klinik Bio Link Vitrini & Ön Muhasebe Raporları',
      'Aylık 500 Kurumsal SMS Kotası & 7/24 AI Destek'
    ]
  },
  enterprise: {
    code: 'enterprise',
    slug: 'kurumsal',
    name: 'Kurumsal Paket',
    monthly: 4850,
    yearlyTotal: 47400,
    yearlyMonthly: 3950,
    features: [
      'Sınırsız Danışan + Çoklu Diyetisyen & Şube Yönetimi',
      'Reformer Pilates, EMSlim, G5 & Çoklu Oda Takibi',
      'Kurumsal Öncelikli 2.000 SMS Kotası & Özel Raporlama',
      'Merkezi Franchise Denetimi & Özel Eğitim Desteği'
    ]
  }
};

function dkResolvePlanKey(planName) {
  var t = String(planName || '').replace(/İ/g, 'i').replace(/Ş/g, 's').replace(/Ğ/g, 'g').replace(/Ü/g, 'u').replace(/Ö/g, 'o').replace(/Ç/g, 'c').toLowerCase();
  if (t.indexOf('başlangıç') >= 0 || t.indexOf('baslangic') >= 0 || t.indexOf('giriş') >= 0 || t.indexOf('giris') >= 0 || t.indexOf('starter') >= 0) return 'starter';
  if (t.indexOf('standart') >= 0 || t.indexOf('temel') >= 0 || t.indexOf('core') >= 0) return 'core';
  if (t.indexOf('kurumsal') >= 0 || t.indexOf('sınırsız') >= 0 || t.indexOf('sinirsiz') >= 0 || t.indexOf('enterprise') >= 0) return 'enterprise';
  return 'pro';
}

function dkFormatCurrencyTL(num) {
  var val = Number(num) || 0;
  var isWhole = Math.abs(val - Math.round(val)) < 0.01;
  return '₺' + (isWhole ? Math.round(val).toLocaleString('tr-TR') : val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
}

function dkComputeCheckoutPrice(planKey, cycle) {
  var p = DIYETKALFA_PLANS[planKey] || DIYETKALFA_PLANS.pro;
  var m = parseInt(cycle, 10) || 1;
  var grossTotal = p.monthly * m;
  var total = p.monthly;
  var perMonth = p.monthly;
  var cycleLabel = 'Aylık Lisans (1 Ay)';
  var note = 'Aylık ' + dkFormatCurrencyTL(p.monthly) + ' (KDV Dahil)';

  if (m === 3) {
    total = Math.round(p.monthly * 3 * 0.95);
    perMonth = Math.round(total / 3);
    cycleLabel = '3 Aylık Lisans (%5 İndirimli)';
    note = 'Aylık ' + dkFormatCurrencyTL(perMonth) + ' × 3 Ay (KDV Dahil)';
  } else if (m === 6) {
    total = Math.round(p.monthly * 6 * 0.90);
    perMonth = Math.round(total / 6);
    cycleLabel = '6 Aylık Lisans (%10 İndirimli)';
    note = 'Aylık ' + dkFormatCurrencyTL(perMonth) + ' × 6 Ay (KDV Dahil)';
  } else if (m === 12) {
    total = p.yearlyTotal;
    perMonth = p.yearlyMonthly;
    cycleLabel = 'Yıllık Lisans (12 Ay — 2 Ay Ücretsiz)';
    note = 'Aylık ' + dkFormatCurrencyTL(perMonth) + ' eşdeğeri (KDV Dahil)';
  }

  var discountAmount = Math.max(0, grossTotal - total);
  var subtotalExVat = Math.round((total / 1.20) * 100) / 100;
  var vatAmount = Math.round((total - subtotalExVat) * 100) / 100;

  return {
    plan: p,
    months: m,
    grossNumber: grossTotal,
    grossFormatted: dkFormatCurrencyTL(grossTotal),
    discountNumber: discountAmount,
    discountFormatted: discountAmount > 0 ? '-' + dkFormatCurrencyTL(discountAmount) : '₺0',
    subtotalExVatNumber: subtotalExVat,
    subtotalExVatFormatted: dkFormatCurrencyTL(subtotalExVat),
    vatNumber: vatAmount,
    vatFormatted: dkFormatCurrencyTL(vatAmount),
    totalNumber: total,
    totalFormatted: dkFormatCurrencyTL(total),
    perMonthFormatted: dkFormatCurrencyTL(perMonth),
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
      dietitianName: dietitianName || 'Diyetisyen',
      clinicName: clinicName || 'DiyetKalfa Beslenme Merkezi'
    };
    try {
      localStorage.setItem('diyetkalfa_license', JSON.stringify(lic));
      localStorage.setItem('diyetkalfa_licensed', 'true');
      localStorage.setItem('diyetkalfa_unlocked', 'true');
      localStorage.setItem('dk_user_session', JSON.stringify({
        userId: 'USR-' + Date.now(),
        name: lic.dietitianName,
        clinic: lic.clinicName,
        plan: lic.tier,
        tierCode: lic.tierCode,
        isPaid: true,
        isTrial: false,
        licenseKey: lic.licenseKey,
        createdAt: lic.startDate,
        expiresAt: lic.expiryDate
      }));
      localStorage.setItem('dk_license_status', 'active');
      localStorage.setItem('dk_license_expires_at', lic.expiryDate);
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
  var sumPlanEl = document.getElementById('co-sum-plan-name');
  var sumCycleEl = document.getElementById('co-sum-cycle-label');
  var sumFeaturesEl = document.getElementById('co-sum-features');
  var sumGrossEl = document.getElementById('co-sum-gross');
  var sumDiscountRow = document.getElementById('co-sum-discount-row');
  var sumDiscountEl = document.getElementById('co-sum-discount');
  var sumExVatEl = document.getElementById('co-sum-subtotal-exvat');
  var sumVatEl = document.getElementById('co-sum-vat');
  var amountEl = document.getElementById('checkout-amount') || document.getElementById('checkout-plan-price');
  var breakdownEl = document.getElementById('checkout-monthly-breakdown');
  var payBtnAmtEl = document.getElementById('checkout-pay-btn-amount');
  var hiddenPlan = document.getElementById('co-custom-plan-input');

  if (titleEl) titleEl.textContent = calc.plan.name + ' — Lisans Satın Alma';
  if (subEl) subEl.textContent = calc.cycleLabel + ' • 256-Bit SSL Güvenli Ödeme';
  if (sumPlanEl) sumPlanEl.textContent = calc.plan.name;
  if (sumCycleEl) sumCycleEl.textContent = calc.cycleLabel;
  if (sumGrossEl) sumGrossEl.textContent = calc.grossFormatted;
  if (sumDiscountRow && sumDiscountEl) {
    sumDiscountRow.style.display = calc.discountNumber > 0 ? 'flex' : 'none';
    sumDiscountEl.textContent = calc.discountFormatted;
  }
  if (sumExVatEl) sumExVatEl.textContent = calc.subtotalExVatFormatted;
  if (sumVatEl) sumVatEl.textContent = calc.vatFormatted;
  if (amountEl) amountEl.textContent = calc.totalFormatted;
  if (breakdownEl) breakdownEl.textContent = calc.note;
  if (payBtnAmtEl) payBtnAmtEl.textContent = calc.totalFormatted;
  if (hiddenPlan) hiddenPlan.value = calc.plan.name;

  if (sumFeaturesEl && calc.plan.features) {
    sumFeaturesEl.innerHTML = calc.plan.features.map(function(feat) {
      return '<li style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;color:#334155;line-height:1.45;">' +
        '<span style="color:#059669;font-weight:900;flex-shrink:0;">✓</span>' +
        '<span>' + feat + '</span>' +
      '</li>';
    }).join('');
  }

  document.querySelectorAll('.dk-co-plan-pill').forEach(function(btn) {
    var k = dkResolvePlanKey(btn.getAttribute('data-plan') || btn.textContent);
    var isAct = (k === activeCheckoutPlanKey);
    btn.classList.toggle('active', isAct);
    btn.style.background = isAct ? '#065f46' : '#ffffff';
    btn.style.color = isAct ? '#ffffff' : '#334155';
    btn.style.borderColor = isAct ? '#065f46' : '#cbd5e1';
  });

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
    var cNorm = String(cycle).trim().toLowerCase();
    if (cNorm === 'yillik' || cNorm === 'yearly') activeCheckoutCycle = '12';
    else if (cNorm === 'aylik' || cNorm === 'monthly') activeCheckoutCycle = '1';
    else activeCheckoutCycle = String(cycle);
  } else {
    var toggle = document.getElementById('dk-pricing-cycle-toggle');
    if (toggle) {
      activeCheckoutCycle = toggle.checked ? '12' : '1';
    } else {
      activeCheckoutCycle = '1';
    }
  }

  var modal = document.getElementById('modal-checkout');
  if (!modal || modal.getAttribute('data-fullscreen-corporate') !== '1') {
    var planSlug = (DIYETKALFA_PLANS[activeCheckoutPlanKey] || DIYETKALFA_PLANS.pro).slug;
    window.location.href = 'fiyatlar.html?paket=' + encodeURIComponent(planSlug) + '&cycle=' + encodeURIComponent(activeCheckoutCycle) + '&checkout=1';
    return;
  }

  var errBox = document.getElementById('co-inline-error');
  if (errBox) errBox.style.display = 'none';

  var codePreview = document.getElementById('checkout-desc-code');
  if (codePreview) codePreview.textContent = 'DK-2026-' + Math.floor(1000 + Math.random() * 9000);

  refreshCheckoutSummaryUI();
  switchCheckoutTab('card');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  modal.scrollTop = 0;
  try { window.scrollTo(0, 0); } catch (e) {}
}

function closeCheckoutModal() {
  var modal = document.getElementById('modal-checkout') || document.getElementById('modal-direct-checkout');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
  try {
    if (window.location.search.indexOf('checkout=1') >= 0 || window.location.search.indexOf('paket=') >= 0 || window.location.search.indexOf('buy=') >= 0) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } catch (e) {}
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
  var errBox = document.getElementById('co-inline-error');
  if (errBox) errBox.style.display = 'none';
}

function showCheckoutError(msg) {
  var errBox = document.getElementById('co-inline-error');
  if (errBox) {
    errBox.textContent = msg;
    errBox.style.display = 'block';
    errBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function formatCheckoutCardNumber(input) {
  if (!input) return;
  var digits = input.value.replace(/\D/g, '').slice(0, 16);
  var groups = digits.match(/.{1,4}/g);
  input.value = groups ? groups.join(' ') : '';

  var badge = document.getElementById('co-card-brand-badge');
  if (!badge) return;
  if (!digits.length) {
    badge.textContent = 'KART';
    badge.style.background = '#f1f5f9';
    badge.style.color = '#64748b';
    badge.style.borderColor = '#cbd5e1';
  } else if (digits.charAt(0) === '4') {
    badge.textContent = 'VISA';
    badge.style.background = '#eff6ff';
    badge.style.color = '#1d4ed8';
    badge.style.borderColor = '#93c5fd';
  } else if (digits.charAt(0) === '5') {
    badge.textContent = 'Mastercard';
    badge.style.background = '#fff7ed';
    badge.style.color = '#c2410c';
    badge.style.borderColor = '#fdba74';
  } else if (digits.charAt(0) === '9' || digits.charAt(0) === '6') {
    badge.textContent = 'TROY';
    badge.style.background = '#ecfeff';
    badge.style.color = '#0e7490';
    badge.style.borderColor = '#67e8f9';
  } else {
    badge.textContent = 'KART';
    badge.style.background = '#f1f5f9';
    badge.style.color = '#334155';
    badge.style.borderColor = '#cbd5e1';
  }
}

function formatCheckoutCardExp(input) {
  if (!input) return;
  var digits = input.value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    input.value = digits.slice(0, 2) + '/' + digits.slice(2);
  } else {
    input.value = digits;
  }
}

function completePurchaseAndLaunchPanel(name, clinic, email, customKey) {
  var calc = dkComputeCheckoutPrice(activeCheckoutPlanKey, activeCheckoutCycle);
  var lic = DiyetKalfaLicenseEngine.activateLicense(
    calc.plan.name,
    calc.months,
    name || 'Diyetisyen',
    clinic || 'DiyetKalfa Beslenme Merkezi',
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
  var holder = document.getElementById('co-card-holder') ? document.getElementById('co-card-holder').value.trim() : '';
  var cardNo = document.getElementById('co-card-no') ? document.getElementById('co-card-no').value.replace(/\D/g, '') : '';
  var cardExp = document.getElementById('co-card-exp') ? document.getElementById('co-card-exp').value.trim() : '';
  var cardCvv = document.getElementById('co-card-cvv') ? document.getElementById('co-card-cvv').value.replace(/\D/g, '') : '';
  var contractEl = document.getElementById('co-contract-check');

  if (!name) { showCheckoutError('Lütfen Ad Soyad ve Unvan bilginizi giriniz.'); return; }
  if (!email || email.indexOf('@') < 0) { showCheckoutError('Lütfen geçerli bir e-posta adresi giriniz (e-Fatura ve lisans anahtarı için).'); return; }
  if (!holder) { showCheckoutError('Lütfen kart üzerindeki ad soyad bilgisini giriniz.'); return; }
  if (cardNo.length < 16) { showCheckoutError('Lütfen 16 haneli geçerli bir kart numarası giriniz.'); return; }
  if (cardExp.length < 5) { showCheckoutError('Lütfen son kullanma tarihini AA/YY formatında giriniz.'); return; }
  if (cardCvv.length < 3) { showCheckoutError('Lütfen 3 veya 4 haneli güvenlik kodunu (CVV/CVC) giriniz.'); return; }
  if (contractEl && !contractEl.checked) { showCheckoutError('Lütfen Mesafeli Satış Sözleşmesi ve Ön Bilgilendirme Formu onay kutucuğunu işaretleyiniz.'); return; }

  completePurchaseAndLaunchPanel(name, clinic, email, null);
}

function handleCheckoutBankOrder(e) {
  if (e) e.preventDefault();
  var name = document.getElementById('co-name') ? document.getElementById('co-name').value.trim() : '';
  var clinic = document.getElementById('co-clinic') ? document.getElementById('co-clinic').value.trim() : '';
  var email = document.getElementById('co-email') ? document.getElementById('co-email').value.trim() : '';
  var bankContractEl = document.getElementById('co-bank-contract-check');
  if (!name) { showCheckoutError('Lütfen Ad Soyad bilginizi giriniz.'); return; }
  if (!email || email.indexOf('@') < 0) { showCheckoutError('Lütfen geçerli bir e-posta adresi giriniz.'); return; }
  if (bankContractEl && !bankContractEl.checked) { showCheckoutError('Lütfen Mesafeli Satış Sözleşmesi onay kutucuğunu işaretleyiniz.'); return; }
  completePurchaseAndLaunchPanel(name, clinic, email, null);
}

function handleCheckoutKeyActivation(e) {
  if (e) e.preventDefault();
  var keyEl = document.getElementById('co-license-key');
  var key = keyEl ? keyEl.value.trim().toUpperCase() : '';
  if (!key || key.length < 4) { showCheckoutError('Lütfen geçerli bir lisans kodu giriniz (örn. DK-2026-PRO-9841).'); return; }
  if (key.indexOf('START') >= 0 || key.indexOf('BAS') >= 0) activeCheckoutPlanKey = 'starter';
  else if (key.indexOf('CORE') >= 0 || key.indexOf('STD') >= 0) activeCheckoutPlanKey = 'core';
  else if (key.indexOf('ENT') >= 0 || key.indexOf('KUR') >= 0 || key === 'VIP365') activeCheckoutPlanKey = 'enterprise';
  else activeCheckoutPlanKey = 'pro';
  var name = document.getElementById('co-name') ? document.getElementById('co-name').value.trim() : '';
  var clinic = document.getElementById('co-clinic') ? document.getElementById('co-clinic').value.trim() : '';
  var email = document.getElementById('co-email') ? document.getElementById('co-email').value.trim() : '';
  completePurchaseAndLaunchPanel(name, clinic, email, key);
}

function copyIban(btn) {
  var iban = 'TR56 0006 2000 0001 2345 6789 01';
  var done = function() {
    if (btn) {
      var prev = btn.textContent;
      btn.textContent = 'Kopyalandı ✓';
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
    var legal = document.getElementById('modal-legal-doc');
    if (legal && legal.style.display !== 'none' && legal.style.display !== '') return;
    var m = document.getElementById('modal-checkout');
    if (m && m.style.display !== 'none' && m.style.display !== '') closeCheckoutModal();
  }
});

document.addEventListener('DOMContentLoaded', function() {
  try {
    var params = new URLSearchParams(window.location.search);
    var paketParam = params.get('paket') || params.get('buy');
    var buyCycle = params.get('cycle');
    var shouldOpen = params.get('checkout') === '1' || Boolean(params.get('buy')) || Boolean(params.get('paket'));
    var modal = document.getElementById('modal-checkout');
    if (shouldOpen && modal && modal.getAttribute('data-fullscreen-corporate') === '1') {
      setTimeout(function() {
        openCheckoutModal(paketParam || 'Profesyonel Paket', buyCycle);
      }, 40);
    }
  } catch (e) {}
});
