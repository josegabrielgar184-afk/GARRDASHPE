export const MODO_PRUEBA = false;

export const APP_VERSION = 54;
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.garricraft.garrdash';

export const VIP_DISPONIBLE_PLAYSTORE = false;
export const VIP_DURATION_DAYS = 60;
export const VIP_PRODUCT_ID = 'pase_vip_60dias';
export const VIP_PRICE_USD = 3;
export const VIP_PRICE_PEN = 11.50;
export const VIP_COIN_MULTIPLIER = 1.5;
export const VIP_FREE_ROULETTE_SPINS = 3;

// ============================================================================
// ADMOB MANUAL ID CONFIGURATION
// ============================================================================
// To use your own AdMob IDs, replace the string values in the "else" branches
// (the ones after the colon ":") below. Keep MODO_PRUEBA = false to use them.
//
// File: lib/config.ts
// Lines: 11-27 (the ADMOB_CONFIG block)
//
// Replace each ID after the colon with your real AdMob ID:
//   appId:          Your AdMob App ID (ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX)
//   bannerId:       Your Banner Ad Unit ID (ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX)
//   anuncioTiempoId: Your Interstitial Ad Unit ID (ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX)
//   revivirId:      Your Rewarded Ad Unit ID for "Revive" (ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX)
//   ruletaId:       Your Rewarded Ad Unit ID for "Ruleta" (ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX)
// ============================================================================
export const ADMOB_CONFIG = {
  appId: "ca-app-pub-4019857759287283~3347511713",
  bannerId: "ca-app-pub-4019857759287283/9166507177",
  anuncioTiempoId: "ca-app-pub-4019857759287283/9604799919",
  revivirId: "ca-app-pub-4019857759287283/4624626939",
  ruletaId: "ca-app-pub-4019857759287283/4408022947",
  shopRewardedId: "ca-app-pub-4019857759287283/6308262126",
  fallbackRewardedId: "ca-app-pub-4019857759287283/4624626939",
};

// IDs oficiales de prueba de AdMob (Google documentation).
// Se usan exclusivamente para cuentas de prueba (testAccount: true) para que
// los anuncios reales nunca se sirvan ni generen impresiones inválidas.
export const ADMOB_TEST_CONFIG = {
  appId: "ca-app-pub-3940256099942544~3347511713",
  bannerId: "ca-app-pub-3940256099942544/9214589741",
  anuncioTiempoId: "ca-app-pub-3940256099942544/1033173712",
  revivirId: "ca-app-pub-3940256099942544/5224354917",
  ruletaId: "ca-app-pub-3940256099942544/5224354917",
  shopRewardedId: "ca-app-pub-3940256099942544/5224354917",
  fallbackRewardedId: "ca-app-pub-3940256099942544/5224354917",
};

// Bandera global que el GameProvider activa cuando detecta testAccount: true.
let _isTestAccountMode = false;
export function setTestAdMode(enabled: boolean) { _isTestAccountMode = enabled; }
export function isTestAdMode(): boolean { return _isTestAccountMode; }

function activeAdmobConfig() {
  return _isTestAccountMode ? ADMOB_TEST_CONFIG : ADMOB_CONFIG;
}

export function getRewardedAdId(type: 'ruleta' | 'shop' | 'revivir'): string {
  if (!isProductionEnv()) return '';
  const ids = activeAdmobConfig();
  switch (type) {
    case 'ruleta': return ids.ruletaId;
    case 'shop': return ids.shopRewardedId;
    case 'revivir': return ids.revivirId;
  }
}

export function getFallbackRewardedId(): string {
  return activeAdmobConfig().fallbackRewardedId;
}

export function getBannerAdId(): string {
  return activeAdmobConfig().bannerId;
}

export function getInterstitialAdId(): string {
  return activeAdmobConfig().anuncioTiempoId;
}

function isProductionEnv(): boolean {
  try {
    if (process.env.NODE_ENV === 'production') return true;
    const Capacitor = (typeof window !== 'undefined' ? (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor : undefined);
    const isNative = Capacitor?.isNativePlatform?.() ?? false;
    return isNative && !localStorage.getItem('garrdash_dev_mode');
  } catch { return false; }
}

// Secretos de offerwall ELIMINADOS del cliente: la firma/validacion vive en
// las edge functions ayet-callback / bitlabs-callback (secretos en el servidor).
// Solo se conservan identificadores publicos necesarios para la UI.
export const AYET_STUDIOS_CONFIG = {
  apiKey: 'a07d2e3f-7b1c-4e2d-9f6a-8b5c3d2e1f0a',
  offerwallUrl: 'https://www.ayetstudios.com/offers?apiKey=a07d2e3f-7b1c-4e2d-9f6a-8b5c3d2e1f0a',
};

export const BITLABS_CONFIG = {
  integrationToken: '6d280d69-7c5e-4c8a-aab0-d84c1abe9526',
};

export const URL_OFFERWALL_REAL = '';

export const MIN_CLAIM_COINS = 10000;
export const DIAMOND_CLAIM_KEYS_REQUIRED = 5;
export const CAMPAIGN_KEYS_PER_10_LEVELS = 1;
export const WELCOME_BONUS_COINS = 500;
export const WELCOME_BONUS_KEYS = 1;

export const SPECIAL_LEVELS: Record<number, { theme: string; color: string; message: string }> = {
  4: { theme: 'love', color: '#ef4444', message: '¡4 AÑOS DE AMOR ETERNO!' },
  10: { theme: 'baby', color: '#ffffff', message: '¡GUARDIÁN DEL BEBÉ DE LA SUERTE!' },
  30: { theme: 'baby', color: '#ffffff', message: '¡GUARDIÁN DEL BEBÉ DE LA SUERTE!' },
};

export const TOTAL_CAMPAIGN_LEVELS = 999;

// Recompensa por PRIMERA victoria de cada nivel de campania: 10-25 monedas.
// Se activa/desactiva desde aqui; el pago solo ocurre en primera victoria
// (isFirstClear en completeLevel) y queda persistido en campaignProgress.stars.
export const CAMPAIGN_COIN_REWARD_ENABLED = true;

// Nivel bajo = 10-14, medio = 15-20, alto = 21-25. Maximo 25 por primera victoria.
export function getCampaignCoinReward(level: number): { min: number; max: number } {
  if (!CAMPAIGN_COIN_REWARD_ENABLED) return { min: 0, max: 0 };
  if (level <= 0) level = 1;
  if (level <= 5) return { min: 10, max: 14 };
  if (level <= 15) return { min: 15, max: 20 };
  return { min: 21, max: 25 };
}

export const INTERSTITIAL_COOLDOWN_SECONDS = 300;

export const COINS_PER_USD = 10000;
export const SOLES_PER_USD = 3.80;
export const COINS_PER_SOLES = COINS_PER_USD / SOLES_PER_USD;

export const INACTIVITY_THRESHOLD_DAYS = 7;
export const RETURN_REWARD_COINS = 300;
export const RETURN_REWARD_THRESHOLD_DAYS = 7;
export const NEAR_CLAIM_THRESHOLD = 8000;
export const DIAMOND_CLAIM_COST_POINTS = 10;
export const INFLUENCER_MIN_RUNS = 30;
export const INFLUENCER_MIN_SCORE = 5000;
export const INFLUENCER_MIN_BALANCE = 2000;
export const INFLUENCER_MIN_WITHDRAW = 110;
export const INFLUENCER_RECENT_GAMES = 5;
export const INFLUENCER_RECENT_DAYS = 7;
export const RETURNED_USER_MIN_GAMES = 5;
export const RETURNED_USER_INACTIVE_DAYS = 15;
export const OPERATOR_LUNCH_BREAK_HOURS = 4;
export const RANKING_PAGE_SIZE = 20;
export const IMAGE_MAX_SIZE_KB = 500;

export const CAMPAIGN_KEY_PRICE_CHEAP = 400;
export const CAMPAIGN_KEY_CHEAP_THRESHOLD = 3;
export const CAMPAIGN_KEY_PRICE_EXPENSIVE = 1000;

export function getCampaignKeyPrice(currentKeys: number): number {
  return currentKeys < CAMPAIGN_KEY_CHEAP_THRESHOLD
    ? CAMPAIGN_KEY_PRICE_CHEAP
    : CAMPAIGN_KEY_PRICE_EXPENSIVE;
}

export const MAX_DAILY_EXCHANGES = 50;
export const INACTIVITY_EXPIRY_DAYS = 30;
export const RECENT_ACTIVITY_REQUIRED_DAYS = 7;
export const MAX_EXCHANGES_PER_DEVICE = 1;
