/* ============================================================================
 * DiyetKalfa — Merkezi Supabase Auth & Veritabanı Yapılandırması
 * ============================================================================ */
(function (global) {
  'use strict';

  var SUPABASE_URL = 'https://ntdipjrdvqyyhqvkkruh.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_QyF3_eEK3tpAVZ7Lxi161g_r1k4KjSB';

  var _client = null;

  function getClient() {
    if (_client) return _client;
    if (global.supabase && typeof global.supabase.createClient === 'function') {
      _client = global.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
      return _client;
    }
    return null;
  }

  function normalizePlanSlug(raw) {
    var s = String(raw || '').toLowerCase().trim();
    if (s === 'kurumsal' || s === 'enterprise') return 'kurumsal';
    if (s === 'profesyonel' || s === 'pro') return 'profesyonel';
    if (s === 'baslangic' || s === 'starter') return 'baslangic';
    return 'ucretsiz';
  }

  /**
   * Profil kaydından efektif planı hesaplar:
   * - role === 'owner' => her zaman 'kurumsal' (12/12 sınırsız)
   * - plan_expires_at doluysa ve geçmişse => güvenli 'ucretsiz' (3/12)
   * - aksi halde profile.plan (normalize edilmiş)
   */
  function resolveEffectivePlan(profile) {
    if (!profile) return 'ucretsiz';
    if (String(profile.role || '').toLowerCase() === 'owner') return 'kurumsal';
    var basePlan = normalizePlanSlug(profile.plan);
    if (basePlan === 'ucretsiz') return 'ucretsiz';
    if (profile.plan_expires_at) {
      var expMs = new Date(profile.plan_expires_at).getTime();
      if (!isNaN(expMs) && expMs <= Date.now()) {
        return 'ucretsiz';
      }
    }
    return basePlan;
  }

  async function getSession() {
    var sb = getClient();
    if (!sb) return null;
    try {
      var res = await sb.auth.getSession();
      return (res && res.data && res.data.session) ? res.data.session : null;
    } catch (e) {
      return null;
    }
  }

  async function getProfile(userId) {
    var sb = getClient();
    if (!sb || !userId) return null;
    try {
      var res = await sb
        .from('profiles')
        .select('id, email, full_name, clinic_name, phone, role, plan, is_vip, plan_expires_at, last_sign_in_at, created_at')
        .eq('id', userId)
        .maybeSingle();
      if (res && !res.error && res.data) return res.data;
      return null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Danışan kişisel verisi İÇERMEYEN anonim kullanım olayı gönderir.
   * İzin verilen event_type değerleri: 'login', 'pdf_export', 'client_saved', 'plan_generated'
   */
  async function logUsageEvent(eventType, meta) {
    var allowed = ['login', 'pdf_export', 'client_saved', 'plan_generated'];
    if (allowed.indexOf(eventType) === -1) return false;
    var sb = getClient();
    if (!sb) return false;
    try {
      var session = await getSession();
      if (!session || !session.user) return false;
      var safeMeta = {};
      if (meta && typeof meta === 'object') {
        ['plan', 'source', 'format', 'module'].forEach(function (k) {
          if (meta[k] !== undefined && meta[k] !== null) {
            safeMeta[k] = String(meta[k]).slice(0, 64);
          }
        });
      }
      var res = await sb.from('usage_events').insert({
        user_id: session.user.id,
        event_type: eventType,
        metadata: safeMeta
      });
      return !(res && res.error);
    } catch (e) {
      return false;
    }
  }

  async function redeemInviteCode(inputCode) {
    var sb = getClient();
    if (!sb) return { ok: false, error: 'Bağlantı servisi hazır değil.' };
    var code = String(inputCode || '').trim().toUpperCase();
    if (!code) return { ok: false, error: 'Lütfen geçerli bir davet veya VIP kodu girin.' };
    try {
      var res = await sb.rpc('redeem_invite_code', { input_code: code });
      if (res.error) {
        return { ok: false, error: res.error.message || 'Kod doğrulanamadı veya süresi dolmuş.' };
      }
      var data = res.data;
      if (data && typeof data === 'object' && data.success === false) {
        return { ok: false, error: data.message || data.error || 'Kod geçersiz.' };
      }
      return { ok: true, data: data };
    } catch (e) {
      return { ok: false, error: 'Kod doğrulama sırasında bir hata oluştu.' };
    }
  }

  async function signOut() {
    var sb = getClient();
    if (!sb) return;
    try {
      await sb.auth.signOut();
    } catch (e) {}
  }

  global.DK_SUPABASE_URL = SUPABASE_URL;
  global.DK_SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;
  global.DKSupabase = {
    url: SUPABASE_URL,
    anonKey: SUPABASE_ANON_KEY,
    getClient: getClient,
    getSession: getSession,
    getProfile: getProfile,
    resolveEffectivePlan: resolveEffectivePlan,
    normalizePlanSlug: normalizePlanSlug,
    logUsageEvent: logUsageEvent,
    redeemInviteCode: redeemInviteCode,
    signOut: signOut
  };
})(window);
