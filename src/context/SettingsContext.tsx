import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type TKey } from '../i18n/translations';
import { isCurrency, rateOf, type CurrencyCode } from '../i18n/currencies';

export type Lang = 'en' | 'ar';

interface SettingsValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  currency: CurrencyCode;
  setLang: (l: Lang) => void;
  setCurrency: (c: CurrencyCode) => void;
  /** Translate a key, replacing {placeholders}. */
  t: (key: TKey, vars?: Record<string, string | number>) => string;
  /** Format an amount (default stored in USD) in the selected currency. */
  money: (amount: number, from?: string) => string;
  /** Format a YYYY-MM-DD date in the selected language. */
  date: (d: string, opts?: Intl.DateTimeFormatOptions) => string;
}

const SettingsContext = createContext<SettingsValue | null>(null);

const LANG_KEY = 'atp_lang';
const CUR_KEY = 'atp_currency';

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en'));
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem(CUR_KEY);
    return isCurrency(saved) ? saved : 'USD';
  });

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const locale = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value: SettingsValue = {
    lang,
    dir,
    currency,
    setLang(l) {
      localStorage.setItem(LANG_KEY, l);
      setLangState(l);
    },
    setCurrency(c) {
      localStorage.setItem(CUR_KEY, c);
      setCurrencyState(c);
    },
    t(key, vars) {
      let s = translations[lang][key] ?? translations.en[key] ?? key;
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
      return s;
    },
    money(amount, from = 'USD') {
      const converted = (amount / rateOf(from)) * rateOf(currency);
      return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(converted);
    },
    date(d, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
      return new Date(d + 'T00:00:00').toLocaleDateString(locale, opts);
    },
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}
