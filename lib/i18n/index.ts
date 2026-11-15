import { pt, screenshotCopy as ptScreenshots } from "./pt";
import { en, screenshotCopy as enScreenshots } from "./en";

export { languageTag, isLocale, type Locale } from "./locale";
export const messages = { pt, en };
export const screenshotCopy = { pt: ptScreenshots, en: enScreenshots };
