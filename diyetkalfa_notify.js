/* =====================================================================
   DiyetKalfa Bildirim Sistemi (dkNotify / dkConfirm / dkPrompt)
   Tarayıcının ham alert / confirm / prompt pencerelerinin yerine geçer.
   Hiçbir yerde tarayıcı URL'si gösterilmez.
   ===================================================================== */
(function () {
  if (window.__dkNotifyReady) return;
  window.__dkNotifyReady = true;

  var ICONS = {
    success: '<polyline points="20 6 9 17 4 12"/>',
    warning: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    error: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
  };
  var COLORS = { success: '#34d399', warning: '#fbbf24', error: '#f87171', info: '#6ee7b7' };

  function injectStyles() {
    if (document.getElementById('dk-notify-styles')) return;
    var st = document.createElement('style');
    st.id = 'dk-notify-styles';
    st.textContent =
      '#dk-toast-stack{position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:2147483646;display:flex;flex-direction:column;gap:10px;align-items:center;pointer-events:none;width:min(440px,calc(100vw - 32px));}' +
      '.dk-toast{pointer-events:auto;width:100%;display:flex;align-items:flex-start;gap:11px;background:rgba(15,23,42,0.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#ffffff;border-radius:14px;padding:13px 16px;border:1px solid rgba(255,255,255,0.10);box-shadow:0 18px 40px -12px rgba(0,0,0,0.45);font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;font-size:13.5px;line-height:1.5;opacity:0;transform:translateY(-10px);transition:opacity .25s ease,transform .25s ease;white-space:pre-line;}' +
      '.dk-toast.dk-show{opacity:1;transform:translateY(0);}' +
      '.dk-toast-x{background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:15px;line-height:1;padding:2px;margin-left:auto;}' +
      '#dk-confirm-overlay{position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;}' +
      '.dk-confirm-card{background:rgba(255,255,255,0.97);border:1px solid rgba(255,255,255,0.7);border-radius:20px;max-width:440px;width:100%;padding:24px 22px 18px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.35);font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;color:#0f172a;}' +
      '.dk-confirm-title{font-size:16px;font-weight:800;margin:0 0 6px 0;display:flex;align-items:center;gap:10px;}' +
      '.dk-confirm-msg{font-size:13.5px;color:#334155;line-height:1.6;white-space:pre-line;margin:0 0 14px 0;}' +
      '.dk-confirm-input{width:100%;box-sizing:border-box;height:44px;border:1.5px solid #cbd5e1;border-radius:11px;padding:0 12px;font-size:14px;margin-bottom:14px;outline:none;font-family:inherit;}' +
      '.dk-confirm-input:focus{border-color:#059669;box-shadow:0 0 0 3px rgba(5,150,105,0.15);}' +
      '.dk-confirm-actions{display:flex;gap:8px;justify-content:flex-end;}' +
      '.dk-btn-ghost{background:#f1f5f9;color:#334155;border:1px solid #e2e8f0;padding:9px 16px;border-radius:10px;font-weight:700;font-size:13px;cursor:pointer;}' +
      '.dk-btn-main{background:#059669;color:#ffffff;border:none;padding:9px 18px;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer;box-shadow:0 4px 12px rgba(5,150,105,0.25);}' +
      '.dk-btn-main.dk-danger{background:#b91c1c;box-shadow:0 4px 12px rgba(185,28,28,0.25);}' +
      '.dk-field-error{border-color:#f87171 !important;box-shadow:0 0 0 3px rgba(248,113,113,0.18) !important;}' +
      '@media print{#dk-toast-stack,#dk-confirm-overlay{display:none !important;}}';
    (document.head || document.documentElement).appendChild(st);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function guessType(msg) {
    var m = String(msg || '').toLowerCase();
    if (/hata|başarısız|geçersiz|error/.test(m)) return 'error';
    if (/lütfen|eksik|zorunlu|giriniz|seçiniz|uyarı|dikkat/.test(m)) return 'warning';
    if (/başarı|kaydedildi|alındı|oluşturuldu|tamam|kopyalandı|gönderildi|eklendi|güncellendi/.test(m)) return 'success';
    return 'info';
  }

  function svg(type) {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="' + COLORS[type] + '" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px;">' + ICONS[type] + '</svg>';
  }

  function dkNotify(message, type, opts) {
    try {
      injectStyles();
      type = ICONS[type] ? type : guessType(message);
      opts = opts || {};
      var stack = document.getElementById('dk-toast-stack');
      if (!stack) {
        stack = document.createElement('div');
        stack.id = 'dk-toast-stack';
        stack.setAttribute('role', 'status');
        stack.setAttribute('aria-live', 'polite');
        (document.body || document.documentElement).appendChild(stack);
      }
      var t = document.createElement('div');
      t.className = 'dk-toast';
      t.innerHTML = svg(type) + '<div style="flex:1;min-width:0;">' + esc(message) + '</div><button type="button" class="dk-toast-x" aria-label="Kapat">✕</button>';
      stack.appendChild(t);
      while (stack.children.length > 4) stack.removeChild(stack.firstChild);
      requestAnimationFrame(function () { t.classList.add('dk-show'); });
      var close = function () {
        t.classList.remove('dk-show');
        setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 260);
      };
      t.querySelector('.dk-toast-x').onclick = close;
      var len = String(message || '').length;
      setTimeout(close, opts.duration || Math.min(9000, 3200 + len * 30));
      if (opts.focus) {
        var el = typeof opts.focus === 'string' ? document.getElementById(opts.focus) : opts.focus;
        if (el && el.focus) {
          el.classList.add('dk-field-error');
          el.focus();
          setTimeout(function () { el.classList.remove('dk-field-error'); }, 2600);
        }
      }
    } catch (e) {}
  }

  function openDialog(message, opts, withInput) {
    injectStyles();
    opts = opts || {};
    return new Promise(function (resolve) {
      var prevActive = document.activeElement;
      var ov = document.createElement('div');
      ov.id = 'dk-confirm-overlay';
      ov.innerHTML =
        '<div class="dk-confirm-card" role="dialog" aria-modal="true">' +
          '<div class="dk-confirm-title">' +
            '<span style="width:34px;height:34px;border-radius:10px;background:#ecfdf5;border:1px solid rgba(5,150,105,0.18);display:inline-flex;align-items:center;justify-content:center;">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="' + (opts.danger ? '#b91c1c' : '#059669') + '" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + (opts.danger ? ICONS.warning : ICONS.info) + '</svg>' +
            '</span>' + esc(opts.title || (withInput ? 'Bilgi Girişi' : 'Onayınız Gerekiyor')) +
          '</div>' +
          '<p class="dk-confirm-msg">' + esc(message) + '</p>' +
          (withInput ? '<input class="dk-confirm-input" type="text" value="' + esc(opts.defaultValue || '') + '" placeholder="' + esc(opts.placeholder || '') + '">' : '') +
          '<div class="dk-confirm-actions">' +
            '<button type="button" class="dk-btn-ghost" data-dk="no">' + esc(opts.cancelText || 'Vazgeç') + '</button>' +
            '<button type="button" class="dk-btn-main' + (opts.danger ? ' dk-danger' : '') + '" data-dk="yes">' + esc(opts.okText || (withInput ? 'Kaydet' : 'Onayla')) + '</button>' +
          '</div>' +
        '</div>';
      (document.body || document.documentElement).appendChild(ov);
      var input = ov.querySelector('.dk-confirm-input');
      var done = function (val) {
        document.removeEventListener('keydown', onKey, true);
        if (ov.parentNode) ov.parentNode.removeChild(ov);
        try { if (prevActive && prevActive.focus) prevActive.focus(); } catch (e) {}
        resolve(val);
      };
      var yes = function () { done(withInput ? (input ? input.value : '') : true); };
      var no = function () { done(withInput ? null : false); };
      var onKey = function (e) {
        if (e.key === 'Escape') { e.preventDefault(); no(); }
        else if (e.key === 'Enter') { e.preventDefault(); yes(); }
      };
      document.addEventListener('keydown', onKey, true);
      ov.querySelector('[data-dk="yes"]').onclick = yes;
      ov.querySelector('[data-dk="no"]').onclick = no;
      ov.addEventListener('click', function (e) { if (e.target === ov) no(); });
      setTimeout(function () { (input || ov.querySelector('[data-dk="yes"]')).focus(); if (input) input.select(); }, 30);
    });
  }

  function dkConfirm(message, opts) { return openDialog(message, opts, false); }
  function dkPrompt(message, defaultValue, opts) {
    opts = opts || {};
    opts.defaultValue = defaultValue;
    return openDialog(message, opts, true);
  }

  window.dkNotify = dkNotify;
  window.dkConfirm = dkConfirm;
  window.dkPrompt = dkPrompt;
  // Yedek koruma: kalan tüm ham alert() çağrıları modern bildirime dönüşür.
  window.alert = function (msg) { dkNotify(msg, 'warning'); };
})();
