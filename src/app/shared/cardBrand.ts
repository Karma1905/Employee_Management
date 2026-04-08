export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'rupay' | 'unknown';

export interface CardBrandMeta {
  id: CardBrand;
  label: string;
  shortLabel: string;
  chipClass: string;
}

// 4 - Visa
// 51-55, 2221-2720 - Mastercard
// 34, 37 - American Express
// 60, 6521, 6522 - RuPay

const CARD_BRANDS: Record<CardBrand, CardBrandMeta> = {
  visa: {
    id: 'visa',
    label: 'Visa',
    shortLabel: 'VISA',
    chipClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  mastercard: {
    id: 'mastercard',
    label: 'Mastercard',
    shortLabel: 'MC',
    chipClass: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  amex: {
    id: 'amex',
    label: 'American Express',
    shortLabel: 'AMEX',
    chipClass: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  },
  rupay: {
    id: 'rupay',
    label: 'RuPay',
    shortLabel: 'RUPAY',
    chipClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  unknown: {
    id: 'unknown',
    label: 'Unknown card',
    shortLabel: 'CARD',
    chipClass: 'bg-slate-100 text-slate-600 border-slate-200',
  },
};

export function detectCardBrand(cardNumber: string | null | undefined): CardBrand {
  const digits = (cardNumber ?? '').replace(/\D/g, '');

  if (!digits) {
    return 'unknown';
  }

  if (/^4/.test(digits)) {
    return 'visa';
  }

  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(digits)) {
    return 'mastercard';
  }

  if (/^3[47]/.test(digits)) {
    return 'amex';
  }

  if (/^(60|6521|6522)/.test(digits)) {
    return 'rupay';
  }

  return 'unknown';
}

export function getCardBrandMeta(cardNumber: string | null | undefined): CardBrandMeta {
  return CARD_BRANDS[detectCardBrand(cardNumber)];
}
