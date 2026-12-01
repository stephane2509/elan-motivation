import {
  applyTranslations,
  DEFAULT_LANGUAGE,
  generateLocalizedQuote,
  getTranslations,
  resolveLanguage
} from "./i18n.js?v=8";

const DAY_MS = 86400000;
const HISTORY_PAGE_SIZE = 8;
const STORAGE_KEYS = {
  favorites: "elan-offline-favorites-v1",
  ritual: "elan-offline-ritual-v1",
  firstUse: "elan-first-use-v1",
  language: "elan-language-v1",
  notificationId: "elan-notification-id-v1",
  notificationTime: "elan-notification-time-v1"
};

function readPreferredLanguage() {
  try {
    const savedLanguage = localStorage.getItem(STORAGE_KEYS.language);
    if (savedLanguage) return resolveLanguage(savedLanguage);
  } catch (error) {
    console.warn("Impossible de lire la langue préférée :", error);
  }
  return DEFAULT_LANGUAGE;
}

let language = readPreferredLanguage();
let labels = getTranslations(language);
const notificationApi = document.querySelector('meta[name="elan-notifications-api"]').content.trim().replace(/\/+$/, "");
let toastTimer;
let shareImageBlob;
let shareImageFile;
let shareImageUrl;

applyTranslations(language);

const phrases = {
  obstacles: [
    "tout te semble flou", "tu avances plus lentement que prévu", "le doute prend beaucoup de place",
    "tu ne vois pas encore le résultat", "tu as besoin de recommencer", "le chemin change sous tes pas",
    "tu te sens un peu perdu", "les choses prennent du temps", "tu as peur de ne pas y arriver",
    "tu dois faire une pause", "tu n'as pas toutes les réponses", "une porte se ferme",
    "tu as l'impression de stagner", "la fatigue se fait sentir", "tu dois demander de l'aide",
    "tu avances sans tout maîtriser", "tu fais face à l'inattendu", "tu as besoin de changer de direction",
    "tu ne peux faire qu'un petit pas", "tu apprends encore", "tes efforts restent discrets",
    "tu as connu un détour", "tu traverses une journée difficile", "tu ne sais pas encore quelle sera la suite",
    "tu as envie de renoncer", "tu as besoin de prendre ton temps", "tu as fait une erreur",
    "tout ne se passe pas comme prévu", "tu dois repartir de zéro", "les progrès semblent minuscules"
  ],
  truths: [
    "tu as le droit de recommencer", "tu n'as pas besoin de tout réussir aujourd'hui",
    "un détour fait aussi partie du chemin", "tu peux avancer sans avoir toutes les réponses",
    "ta valeur ne dépend pas de ta productivité", "le repos fait partie du progrès",
    "tu as déjà traversé des moments difficiles", "un petit pas reste un vrai pas",
    "tu peux apprendre en chemin", "tu mérites de la patience et de la douceur",
    "tu n'as pas à tout porter seul", "tu peux changer d'avis et choisir un autre chemin",
    "les débuts imparfaits comptent aussi", "ton rythme t'appartient", "demander de l'aide est une force",
    "tu peux essayer encore demain", "tu as le droit de faire une pause",
    "chaque effort sincère a sa place", "tu n'as pas besoin de te comparer",
    "tu peux être fier du chemin parcouru", "l'incertitude n'efface pas tes capacités",
    "tu peux faire de ton mieux sans tout contrôler", "une journée difficile ne définit pas ton avenir",
    "tu avances même lorsque tu ne le remarques pas", "tu peux prendre soin de toi sans culpabiliser",
    "tu es autorisé à apprendre à ton rythme", "tu peux repartir de là où tu es",
    "tes petits progrès méritent d'être célébrés", "tu peux demander du soutien",
    "tu as le droit de construire une vie qui te ressemble"
  ],
  smallActions: [
    "fais le prochain pas", "demandes de l'aide", "recommences autrement", "acceptes de ne pas tout savoir",
    "poses une limite", "te reposes sans culpabiliser", "célèbres un petit progrès", "changes d'avis",
    "avances malgré le doute", "te parles avec bienveillance", "essaies encore", "écoutes ton intuition",
    "prends soin de toi", "commences sans attendre d'être parfait", "choisis ce qui te fait du bien",
    "te donnes une nouvelle chance", "fais une chose à la fois", "t'accordes le droit d'apprendre",
    "dis non à ce qui t'épuise", "laisses du temps à tes projets", "reconnais tes efforts",
    "fais confiance au prochain pas", "accueilles ce que tu ressens", "te concentres sur aujourd'hui",
    "découvres une autre possibilité", "gardes de la place pour le repos",
    "fais un pas vers ce qui compte", "commences là où tu es", "restes fidèle à tes valeurs",
    "acceptes le soutien qu'on te propose"
  ],
  perfections: [
    "tout réussir du premier coup", "tout comprendre avant de commencer", "tout changer d'un seul coup",
    "être prêt à cent pour cent", "aller aussi vite que les autres", "connaître déjà toute la suite",
    "faire plaisir à tout le monde", "rester fidèle au même plan toute ta vie", "tout porter sans aide",
    "être productif chaque jour", "faire chaque chose sans erreur", "avoir confiance en permanence",
    "savoir exactement où tu vas", "être fort à chaque instant", "tout contrôler",
    "avoir déjà toutes les réponses", "douter de toi en permanence", "tout faire seul",
    "transformer chaque jour en victoire", "avancer sans jamais t'arrêter",
    "avoir un plan parfait", "tout régler aujourd'hui", "être compris par tout le monde",
    "te sentir prêt avant d'agir", "faire chaque choix parfaitement",
    "être la meilleure version de toi-même à chaque instant", "tout prévoir", "toujours choisir la bonne direction"
  ],
  progress: [
    "un pas sincère vaut mieux qu'un plan parfait", "tu peux commencer avec ce que tu as",
    "chaque essai t'apprend quelque chose", "tu peux apprendre en avançant",
    "un nouveau départ reste possible", "un peu de courage suffit pour commencer",
    "tu peux faire une chose à la fois", "la constance se construit doucement",
    "tu as déjà en toi de quoi faire le prochain pas", "tu peux avancer à ta manière",
    "la confiance grandit avec l'expérience", "tu peux demander un coup de main",
    "le progrès compte plus que la perfection", "tu peux commencer petit",
    "tu n'as pas à tout faire aujourd'hui", "tes efforts finissent par s'additionner",
    "ta prochaine étape peut être toute simple", "tu peux réessayer autrement",
    "une pause peut t'aider à repartir", "tu mérites d'être fier de toi",
    "le bon moment peut commencer maintenant", "tu peux choisir un chemin différent",
    "chaque journée t'offre une nouvelle possibilité", "tu as le droit d'évoluer à ton rythme",
    "tu es capable de trouver une autre façon", "tu peux faire confiance à ton apprentissage",
    "un petit commencement peut ouvrir une grande voie", "ton chemin n'a pas besoin de ressembler à celui des autres"
  ],
  moments: [
    "pas", "choix", "geste", "effort", "jour", "minute", "question", "page", "tentative",
    "respiration", "recommencement", "promesse", "décision", "victoire", "silence", "élan",
    "progrès", "pause", "idée", "rencontre", "habitude", "limite", "parole", "action",
    "détour", "départ", "création", "rêve", "essai", "matin"
  ],
  destinations: [
    "une vie qui te ressemble", "la confiance que tu construis", "un quotidien plus serein",
    "tes rêves les plus sincères", "une version plus libre de toi", "la paix que tu recherches",
    "un objectif qui compte pour toi", "tes envies profondes", "un avenir plus lumineux",
    "une relation plus douce avec toi-même", "la personne que tu deviens", "un nouveau possible",
    "un équilibre qui te convient", "la joie des choses simples", "la direction de ton choix",
    "une force que tu ne soupçonnais pas", "un projet qui te tient à cœur",
    "plus de clarté", "un peu plus de liberté", "tes propres repères",
    "un début qui n'appartient qu'à toi", "une sérénité durable", "un rêve devenu concret",
    "un chemin plus fidèle à tes valeurs", "la vie que tu as envie de créer",
    "un endroit où tu te sens à ta place", "une confiance plus solide", "tes prochaines découvertes",
    "une nouvelle façon d'avancer", "un lendemain que tu choisis"
  ],
  outcomes: [
    "la confiance se construit", "les projets prennent vie", "tu découvres ta propre force",
    "l'habitude devient plus facile", "tu te rapproches de ce qui compte",
    "une nouvelle possibilité apparaît", "tu apprends à te faire confiance",
    "la peur perd un peu de sa place", "tes efforts commencent à s'additionner",
    "tu retrouves le goût d'essayer", "les idées deviennent des actions",
    "tu crées un chemin qui te ressemble", "le mouvement remplace l'attente",
    "tu découvres une autre façon de faire", "tu avances vers tes envies",
    "tu donnes une chance à tes projets", "tu apprends à mieux te connaître",
    "la prochaine étape devient plus claire", "le changement commence à prendre forme",
    "tu te rapproches de ton objectif", "tu fais de la place pour le nouveau",
    "tu transformes l'intention en expérience", "tu construis quelque chose de solide",
    "tu avances avec plus de douceur", "tu ouvres une porte inattendue",
    "tu retrouves confiance en ton chemin", "tu fais grandir ce qui compte",
    "une idée trouve enfin sa place", "tu te donnes la possibilité de réussir",
    "demain devient un peu plus ouvert"
  ],
  permissions: [
    "prendre ton temps", "recommencer autrement", "ne pas tout savoir",
    "dire non quand tu en as besoin", "faire une pause", "demander de l'aide",
    "changer d'avis", "avancer sans te comparer", "apprendre en chemin",
    "commencer petit", "t'écouter vraiment", "te reposer aujourd'hui",
    "faire simplement de ton mieux", "choisir un autre chemin", "ne pas avoir toutes les réponses",
    "te donner une nouvelle chance", "être fier de tes efforts", "évoluer à ton rythme",
    "laisser certaines choses attendre", "accueillir tes émotions", "faire un pas après l'autre",
    "ne pas être disponible pour tout le monde", "te concentrer sur une seule chose",
    "prendre soin de toi", "rester débutant", "faire les choses imparfaitement",
    "revenir à ce qui compte", "célébrer une petite victoire", "te laisser surprendre",
    "construire une vie à ton image"
  ],
  pressures: [
    "porter le monde entier", "te justifier auprès de tout le monde", "te comparer aux autres",
    "avoir déjà tout compris", "te reprocher d'être fatigué", "tout réussir du premier coup",
    "connaître la suite à l'avance", "demander la permission d'exister", "tout régler en une journée",
    "cacher ce que tu ressens", "aller plus vite que ton propre rythme",
    "attendre que tout soit parfait", "faire semblant d'aller bien", "tout faire seul",
    "renoncer à ce qui te rend heureux", "t'oublier pour satisfaire chacun",
    "avoir une réponse immédiate", "te sentir prêt à chaque instant",
    "effacer les erreurs du passé", "prouver ta valeur", "être fort sans interruption",
    "contrôler ce qui ne dépend pas de toi", "transformer chaque pause en culpabilité",
    "avoir toujours raison", "suivre un chemin qui n'est pas le tien",
    "mériter le droit de te reposer", "te mesurer à une autre histoire",
    "tout accomplir avant ce soir", "faire taire tes besoins", "te demander l'impossible"
  ],
  qualities: [
    "confiance", "patience", "force", "douceur", "détermination", "curiosité",
    "résilience", "audace", "sérénité", "créativité", "discipline", "présence",
    "connaissance de toi", "capacité à recommencer", "voix intérieure", "lumière intérieure",
    "bienveillance", "persévérance", "liberté", "intuition", "volonté d'apprendre",
    "considération pour toi-même", "capacité à demander de l'aide", "écoute de toi",
    "joie de découvrir", "motivation", "confiance en toi", "force tranquille",
    "capacité à choisir", "vitalité nouvelle"
  ],
  tinySteps: [
    "petit pas", "moment de calme", "choix courageux", "effort sincère", "mot gentil",
    "non respectueux", "essai imparfait", "début modeste", "geste de confiance",
    "instant de repos", "appel à un proche", "premier mouvement", "pas vers l'inconnu",
    "retour à toi", "rêve partagé", "instant de présence", "nouveau départ",
    "progrès discret", "soutien reçu", "temps de réflexion", "acte de patience",
    "élan de curiosité", "choix fidèle à tes valeurs", "moment de gratitude",
    "début de réponse", "geste de douceur", "pas en avant", "essai de plus",
    "instant pour respirer", "projet commencé"
  ],
  results: [
    "changer ta journée", "te rapprocher de ton objectif", "ouvrir un chemin",
    "retrouver confiance", "faire naître une habitude", "apaiser ton esprit",
    "découvrir une nouvelle force", "commencer quelque chose de beau",
    "faire exister une idée", "te sentir à ta place", "repartir avec douceur",
    "transformer une intention en action", "créer un peu d'espace",
    "retrouver ton élan", "te rappeler ce qui compte", "faire grandir l'espoir",
    "bâtir quelque chose de durable", "trouver une autre possibilité",
    "te rapprocher de tes envies", "apprendre quelque chose sur toi",
    "faire un pas vers la sérénité", "donner vie à un projet", "éclaircir la suite",
    "changer ta façon de voir", "accueillir un nouveau départ",
    "faire de la place pour le repos", "renouer avec ta curiosité",
    "te rapprocher d'une vie qui te ressemble", "croire à nouveau en tes idées",
    "faire évoluer les choses"
  ],
  beginnings: [
    "tu doutes de toi", "la journée commence doucement", "tu dois choisir une direction",
    "tu as peur de te tromper", "tu découvres quelque chose de nouveau",
    "tu as besoin de souffler", "tu fais un premier essai", "tu ne sais pas encore",
    "tu avances sans certitude", "tu fais face à un changement", "tu prends une décision",
    "tu choisis de recommencer", "tu as envie de tout arrêter", "tu apprends à dire non",
    "tu as besoin de demander de l'aide", "tu te compares aux autres",
    "tu fais une place au repos", "tu te lances dans l'inconnu",
    "tu ne vois pas encore le résultat", "tu prends soin de toi",
    "tu découvres tes limites", "tu fais les choses à ta manière",
    "tu as une idée qui te tient à cœur", "tu dois avancer pas à pas",
    "tu choisis ce qui compte", "tu fais de ton mieux", "tu apprends à te connaître",
    "tu t'accordes une nouvelle chance", "tu fais un pas vers le changement",
    "tu célèbres un petit progrès"
  ]
};

const quotePatterns = [
  { category: "Courage", slots: ["obstacles", "truths", "outcomes"], compose: ([obstacle, truth, outcome]) => `Même lorsque ${obstacle}, rappelle-toi : ${truth}. Ainsi, ${outcome}.` },
  { category: "Confiance", slots: ["perfections", "progress", "outcomes"], compose: ([perfection, progress, outcome]) => `Tu n'as pas à ${perfection} ; ${progress}. ${capitalize(outcome)}.` },
  { category: "Patience", slots: ["moments", "destinations", "truths"], compose: ([moment, destination, truth]) => `Chaque ${moment} compte et te fait avancer vers ${destination}. ${capitalize(truth)}.` },
  { category: "Élan", slots: ["permissions", "outcomes", "truths"], compose: ([permission, outcome, truth]) => `Aujourd'hui, tu peux ${permission}. Ainsi, ${outcome}. ${capitalize(truth)}.` },
  { category: "Sérénité", slots: ["permissions", "pressures", "truths"], compose: ([permission, pressure, truth]) => `Tu peux ${permission} sans ${pressure}. ${capitalize(truth)}.` },
  { category: "Courage", slots: ["permissions", "obstacles", "truths"], compose: ([permission, obstacle, truth]) => `Parfois, ${permission} est déjà une victoire, même lorsque ${obstacle}. ${capitalize(truth)}.` },
  { category: "Confiance", slots: ["qualities", "smallActions", "outcomes"], compose: ([quality, action, outcome]) => `Ta ${quality} grandit chaque fois que tu ${action}. ${capitalize(outcome)}.` },
  { category: "Patience", slots: ["obstacles", "permissions", "truths"], compose: ([obstacle, permission, truth]) => `Même les jours où ${obstacle}, tu peux ${permission}. ${capitalize(truth)}.` },
  { category: "Élan", slots: ["tinySteps", "results", "outcomes"], compose: ([step, result, outcome]) => `Un ${step} suffit parfois à ${result}. ${capitalize(outcome)}.` },
  { category: "Sérénité", slots: ["permissions", "outcomes", "pressures"], compose: ([permission, outcome, pressure]) => `Offre-toi le droit ${withDe(permission)} : ${outcome}. Tu n'as pas à ${pressure}.` },
  { category: "Courage", slots: ["permissions", "obstacles", "outcomes"], compose: ([permission, obstacle, outcome]) => `Tu peux ${permission} aujourd'hui, même si ${obstacle}. Ainsi, ${outcome}.` },
  { category: "Confiance", slots: ["beginnings", "truths", "outcomes"], compose: ([beginning, truth, outcome]) => `Quand ${beginning}, rappelle-toi : ${truth}. Ainsi, ${outcome}.` }
];

const today = startOfDay(new Date());
const todayKey = toDateKey(today);
const firstUseDate = readFirstUseDate();
let selectedDate = today;
let historyPage = 0;
let favoriteDates = readFavoriteDates();
let deferredInstallPrompt = null;

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function fromDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function storedDate(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const date = fromDateKey(key);
  return toDateKey(date) === key ? date : null;
}

function dayNumber(date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

function compareDays(left, right) {
  return dayNumber(left) - dayNumber(right);
}

function capitalize(text) {
  return text.charAt(0).toLocaleUpperCase("fr-FR") + text.slice(1);
}

function withDe(phrase) {
  return /^[aeiouyàâäéèêëîïôöùûü]/i.test(phrase) ? "d'" + phrase : "de " + phrase;
}

function generateQuote(date) {
  const day = dayNumber(date);
  const patternIndex = ((day % quotePatterns.length) + quotePatterns.length) % quotePatterns.length;
  const pattern = quotePatterns[patternIndex];
  let variant = Math.floor(day / quotePatterns.length);
  const selectedPhrases = pattern.slots.map((slot) => {
    const options = phrases[slot];
    const phrase = options[variant % options.length];
    variant = Math.floor(variant / options.length);
    return phrase;
  });

  return {
    dateKey: toDateKey(date),
    category: pattern.category,
    text: pattern.compose(selectedPhrases),
    author: "Un rappel d'Élan"
  };
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat(language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function quoteFor(date) {
  return generateLocalizedQuote(date, language);
}

function readFirstUseDate() {
  try {
    const savedDate = storedDate(localStorage.getItem(STORAGE_KEYS.firstUse));
    if (savedDate && compareDays(savedDate, today) <= 0) return savedDate;

    const legacyFavorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]");
    const previousDates = Array.isArray(legacyFavorites)
      ? legacyFavorites.map(storedDate).filter((date) => date && compareDays(date, today) <= 0)
      : [];
    const previousRitual = storedDate(localStorage.getItem(STORAGE_KEYS.ritual));
    if (previousRitual && compareDays(previousRitual, today) <= 0) previousDates.push(previousRitual);

    const earliestDate = previousDates.sort(compareDays)[0] || today;
    localStorage.setItem(STORAGE_KEYS.firstUse, toDateKey(earliestDate));
    return earliestDate;
  } catch (error) {
    showToast(labels.toastHistorySaveError);
    return today;
  }
}

function readFavoriteDates() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]");
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.filter((key) => {
      const date = storedDate(key);
      return date && compareDays(date, today) <= 0 && compareDays(date, firstUseDate) >= 0;
    }))];
  } catch (error) {
    showToast(labels.toastStorageUnavailable);
    return [];
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("translate-y-3", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.add("translate-y-3", "opacity-0");
    toast.classList.remove("translate-y-0", "opacity-100");
  }, 2400);
}

function persistFavorites() {
  try {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteDates));
    return true;
  } catch (error) {
    showToast(labels.toastFavoritesSaveError);
    return false;
  }
}

function updateFavoriteButton(quote) {
  const button = document.getElementById("favorite-quote");
  const isSaved = favoriteDates.includes(quote.dateKey);
  button.textContent = isSaved ? labels.favoriteSaved : labels.favoriteSave;
  button.setAttribute("aria-pressed", String(isSaved));
  button.classList.toggle("border-lime", isSaved);
  button.classList.toggle("text-lime", isSaved);
}

function renderSelectedQuote() {
  const isToday = toDateKey(selectedDate) === todayKey;
  const quote = quoteFor(selectedDate);
  const dateElement = document.getElementById("quote-date");
  const quoteText = document.getElementById("quote-text");
  document.getElementById("quote-heading").textContent = isToday ? labels.quoteToday : labels.quotePast;
  dateElement.textContent = formatLongDate(selectedDate);
  dateElement.dateTime = quote.dateKey;
  const categoryElement = document.getElementById("quote-category");
  categoryElement.replaceChildren(...quote.category.split(" · ").map((category) => {
    const tag = document.createElement("span");
    tag.className = "max-w-full break-words rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold leading-5 text-white/75";
    tag.textContent = category;
    return tag;
  }));
  quoteText.textContent = quote.text;
  quoteText.classList.remove("quote-enter");
  void quoteText.offsetWidth;
  quoteText.classList.add("quote-enter");
  document.getElementById("quote-author").textContent = language === "ar" ? labels.quoteAuthor : "— " + labels.quoteAuthor;
  document.getElementById("quote-status").textContent = isToday ? labels.quoteStatusToday : labels.quoteStatusPast;
  document.getElementById("daily-ritual").classList.toggle("hidden", !isToday);
  updateFavoriteButton(quote);
  updateDateNavigation();
}

function updateDateNavigation() {
  const isToday = toDateKey(selectedDate) === todayKey;
  const isFirstDay = compareDays(selectedDate, firstUseDate) <= 0;
  document.getElementById("date-navigation").classList.toggle("hidden", isToday);
  document.getElementById("previous-day").classList.toggle("hidden", isFirstDay);
  document.getElementById("next-day").disabled = isToday;
  document.getElementById("back-today").classList.toggle("hidden", isToday);
}

function selectDate(date) {
  const candidate = startOfDay(date);
  if (compareDays(candidate, today) > 0) {
    showToast(labels.toastLatestDate);
    return;
  }
  if (compareDays(candidate, firstUseDate) < 0) {
    showToast(labels.toastHistoryStart);
    return;
  }
  selectedDate = candidate;
  renderSelectedQuote();
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  document.getElementById("citation").scrollIntoView({ behavior, block: "start" });
}

function historyCard(date) {
  const quote = quoteFor(date);
  const card = document.createElement("article");
  card.className = "journal-page flex flex-col justify-between gap-5 rounded-2xl border border-ink/5 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:p-6";

  const details = document.createElement("div");
  const dateLabel = document.createElement("p");
  dateLabel.className = "text-[10px] font-extrabold uppercase tracking-[0.14em] text-moss";
  dateLabel.textContent = formatLongDate(date);
  const text = document.createElement("p");
  text.className = "mt-2 max-w-2xl font-serif text-lg italic leading-snug text-ink";
  text.textContent = labels.quoteOpen + quote.text + labels.quoteClose;
  details.append(dateLabel, text);

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.dataset.date = quote.dateKey;
  openButton.className = "shrink-0 self-start rounded-full border border-ink/10 px-4 py-2.5 text-xs font-bold text-ink transition hover:border-moss hover:text-moss sm:self-auto";
  openButton.textContent = labels.readAgain;
  openButton.setAttribute("aria-label", labels.historyOpenLabel.replace("{date}", formatLongDate(date)));
  card.append(details, openButton);
  return card;
}

function renderHistory() {
  const list = document.getElementById("history-list");
  const cards = [];
  let oldestShown = null;
  for (let offset = 1 + historyPage * HISTORY_PAGE_SIZE; offset <= (historyPage + 1) * HISTORY_PAGE_SIZE; offset += 1) {
    const date = new Date(today);
    date.setDate(date.getDate() - offset);
    if (compareDays(date, firstUseDate) < 0) break;
    cards.push(historyCard(date));
    oldestShown = date;
  }
  list.replaceChildren(...cards);
  document.getElementById("empty-history").classList.toggle("hidden", historyPage !== 0 || cards.length > 0);
  document.getElementById("load-older").classList.toggle("hidden", !oldestShown || compareDays(oldestShown, firstUseDate) <= 0);
}

function favoriteCard(date) {
  const quote = quoteFor(date);
  const card = document.createElement("article");
  card.className = "flex min-h-[220px] flex-col justify-between rounded-3xl border border-ink/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg";
  const dateLabel = document.createElement("p");
  dateLabel.className = "text-[10px] font-extrabold uppercase tracking-[0.14em] text-moss";
  dateLabel.textContent = formatLongDate(date);
  const text = document.createElement("blockquote");
  text.className = "mt-6 font-serif text-xl italic leading-snug text-ink";
  text.textContent = labels.quoteOpen + quote.text + labels.quoteClose;
  const actions = document.createElement("div");
  actions.className = "mt-5 flex items-center justify-between gap-3";
  const category = document.createElement("span");
  category.className = "text-xs font-semibold text-muted";
  category.textContent = quote.category;
  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.dataset.date = quote.dateKey;
  openButton.className = "rounded-full px-3 py-2 text-xs font-bold text-moss transition hover:bg-[#edf1e9]";
  openButton.textContent = labels.readAgain + " ↗";
  actions.append(category, openButton);
  card.append(dateLabel, text, actions);
  return card;
}

function renderFavorites() {
  const list = document.getElementById("favorites-list");
  const dates = favoriteDates
    .map(fromDateKey)
    .sort((left, right) => compareDays(right, left));
  if (dates.length) {
    list.replaceChildren(...dates.map(favoriteCard));
  } else {
    const empty = document.createElement("p");
    empty.className = "col-span-full rounded-2xl border border-dashed border-ink/15 bg-white/70 px-6 py-8 text-sm text-muted";
    empty.textContent = labels.favoritesEmpty;
    list.replaceChildren(empty);
  }
  let countLabel = dates.length === 1 ? labels.favoriteCountOne : labels.favoriteCountMany;
  if (language === "ar") {
    const pluralCategory = new Intl.PluralRules(language).select(dates.length);
    countLabel = {
      zero: labels.favoriteCountZero,
      one: labels.favoriteCountOne,
      two: labels.favoriteCountTwo,
      few: labels.favoriteCountFew,
      many: labels.favoriteCountMany,
      other: labels.favoriteCountOther
    }[pluralCategory];
  }
  document.getElementById("favorite-count").textContent =
    `${new Intl.NumberFormat(language).format(dates.length)} ${countLabel}`;
}

function toggleFavorite() {
  const quoteDate = toDateKey(selectedDate);
  const alreadySaved = favoriteDates.includes(quoteDate);
  favoriteDates = alreadySaved
    ? favoriteDates.filter((date) => date !== quoteDate)
    : [...favoriteDates, quoteDate];
  if (!persistFavorites()) {
    favoriteDates = alreadySaved ? [...favoriteDates, quoteDate] : favoriteDates.filter((date) => date !== quoteDate);
    return;
  }
  updateFavoriteButton(quoteFor(selectedDate));
  renderFavorites();
  showToast(alreadySaved ? labels.toastFavoriteRemoved : labels.toastFavoriteAdded);
}

function quoteToShare(quote) {
  return `${labels.quoteOpen}${quote.text}${labels.quoteClose} — ${quote.author} (${formatLongDate(selectedDate)})`;
}

async function copyQuote() {
  const text = quoteToShare(quoteFor(selectedDate));
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error("Clipboard API unavailable");
    }
    showToast(labels.toastCopied);
  } catch (error) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.className = "fixed left-[-9999px] top-0";
    document.body.append(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (copyError) {
      console.warn("La copie de secours a échoué :", copyError);
    } finally {
      textarea.remove();
    }
    showToast(copied ? labels.toastCopied : labels.toastCopyUnavailable);
  }
}

async function shareQuote() {
  const quote = quoteFor(selectedDate);
  const triggerButton = document.getElementById("share-quote");
  triggerButton.disabled = true;
  try {
    shareImageBlob = await createShareCard(quote);
    shareImageFile = new File([shareImageBlob], `elan-thought-${quote.dateKey}.png`, { type: "image/png" });
    let canShareImage = false;
    if (typeof navigator.share === "function" && typeof navigator.canShare === "function") {
      try {
        canShareImage = navigator.canShare({ files: [shareImageFile] });
      } catch (error) {
        console.warn("La vérification du partage d'image a échoué :", error);
      }
    }
    const preview = document.getElementById("share-image-preview");
    preview.alt = labels.shareCardAlt;
    if (shareImageUrl) URL.revokeObjectURL(shareImageUrl);
    shareImageUrl = URL.createObjectURL(shareImageBlob);
    preview.src = shareImageUrl;
    document.getElementById("share-image").classList.toggle("hidden", !canShareImage);
    document.getElementById("share-image-status").textContent =
      canShareImage ? "" : labels.shareImageFallback;
    document.getElementById("share-dialog").showModal();
  } catch (error) {
    console.error("Impossible de préparer la carte à partager :", error);
    showToast(labels.toastShareError);
  } finally {
    triggerButton.disabled = false;
  }
}

function wrapShareText(context, text, maxWidth) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/u)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

async function createShareCard(quote) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable");

  const background = context.createLinearGradient(0, 0, 1080, 1350);
  background.addColorStop(0, "#1b342e");
  background.addColorStop(0.55, "#24453a");
  background.addColorStop(1, "#142b25");
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const glow = context.createRadialGradient(860, 290, 15, 860, 290, 600);
  glow.addColorStop(0, "rgba(255, 200, 107, 0.22)");
  glow.addColorStop(1, "rgba(255, 200, 107, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = "rgba(255, 255, 255, 0.08)";
  context.lineWidth = 2;
  context.beginPath();
  context.arc(1030, 305, 230, 0.65, 4.8);
  context.stroke();
  context.beginPath();
  context.arc(1030, 305, 270, 0.65, 4.8);
  context.stroke();

  context.fillStyle = "#ffc86b";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.direction = language === "ar" ? "rtl" : "ltr";
  context.font = "700 43px Georgia, 'Times New Roman', serif";
  context.fillText("élan.", 540, 142);
  context.fillStyle = "rgba(255, 248, 241, 0.72)";
  context.font = "600 21px 'Segoe UI', Arial, sans-serif";
  context.fillText(toDateKey(selectedDate) === todayKey ? labels.quoteToday : labels.quotePast, 540, 258);
  context.fillStyle = "rgba(255, 248, 241, 0.56)";
  context.font = "400 24px 'Segoe UI', Arial, sans-serif";
  context.fillText(formatLongDate(selectedDate), 540, 304);

  context.fillStyle = "rgba(255, 200, 107, 0.88)";
  context.font = "400 120px Georgia, 'Times New Roman', serif";
  context.fillText(labels.quoteOpen.trim() || "“", 540, 425);

  let fontSize = 58;
  let quoteLines;
  let lineHeight;
  do {
    context.font = `italic ${fontSize}px Georgia, 'Times New Roman', serif`;
    quoteLines = wrapShareText(context, quote.text, 830);
    lineHeight = fontSize * 1.38;
    if (quoteLines.length * lineHeight <= 485 || fontSize <= 38) break;
    fontSize -= 2;
  } while (fontSize >= 38);

  context.fillStyle = "#fff8f1";
  context.font = `italic ${fontSize}px Georgia, 'Times New Roman', serif`;
  const quoteStart = 495 + (485 - quoteLines.length * lineHeight) / 2 + lineHeight / 2;
  quoteLines.forEach((line, index) => {
    context.fillText(line, 540, quoteStart + index * lineHeight, 850);
  });

  context.fillStyle = "rgba(255, 200, 107, 0.9)";
  context.font = "600 24px 'Segoe UI', Arial, sans-serif";
  const categoryLines = wrapShareText(context, quote.category, 850);
  categoryLines.slice(0, 2).forEach((line, index) => {
    context.fillText(line, 540, 1055 + index * 34);
  });

  context.fillStyle = "#ffc86b";
  context.font = "700 25px 'Segoe UI', Arial, sans-serif";
  context.fillText(quote.author, 540, 1160);

  context.strokeStyle = "rgba(255, 255, 255, 0.2)";
  context.beginPath();
  context.moveTo(420, 1220);
  context.lineTo(660, 1220);
  context.stroke();
  context.fillStyle = "rgba(255, 248, 241, 0.58)";
  context.font = "500 20px 'Segoe UI', Arial, sans-serif";
  context.fillText(labels.shareCardFooter, 540, 1270);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The browser could not export the share card"));
    }, "image/png");
  });
}

async function shareQuoteImage() {
  if (!shareImageFile) {
    showToast(labels.toastShareError);
    return;
  }
  try {
    await navigator.share({
      title: labels.headerCta + " — Élan",
      text: quoteToShare(quoteFor(selectedDate)),
      files: [shareImageFile]
    });
    document.getElementById("share-dialog").close();
  } catch (error) {
    if (error.name !== "AbortError") showToast(labels.toastShareError);
  }
}

function downloadShareImage() {
  if (!shareImageBlob || !shareImageFile) {
    showToast(labels.toastShareError);
    return;
  }
  try {
    const url = URL.createObjectURL(shareImageBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = shareImageFile.name;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(labels.toastImageDownloaded);
  } catch (error) {
    console.error("Impossible de télécharger la carte à partager :", error);
    showToast(labels.toastShareError);
  }
}

function updateRitualButton() {
  const button = document.getElementById("ritual-button");
  const ritual = document.getElementById("daily-ritual");
  const icon = document.getElementById("ritual-icon");
  const label = document.getElementById("ritual-label");
  const feedback = document.getElementById("ritual-feedback");
  let completed = false;
  try {
    completed = localStorage.getItem(STORAGE_KEYS.ritual) === todayKey;
  } catch (error) {
    showToast(labels.toastStorageUnavailable);
  }
  button.setAttribute("aria-pressed", String(completed));
  button.classList.toggle("ritual-button-done", completed);
  ritual.classList.toggle("ritual-complete", completed);
  icon.textContent = completed ? "✓" : "○";
  label.textContent = (completed ? labels.ritualDone : labels.ritualButton).replace(/^[✓○]\s*/, "");
  feedback.textContent = completed ? labels.ritualDoneDescription : "";
  feedback.classList.toggle("hidden", !completed);
}

function toggleRitual() {
  const button = document.getElementById("ritual-button");
  let completed;
  try {
    completed = localStorage.getItem(STORAGE_KEYS.ritual) !== todayKey;
    if (completed) {
      localStorage.setItem(STORAGE_KEYS.ritual, todayKey);
    } else {
      localStorage.removeItem(STORAGE_KEYS.ritual);
    }
  } catch (error) {
    showToast(labels.toastRitualSaveError);
    return;
  }
  updateRitualButton();
  showToast(completed ? labels.toastRitualDone : labels.toastRitualUnchecked);
  if (completed && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ritual = document.getElementById("daily-ritual");
    const icon = document.getElementById("ritual-icon");
    ritual.classList.remove("ritual-celebrate");
    icon.classList.remove("ritual-icon-pop");
    void ritual.offsetWidth;
    ritual.classList.add("ritual-celebrate");
    icon.classList.add("ritual-icon-pop");
    window.setTimeout(() => {
      ritual.classList.remove("ritual-celebrate");
      icon.classList.remove("ritual-icon-pop");
    }, 900);
  }
}

const notificationPanel = document.getElementById("notification-panel");
const notificationTimeInput = document.getElementById("notification-time");
const notificationEnableButton = document.getElementById("notification-enable");
const notificationDisableButton = document.getElementById("notification-disable");
const notificationStatus = document.getElementById("notification-status");

function setNotificationStatus(message) {
  notificationStatus.textContent = message;
}

function setNotificationEnabled(enabled) {
  notificationEnableButton.classList.toggle("hidden", enabled);
  notificationDisableButton.classList.toggle("hidden", !enabled);
}

function isStandaloneApp() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function isAppleMobileDevice() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function createNotificationId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function decodeApplicationServerKey(key) {
  const padded = key.replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(padded + "=".repeat((4 - padded.length % 4) % 4));
  return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}

function notificationTimeMessage(key) {
  return labels[key].replace("{time}", notificationTimeInput.value);
}

async function getNotificationConfig() {
  const response = await fetch(`${notificationApi}/api/v1/config`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
    credentials: "omit"
  });
  if (!response.ok) throw new Error("Notification service configuration unavailable");
  const config = await response.json();
  if (typeof config.applicationServerKey !== "string" || !config.applicationServerKey) {
    throw new Error("Notification service has no VAPID public key");
  }
  return config;
}

async function saveNotificationSubscription(subscription) {
  let subscriptionId = localStorage.getItem(STORAGE_KEYS.notificationId);
  if (!subscriptionId) {
    subscriptionId = createNotificationId();
    localStorage.setItem(STORAGE_KEYS.notificationId, subscriptionId);
  }

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const response = await fetch(`${notificationApi}/api/v1/subscriptions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    credentials: "omit",
    body: JSON.stringify({
      id: subscriptionId,
      subscription: subscription.toJSON(),
      time: notificationTimeInput.value,
      timeZone,
      language
    })
  });
  if (!response.ok) throw new Error("Notification subscription could not be saved");
  localStorage.setItem(STORAGE_KEYS.notificationTime, notificationTimeInput.value);
  return subscriptionId;
}

async function subscribeToDailyThought() {
  if (!notificationApi) {
    setNotificationStatus(labels.notificationsNotReady);
    return;
  }
  if (!("Notification" in window) || !("PushManager" in window) || !("serviceWorker" in navigator)) {
    setNotificationStatus(labels.notificationsUnsupported);
    return;
  }
  if (isAppleMobileDevice() && !isStandaloneApp()) {
    setNotificationStatus(labels.notificationsInstallFirst);
    return;
  }
  if (!notificationTimeInput.value || !/^\d{2}:\d{2}$/.test(notificationTimeInput.value)) {
    setNotificationStatus(labels.notificationsError);
    return;
  }

  try {
    const permissionRequest = Notification.permission === "granted"
      ? Promise.resolve("granted")
      : Notification.requestPermission();
    const permission = await permissionRequest;
    if (permission !== "granted") {
      setNotificationStatus(permission === "denied" ? labels.notificationsDenied : labels.notificationsError);
      return;
    }

    const registration = await navigator.serviceWorker.ready;
    const config = await getNotificationConfig();
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: decodeApplicationServerKey(config.applicationServerKey)
      });
    }

    await saveNotificationSubscription(subscription);
    setNotificationEnabled(true);
    setNotificationStatus(notificationTimeMessage("notificationsEnabled"));
  } catch (error) {
    console.error("Impossible d'activer les rappels quotidiens :", error);
    setNotificationStatus(labels.notificationsError);
  }
}

async function unsubscribeFromDailyThought() {
  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    const subscriptionId = localStorage.getItem(STORAGE_KEYS.notificationId);
    let serverRemoved = true;

    if (subscription) {
      try {
        await subscription.unsubscribe();
      } catch (error) {
        console.error("Impossible de supprimer l'abonnement local :", error);
      }
    }

    if (subscriptionId && notificationApi) {
      try {
        const response = await fetch(`${notificationApi}/api/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
          method: "DELETE",
          credentials: "omit"
        });
        serverRemoved = response.ok || response.status === 404;
        if (!serverRemoved) console.error("Le serveur n'a pas pu supprimer le rappel :", response.status);
      } catch (error) {
        serverRemoved = false;
        console.error("Le serveur n'a pas pu supprimer le rappel :", error);
      }
    }

    localStorage.removeItem(STORAGE_KEYS.notificationId);
    localStorage.removeItem(STORAGE_KEYS.notificationTime);
    setNotificationEnabled(false);
    setNotificationStatus(serverRemoved
      ? labels.notificationsDisabled
      : `${labels.notificationsDisabled} ${labels.notificationsError}`);
  } catch (error) {
    console.error("Impossible de désactiver les rappels quotidiens :", error);
    setNotificationStatus(labels.notificationsError);
  }
}

function initializeNotificationPanel() {
  if (!notificationApi) return;
  notificationPanel.classList.remove("hidden");

  try {
    const savedTime = localStorage.getItem(STORAGE_KEYS.notificationTime);
    if (savedTime && /^\d{2}:\d{2}$/.test(savedTime)) notificationTimeInput.value = savedTime;
    const savedId = localStorage.getItem(STORAGE_KEYS.notificationId);
    if (savedId && "Notification" in window && Notification.permission === "granted") {
      setNotificationEnabled(true);
      setNotificationStatus(notificationTimeMessage("notificationsEnabled"));
    }
  } catch (error) {
    console.error("Impossible de lire les préférences de rappel :", error);
    setNotificationStatus(labels.notificationsError);
  }

  notificationEnableButton.addEventListener("click", subscribeToDailyThought);
  notificationDisableButton.addEventListener("click", unsubscribeFromDailyThought);
  notificationTimeInput.addEventListener("change", async () => {
    if (notificationDisableButton.classList.contains("hidden")) return;
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (!subscription) throw new Error("No active push subscription");
      await saveNotificationSubscription(subscription);
      setNotificationStatus(notificationTimeMessage("notificationsEnabled"));
    } catch (error) {
      console.error("Impossible de mettre à jour l'heure du rappel :", error);
      setNotificationStatus(labels.notificationsError);
    }
  });
}

initializeNotificationPanel();

let notificationLanguageSync = Promise.resolve();
document.getElementById("language-select").addEventListener("change", (event) => {
  const nextLanguage = resolveLanguage(event.target.value);
  if (nextLanguage === language) return;

  language = nextLanguage;
  labels = getTranslations(language);
  applyTranslations(language);

  try {
    localStorage.setItem(STORAGE_KEYS.language, language);
  } catch (error) {
    console.error("Impossible d'enregistrer la langue préférée :", error);
    showToast(labels.toastLanguagePreferenceError);
  }

  renderSelectedQuote();
  renderHistory();
  renderFavorites();
  updateRitualButton();
  setNotificationStatus("");
  const toast = document.getElementById("toast");
  toast.textContent = "";
  toast.classList.add("translate-y-3", "opacity-0");
  toast.classList.remove("translate-y-0", "opacity-100");
  window.clearTimeout(toastTimer);

  notificationLanguageSync = notificationLanguageSync.then(async () => {
    if (language !== nextLanguage) return;
    try {
      const savedId = localStorage.getItem(STORAGE_KEYS.notificationId);
      if (!savedId || !notificationApi || !("serviceWorker" in navigator)) return;
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (!subscription) return;
      await saveNotificationSubscription(subscription);
      if (language === nextLanguage) {
        setNotificationStatus(notificationTimeMessage("notificationsEnabled"));
      }
    } catch (error) {
      console.error("Impossible de mettre à jour la langue des rappels :", error);
      if (language === nextLanguage) setNotificationStatus(labels.notificationsError);
    }
  });
});

const installButton = document.getElementById("install-app");
const installDialog = document.getElementById("install-dialog");

if (isStandaloneApp()) {
  document.documentElement.classList.add("is-installed");
  installButton.classList.add("hidden");
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  document.documentElement.classList.add("is-installed");
  installButton.classList.add("hidden");
  showToast(labels.toastAppInstalled);
});

installButton.addEventListener("click", async () => {
  if (location.protocol === "file:") {
    showToast(labels.toastHttpsRequired);
    return;
  }

  if (!deferredInstallPrompt) {
    if (typeof installDialog.showModal === "function") {
      installDialog.showModal();
    } else {
      showToast(labels.toastInstallInstructions);
    }
    return;
  }

  const prompt = deferredInstallPrompt;
  deferredInstallPrompt = null;
  try {
    await prompt.prompt();
    const choice = await prompt.userChoice;
    showToast(choice.outcome === "accepted" ? labels.toastInstallStarted : labels.toastInstallCancelled);
  } catch (error) {
    console.error("Impossible d'afficher la demande d'installation :", error);
    showToast(labels.toastInstallFailed);
  }
});

document.getElementById("close-install-dialog").addEventListener("click", () => installDialog.close());
installDialog.addEventListener("click", (event) => {
  if (event.target === installDialog) installDialog.close();
});

document.getElementById("previous-day").addEventListener("click", () => {
  const previous = new Date(selectedDate);
  previous.setDate(previous.getDate() - 1);
  selectDate(previous);
});

document.getElementById("next-day").addEventListener("click", () => {
  const next = new Date(selectedDate);
  next.setDate(next.getDate() + 1);
  selectDate(next);
});

document.getElementById("back-today").addEventListener("click", () => selectDate(today));
document.getElementById("favorite-quote").addEventListener("click", toggleFavorite);
document.getElementById("copy-quote").addEventListener("click", copyQuote);
document.getElementById("share-quote").addEventListener("click", shareQuote);
const shareDialog = document.getElementById("share-dialog");
document.getElementById("share-dialog-close").addEventListener("click", () => shareDialog.close());
shareDialog.addEventListener("click", (event) => {
  if (event.target === shareDialog) shareDialog.close();
});
shareDialog.addEventListener("close", () => {
  if (shareImageUrl) URL.revokeObjectURL(shareImageUrl);
  shareImageUrl = null;
  document.getElementById("share-image-preview").removeAttribute("src");
});
document.getElementById("share-image").addEventListener("click", shareQuoteImage);
document.getElementById("download-image").addEventListener("click", downloadShareImage);
document.getElementById("ritual-button").addEventListener("click", toggleRitual);

document.getElementById("history-list").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-date]");
  if (button) selectDate(fromDateKey(button.dataset.date));
});

document.getElementById("favorites-list").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-date]");
  if (button) selectDate(fromDateKey(button.dataset.date));
});

document.getElementById("load-older").addEventListener("click", () => {
  historyPage += 1;
  renderHistory();
});

window.addEventListener("load", () => {
  if (location.protocol === "file:" || !("serviceWorker" in navigator)) return;

  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("Impossible d'enregistrer le service worker :", error);
    showToast(labels.toastOfflineUnavailable);
  });
}, { once: true });

renderSelectedQuote();
renderHistory();
renderFavorites();
updateRitualButton();

const millisecondsUntilTomorrow = startOfDay(new Date()).setDate(startOfDay(new Date()).getDate() + 1) - Date.now();
window.setTimeout(() => window.location.reload(), millisecondsUntilTomorrow + 50);
