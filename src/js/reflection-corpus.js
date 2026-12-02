import { frenchReflectionThemes } from "./reflection-corpus-fr.js?v=1";
import { englishReflectionThemes } from "./reflection-corpus-en.js?v=1";
import { spanishReflectionThemes } from "./reflection-corpus-es.js?v=1";
import { italianReflectionThemes } from "./reflection-corpus-it.js?v=1";
import { germanReflectionThemes } from "./reflection-corpus-de.js?v=1";
import { arabicReflectionThemes } from "./reflection-corpus-ar.js?v=1";
import { portugueseReflectionThemes } from "./reflection-corpus-pt.js?v=1";

export const quoteThemes = {
  fr: frenchReflectionThemes,
  en: englishReflectionThemes,
  es: spanishReflectionThemes,
  it: italianReflectionThemes,
  de: germanReflectionThemes,
  ar: arabicReflectionThemes,
  pt: portugueseReflectionThemes
};

const expectedThemeCount = 4;
const expectedFragmentsPerGroup = 40;
const expectedGroupsPerTheme = 3;

for (const [language, themes] of Object.entries(quoteThemes)) {
  if (!Array.isArray(themes) || themes.length !== expectedThemeCount) {
    throw new Error(`Reflection corpus must have four themes for ${language}.`);
  }

  for (const theme of themes) {
    if (!theme || typeof theme.category !== "string" || !Array.isArray(theme.fragments)
      || theme.fragments.length !== expectedGroupsPerTheme) {
      throw new Error(`Reflection theme structure is invalid for ${language}.`);
    }

    for (const group of theme.fragments) {
      if (!Array.isArray(group) || group.length !== expectedFragmentsPerGroup
        || group.some((phrase) => typeof phrase !== "string" || !phrase.trim())
        || new Set(group.map((phrase) => phrase.trim().normalize("NFC").toLocaleLowerCase(language))).size !== expectedFragmentsPerGroup) {
        throw new Error(`Reflection fragments must be 40 unique phrases for ${language}, ${theme.category}.`);
      }
    }
  }
}

export const REFLECTION_CYCLE_DAYS = quoteThemes.en.reduce((total, theme) =>
  total + theme.fragments.reduce((combinations, group) => combinations * group.length, 1), 0);
