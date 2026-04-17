import { i18n } from "@lingui/core";
import { en, zh } from "make-plural/plurals";

i18n.loadLocaleData({
  en: { plurals: en },
  zh: { plurals: zh },
});

export const locales = {
  en: "English",
  zh: "中文",
};

export const defaultLocale = "en";

export async function dynamicActivate(locale: string) {
  const { messages } = await import(`../locales/${locale}/messages.po`);
  i18n.load(locale, messages);
  i18n.activate(locale);
}
