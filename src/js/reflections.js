import { additionalQuoteThemes } from "./reflection-expansions.js";

const baseQuoteThemes = {
  fr: [
    {
      category: "Le temps",
      fragments: [
        [
          "Le temps révèle ce que l'impatience ne peut pas voir.",
          "Une vie se construit surtout dans les jours ordinaires.",
          "Ce qui compte mérite une place dans ton emploi du temps, pas seulement dans tes intentions.",
          "Choisir, c'est aussi reconnaître la valeur du présent.",
          "La finitude n'enlève pas de valeur aux jours : elle leur en donne."
        ],
        [
          "La hâte promet de tout gagner, mais elle peut faire manquer l'essentiel.",
          "Le jour que tu traverses deviendra un souvenir : habite-le avec attention.",
          "Remettre toujours la joie à plus tard, c'est risquer de ne jamais lui ouvrir la porte.",
          "On mesure rarement une vie à ce qu'elle accumule, mais souvent à ce qu'elle sait aimer.",
          "Accepter une limite aide parfois à mieux choisir où offrir son énergie."
        ],
        [
          "À quoi donnes-tu tes heures les plus précieuses ?",
          "Qu'est-ce qui mérite davantage de présence dans ta journée ?",
          "Quelle joie repousses-tu alors qu'elle pourrait commencer modestement aujourd'hui ?",
          "Si tu regardais cette journée comme un cadeau plutôt qu'une dette, que changerais-tu ?",
          "Quelle chose peux-tu laisser de côté pour mieux vivre l'essentiel ?"
        ]
      ]
    },
    {
      category: "Les paroles",
      fragments: [
        [
          "Une parole vraie n'a pas besoin d'être dure pour être courageuse.",
          "Écouter jusqu'au bout est une forme de respect que peu de cadeaux égalent.",
          "Les mots prononcés dans la colère restent parfois plus longtemps que la colère.",
          "Le silence peut être sage quand il protège la dignité, mais injuste quand il cache la vérité.",
          "La personne qui accepte une correction choisit d'apprendre plutôt que de paraître parfaite."
        ],
        [
          "Parler vite peut soulager un instant et blesser longtemps.",
          "Comprendre l'autre commence souvent avant de préparer sa réponse.",
          "Une phrase peut devenir un abri ou une blessure dans la mémoire de quelqu'un.",
          "Se taire n'est pas toujours la paix : parfois, la paix exige une vérité dite avec soin.",
          "Changer d'avis devant une raison juste est une force, pas une défaite."
        ],
        [
          "Tes mots cherchent-ils à être justes ou seulement à avoir raison ?",
          "Qui pourrais-tu écouter aujourd'hui sans l'interrompre ?",
          "Quelle parole de toi restera peut-être dans le cœur de quelqu'un ?",
          "Y a-t-il une vérité que tu peux dire avec fermeté et bonté ?",
          "Quelle remarque utile pourrais-tu recevoir sans te défendre tout de suite ?"
        ]
      ]
    },
    {
      category: "Le travail",
      fragments: [
        [
          "Le travail honnête construit une confiance que le raccourci ne peut pas acheter.",
          "Les petites habitudes façonnent souvent plus sûrement l'avenir que les grandes promesses.",
          "La réussite perd son sens si elle exige de trahir ce que tu sais être juste.",
          "La patience transforme l'effort répété en savoir-faire.",
          "Ta valeur humaine ne se mesure pas à ce que tu produis."
        ],
        [
          "Un résultat rapide peut impressionner, mais une œuvre solide demande du temps.",
          "Ce que tu répètes en privé finit par façonner ce que tu deviens en public.",
          "Gagner quelque chose au prix de ta conscience peut coûter plus que tu ne le crois.",
          "L'effort qui porte du fruit n'est pas toujours celui qui fait le plus de bruit.",
          "Se reposer n'annule pas ton travail : cela protège la personne qui le fait."
        ],
        [
          "Quel petit effort fidèle peut rendre demain plus solide ?",
          "Quelle habitude mérite d'être bâtie plutôt que simplement promise ?",
          "Le chemin que tu poursuis respecte-t-il les valeurs que tu veux garder ?",
          "Où pourrais-tu préférer la constance à l'impression de vitesse ?",
          "Te traiterais-tu avec autant de respect si tu cessais de mesurer ta valeur par tes résultats ?"
        ]
      ]
    },
    {
      category: "Les relations",
      fragments: [
        [
          "Une amitié profonde se reconnaît autant dans l'écoute que dans les bons moments.",
          "Pardonner peut libérer le cœur sans obliger à rétablir une confiance brisée.",
          "La générosité donne sans tenir secrètement le compte des retours.",
          "La présence sincère vaut parfois plus qu'un conseil parfaitement formulé.",
          "La solitude peut apprendre à se connaître, mais personne n'est fait pour tout porter seul."
        ],
        [
          "Les liens durables demandent de la vérité, du temps et des gestes répétés.",
          "On peut souhaiter la paix et garder une limite nécessaire.",
          "Donner par amour nourrit le lien; donner par peur de déplaire épuise le cœur.",
          "Rester auprès de quelqu'un dans l'épreuve est une manière discrète de dire : tu comptes.",
          "Demander de l'aide n'efface pas ta force : cela ouvre une place à la confiance."
        ],
        [
          "À qui peux-tu offrir aujourd'hui une écoute entière ?",
          "Quelle limite protégerait ta paix sans te fermer à la bonté ?",
          "Donnes-tu librement, ou espères-tu secrètement acheter l'affection ?",
          "Qui aurait besoin de sentir qu'il n'est pas oublié ?",
          "Quelle aide pourrais-tu demander au lieu de tout porter en silence ?"
        ]
      ]
    }
  ],
  en: [
    {
      category: "Time",
      fragments: [
        [
          "Time reveals what impatience cannot see.",
          "A life is built mostly in ordinary days.",
          "What matters deserves a place in your calendar, not only in your intentions.",
          "To choose is also to recognize the worth of the present.",
          "Our limits do not make days less precious; they make them matter."
        ],
        [
          "Hurry promises to gain everything, yet can make us miss what matters.",
          "The day you are living will become a memory; be present in it.",
          "Always postponing joy risks never opening the door to it.",
          "A life is rarely measured by what it gathers, and often by what it learns to love.",
          "Accepting a limit can help you choose where your energy belongs."
        ],
        [
          "Where are you spending your most precious hours?",
          "What deserves more of your presence today?",
          "What small joy are you postponing that could begin today?",
          "If you treated this day as a gift rather than a debt, what would change?",
          "What could you set aside to make room for what matters?"
        ]
      ]
    },
    {
      category: "Words",
      fragments: [
        [
          "Truth does not need cruelty in order to be brave.",
          "Listening to the end is a rare and generous form of respect.",
          "Words spoken in anger can outlast the anger itself.",
          "Silence can protect dignity, but it can also hide a truth that needs saying.",
          "Accepting correction is choosing to learn instead of pretending to be perfect."
        ],
        [
          "Speaking quickly may bring brief relief and lasting hurt.",
          "Understanding someone often begins before you prepare your reply.",
          "A sentence can become either shelter or a wound in someone's memory.",
          "Silence is not always peace; sometimes peace needs a careful truth.",
          "Changing your mind for a good reason is strength, not defeat."
        ],
        [
          "Are your words trying to be fair, or only to win?",
          "Whom could you listen to today without interrupting?",
          "Which words of yours might stay in someone's heart?",
          "Is there a truth you can speak with both courage and kindness?",
          "What useful advice could you hear without defending yourself at once?"
        ]
      ]
    },
    {
      category: "Integrity",
      fragments: [
        [
          "Honest work builds a trust that shortcuts cannot buy.",
          "Small habits often shape the future more surely than grand promises.",
          "Success loses its meaning when it asks you to betray what you know is right.",
          "Patience turns repeated effort into skill.",
          "Your human worth is not measured by what you produce."
        ],
        [
          "A quick result may impress, but sound work takes time.",
          "What you practice in private eventually shapes who you become in public.",
          "What you gain at the cost of your conscience may cost more than you know.",
          "The effort that bears fruit is not always the loudest.",
          "Rest does not undo your work; it cares for the person doing it."
        ],
        [
          "What small, steady effort could make tomorrow stronger?",
          "Which habit deserves to be built instead of merely promised?",
          "Does the path you pursue honor the values you want to keep?",
          "Where could you choose consistency over the appearance of speed?",
          "Would you value yourself as much if you stopped measuring worth by results?"
        ]
      ]
    },
    {
      category: "Relationships",
      fragments: [
        [
          "Deep friendship is known as much by listening as by shared good times.",
          "Forgiveness can free the heart without requiring trust to be restored.",
          "Generosity gives without secretly keeping score.",
          "Sincere presence can matter more than perfectly phrased advice.",
          "Solitude can teach self-knowledge, but no one is meant to carry everything alone."
        ],
        [
          "Lasting bonds ask for truth, time, and care shown again and again.",
          "You can seek peace and still keep a necessary boundary.",
          "Giving from love nourishes a bond; giving from fear of displeasing drains the heart.",
          "Staying beside someone in hardship quietly says: you matter.",
          "Asking for help does not erase your strength; it makes room for trust."
        ],
        [
          "Whom could you give your full attention today?",
          "What boundary could protect your peace without closing you to kindness?",
          "Are you giving freely, or secretly trying to buy affection?",
          "Who might need to know they have not been forgotten?",
          "What help could you ask for instead of carrying everything in silence?"
        ]
      ]
    }
  ],
  es: [
    {
      category: "El tiempo",
      fragments: [
        [
          "El tiempo revela lo que la impaciencia no alcanza a ver.",
          "Una vida se construye sobre todo en los días corrientes.",
          "Lo importante merece un lugar en tu agenda, no solo en tus intenciones.",
          "Elegir también es reconocer el valor del presente.",
          "Nuestros límites no restan valor a los días: nos recuerdan cuánto importan."
        ],
        [
          "La prisa promete ganarlo todo, pero puede hacerte perder lo esencial.",
          "El día que vives se convertirá en recuerdo; procura estar presente.",
          "Aplazar siempre la alegría puede impedir que algún día le abras la puerta.",
          "Una vida pocas veces se mide por lo que acumula y muchas por lo que aprende a amar.",
          "Aceptar un límite puede ayudarte a elegir dónde poner tu energía."
        ],
        [
          "¿En qué estás gastando tus horas más valiosas?",
          "¿Qué merece hoy más de tu presencia?",
          "¿Qué pequeña alegría estás aplazando y podrías empezar hoy?",
          "Si trataras este día como un regalo y no como una deuda, ¿qué cambiarías?",
          "¿Qué podrías dejar a un lado para dar espacio a lo esencial?"
        ]
      ]
    },
    {
      category: "Las palabras",
      fragments: [
        [
          "La verdad no necesita crueldad para ser valiente.",
          "Escuchar hasta el final es una forma poco común y generosa de respeto.",
          "Las palabras dichas con ira pueden durar más que la propia ira.",
          "El silencio puede proteger la dignidad, pero también ocultar una verdad necesaria.",
          "Aceptar una corrección es elegir aprender en vez de fingir perfección."
        ],
        [
          "Hablar deprisa puede aliviar un instante y herir durante mucho tiempo.",
          "Comprender a alguien suele empezar antes de preparar la respuesta.",
          "Una frase puede ser refugio o herida en la memoria de alguien.",
          "Callar no siempre es paz; a veces la paz necesita una verdad dicha con cuidado.",
          "Cambiar de opinión ante una buena razón es fortaleza, no derrota."
        ],
        [
          "¿Tus palabras buscan ser justas o solo ganar?",
          "¿A quién podrías escuchar hoy sin interrumpir?",
          "¿Qué palabras tuyas podrían quedarse en el corazón de alguien?",
          "¿Hay una verdad que puedas decir con firmeza y amabilidad?",
          "¿Qué consejo útil podrías escuchar sin defenderte enseguida?"
        ]
      ]
    },
    {
      category: "La integridad",
      fragments: [
        [
          "El trabajo honrado construye una confianza que ningún atajo puede comprar.",
          "Los pequeños hábitos suelen moldear el futuro mejor que las grandes promesas.",
          "El éxito pierde sentido si exige traicionar lo que sabes que es justo.",
          "La paciencia convierte el esfuerzo repetido en experiencia.",
          "Tu valor como persona no se mide por lo que produces."
        ],
        [
          "Un resultado rápido puede impresionar, pero una obra sólida requiere tiempo.",
          "Lo que practicas en privado acaba moldeando quién eres en público.",
          "Lo que ganas a costa de tu conciencia puede costarte más de lo que imaginas.",
          "El esfuerzo que da fruto no siempre es el que más ruido hace.",
          "Descansar no deshace tu trabajo; cuida de quien lo realiza."
        ],
        [
          "¿Qué pequeño esfuerzo constante puede hacer más firme el mañana?",
          "¿Qué hábito merece construirse en vez de quedarse en una promesa?",
          "¿El camino que sigues respeta los valores que quieres conservar?",
          "¿Dónde podrías elegir constancia en lugar de aparentar rapidez?",
          "¿Te valorarías igual si dejaras de medir tu valía por tus resultados?"
        ]
      ]
    },
    {
      category: "Las relaciones",
      fragments: [
        [
          "La amistad profunda se reconoce tanto al escuchar como al compartir alegrías.",
          "Perdonar puede liberar el corazón sin obligarte a restaurar la confianza.",
          "La generosidad da sin llevar en secreto la cuenta de lo recibido.",
          "La presencia sincera a veces vale más que un consejo perfecto.",
          "La soledad puede enseñarte a conocerte, pero nadie está hecho para cargar con todo a solas."
        ],
        [
          "Los vínculos duraderos necesitan verdad, tiempo y cuidado constante.",
          "Puedes buscar la paz y mantener un límite necesario.",
          "Dar por amor fortalece el vínculo; dar por miedo a desagradar agota el corazón.",
          "Acompañar a alguien en la dificultad dice en silencio: importas.",
          "Pedir ayuda no borra tu fuerza; deja espacio para confiar."
        ],
        [
          "¿A quién podrías escuchar hoy con toda tu atención?",
          "¿Qué límite protegería tu paz sin cerrarte a la bondad?",
          "¿Das con libertad o intentas comprar afecto en secreto?",
          "¿Quién necesita sentir que no lo has olvidado?",
          "¿Qué ayuda podrías pedir en vez de cargar con todo en silencio?"
        ]
      ]
    }
  ],
  it: [
    {
      category: "Il tempo",
      fragments: [
        [
          "Il tempo rivela ciò che l'impazienza non riesce a vedere.",
          "Una vita si costruisce soprattutto nei giorni ordinari.",
          "Ciò che conta merita spazio nella tua agenda, non solo nelle tue intenzioni.",
          "Scegliere significa anche riconoscere il valore del presente.",
          "I nostri limiti non tolgono valore ai giorni: ci ricordano quanto contano."
        ],
        [
          "La fretta promette di guadagnare tutto, ma può far perdere l'essenziale.",
          "Il giorno che stai vivendo diventerà un ricordo: abitalo con attenzione.",
          "Rimandare sempre la gioia può impedirti di aprirle la porta.",
          "Una vita si misura raramente da ciò che accumula, spesso da ciò che impara ad amare.",
          "Accettare un limite può aiutarti a scegliere dove investire le tue energie."
        ],
        [
          "A cosa stai dedicando le tue ore più preziose?",
          "Che cosa merita oggi più della tua presenza?",
          "Quale piccola gioia stai rimandando e potresti iniziare oggi?",
          "Se considerassi questo giorno un dono e non un debito, cosa cambieresti?",
          "A cosa potresti rinunciare per fare spazio all'essenziale?"
        ]
      ]
    },
    {
      category: "Le parole",
      fragments: [
        [
          "La verità non ha bisogno di crudeltà per essere coraggiosa.",
          "Ascoltare fino in fondo è una forma rara e generosa di rispetto.",
          "Le parole dette con rabbia a volte durano più della rabbia stessa.",
          "Il silenzio può proteggere la dignità, ma anche nascondere una verità necessaria.",
          "Accettare una correzione significa scegliere di imparare invece di fingere perfezione."
        ],
        [
          "Parlare in fretta può dare sollievo per un attimo e ferire a lungo.",
          "Capire qualcuno spesso comincia prima di preparare la risposta.",
          "Una frase può diventare riparo o ferita nella memoria di qualcuno.",
          "Tacere non significa sempre pace: a volte la pace richiede una verità detta con cura.",
          "Cambiare idea davanti a una buona ragione è forza, non sconfitta."
        ],
        [
          "Le tue parole cercano giustizia o soltanto di avere ragione?",
          "Chi potresti ascoltare oggi senza interromperlo?",
          "Quali tue parole potrebbero restare nel cuore di qualcuno?",
          "C'è una verità che puoi dire con fermezza e gentilezza?",
          "Quale consiglio utile potresti ascoltare senza difenderti subito?"
        ]
      ]
    },
    {
      category: "L'integrità",
      fragments: [
        [
          "Il lavoro onesto costruisce una fiducia che nessuna scorciatoia può comprare.",
          "Le piccole abitudini spesso modellano il futuro più delle grandi promesse.",
          "Il successo perde significato se ti chiede di tradire ciò che sai essere giusto.",
          "La pazienza trasforma lo sforzo ripetuto in competenza.",
          "Il tuo valore umano non si misura da ciò che produci."
        ],
        [
          "Un risultato rapido può impressionare, ma un'opera solida richiede tempo.",
          "Ciò che pratichi in privato finisce per plasmare chi diventi in pubblico.",
          "Ciò che ottieni al prezzo della coscienza può costarti più di quanto credi.",
          "Lo sforzo che dà frutto non è sempre quello che fa più rumore.",
          "Riposare non cancella il tuo lavoro: si prende cura di chi lo svolge."
        ],
        [
          "Quale piccolo impegno costante può rendere più saldo il domani?",
          "Quale abitudine merita di essere costruita invece che solo promessa?",
          "Il cammino che segui rispetta i valori che vuoi custodire?",
          "Dove potresti scegliere la costanza invece dell'apparenza di velocità?",
          "Ti stimeresti allo stesso modo se smettessi di misurarti dai risultati?"
        ]
      ]
    },
    {
      category: "Le relazioni",
      fragments: [
        [
          "Una vera amicizia si riconosce nell'ascolto tanto quanto nei momenti felici.",
          "Perdonare può liberare il cuore senza obbligarti a ricostruire la fiducia.",
          "La generosità dona senza tenere di nascosto il conto di ciò che riceve.",
          "Una presenza sincera a volte vale più di un consiglio perfetto.",
          "La solitudine può insegnarti a conoscerti, ma nessuno è fatto per portare tutto da solo."
        ],
        [
          "I legami duraturi richiedono verità, tempo e cura ripetuta.",
          "Puoi cercare la pace e mantenere un limite necessario.",
          "Dare per amore nutre il legame; dare per paura di dispiacere consuma il cuore.",
          "Restare accanto a qualcuno nella difficoltà dice piano: tu conti.",
          "Chiedere aiuto non cancella la tua forza; fa spazio alla fiducia."
        ],
        [
          "A chi potresti offrire oggi tutta la tua attenzione?",
          "Quale limite proteggerebbe la tua pace senza chiuderti alla gentilezza?",
          "Doni liberamente o cerchi in segreto di comprare affetto?",
          "Chi ha bisogno di sentire che non è stato dimenticato?",
          "Quale aiuto potresti chiedere invece di portare tutto in silenzio?"
        ]
      ]
    }
  ],
  de: [
    {
      category: "Die Zeit",
      fragments: [
        [
          "Die Zeit zeigt, was Ungeduld nicht sehen kann.",
          "Ein Leben entsteht vor allem in den gewöhnlichen Tagen.",
          "Was zählt, verdient einen Platz im Kalender, nicht nur in deinen Vorsätzen.",
          "Wählen heißt auch, den Wert des Augenblicks anzuerkennen.",
          "Unsere Grenzen machen die Tage nicht weniger wertvoll; sie zeigen, wie kostbar sie sind."
        ],
        [
          "Eile verspricht, alles zu gewinnen, und lässt uns doch das Wesentliche übersehen.",
          "Der heutige Tag wird einmal Erinnerung sein; sei wirklich in ihm.",
          "Wer Freude immer verschiebt, öffnet ihr vielleicht nie die Tür.",
          "Ein Leben misst sich selten daran, was es sammelt, und oft daran, was es lieben lernt.",
          "Eine Grenze anzunehmen hilft manchmal, die eigene Kraft besser einzusetzen."
        ],
        [
          "Wofür verwendest du deine kostbarsten Stunden?",
          "Was verdient heute mehr von deiner Aufmerksamkeit?",
          "Welche kleine Freude verschiebst du, obwohl sie heute beginnen könnte?",
          "Was würdest du ändern, wenn dieser Tag ein Geschenk statt eine Schuld wäre?",
          "Was könntest du loslassen, um dem Wesentlichen Raum zu geben?"
        ]
      ]
    },
    {
      category: "Die Worte",
      fragments: [
        [
          "Wahrheit muss nicht grausam sein, um mutig zu sein.",
          "Bis zum Ende zuzuhören ist eine seltene und großzügige Form des Respekts.",
          "Worte im Zorn bleiben manchmal länger als der Zorn selbst.",
          "Schweigen kann Würde schützen, aber auch eine notwendige Wahrheit verbergen.",
          "Korrektur anzunehmen heißt, lernen zu wollen statt Perfektion vorzuspielen."
        ],
        [
          "Schnelle Worte erleichtern kurz und können lange verletzen.",
          "Jemanden zu verstehen beginnt oft, bevor du deine Antwort vorbereitest.",
          "Ein Satz kann in der Erinnerung eines Menschen Schutz oder Wunde werden.",
          "Schweigen bedeutet nicht immer Frieden; manchmal braucht Frieden eine behutsame Wahrheit.",
          "Aus gutem Grund die Meinung zu ändern ist Stärke, keine Niederlage."
        ],
        [
          "Wollen deine Worte gerecht sein oder nur gewinnen?",
          "Wem könntest du heute zuhören, ohne zu unterbrechen?",
          "Welche deiner Worte könnten jemandem im Herzen bleiben?",
          "Gibt es eine Wahrheit, die du zugleich klar und freundlich sagen kannst?",
          "Welchen hilfreichen Rat könntest du hören, ohne dich sofort zu verteidigen?"
        ]
      ]
    },
    {
      category: "Integrität",
      fragments: [
        [
          "Ehrliche Arbeit schafft Vertrauen, das keine Abkürzung kaufen kann.",
          "Kleine Gewohnheiten prägen die Zukunft oft sicherer als große Versprechen.",
          "Erfolg verliert seinen Sinn, wenn du dafür verraten sollst, was du für richtig hältst.",
          "Geduld verwandelt wiederholte Mühe in Können.",
          "Dein menschlicher Wert hängt nicht davon ab, was du leistest."
        ],
        [
          "Ein schnelles Ergebnis beeindruckt vielleicht, doch gute Arbeit braucht Zeit.",
          "Was du im Stillen übst, prägt schließlich, wer du nach außen wirst.",
          "Was du auf Kosten deines Gewissens gewinnst, kann teurer sein, als du ahnst.",
          "Die Mühe, die Früchte trägt, ist nicht immer die lauteste.",
          "Ruhe macht deine Arbeit nicht zunichte; sie schützt den Menschen, der sie tut."
        ],
        [
          "Welche kleine, beständige Mühe kann das Morgen stärken?",
          "Welche Gewohnheit sollte wachsen, statt nur versprochen zu werden?",
          "Achtet dein Weg die Werte, die du bewahren möchtest?",
          "Wo könntest du Beständigkeit statt scheinbarer Geschwindigkeit wählen?",
          "Würdest du dich ebenso achten, wenn du deinen Wert nicht an Ergebnissen misst?"
        ]
      ]
    },
    {
      category: "Beziehungen",
      fragments: [
        [
          "Tiefe Freundschaft zeigt sich im Zuhören ebenso wie in schönen gemeinsamen Zeiten.",
          "Vergebung kann das Herz befreien, ohne dich zur Wiederherstellung von Vertrauen zu verpflichten.",
          "Großzügigkeit gibt, ohne heimlich Buch über die Gegenleistung zu führen.",
          "Aufrichtige Nähe ist manchmal wertvoller als der vollkommen formulierte Rat.",
          "Alleinsein kann Selbstkenntnis lehren, doch niemand soll alles allein tragen."
        ],
        [
          "Dauerhafte Bindungen brauchen Wahrheit, Zeit und immer wieder gezeigte Fürsorge.",
          "Du kannst Frieden suchen und trotzdem eine notwendige Grenze halten.",
          "Aus Liebe zu geben stärkt die Verbindung; aus Angst vor Missfallen zu geben erschöpft das Herz.",
          "In einer schweren Zeit bei jemandem zu bleiben sagt leise: Du bist wichtig.",
          "Um Hilfe zu bitten nimmt dir nicht deine Stärke; es schafft Raum für Vertrauen."
        ],
        [
          "Wem könntest du heute deine ganze Aufmerksamkeit schenken?",
          "Welche Grenze schützt deinen Frieden, ohne dich für Güte zu verschließen?",
          "Gibst du frei, oder versuchst du heimlich, Zuneigung zu kaufen?",
          "Wer sollte spüren, dass er nicht vergessen wurde?",
          "Um welche Hilfe könntest du bitten, statt alles schweigend zu tragen?"
        ]
      ]
    }
  ],
  ar: [
    {
      category: "الوقت",
      fragments: [
        [
          "يكشف الوقت ما لا تراه العجلة.",
          "تُبنى الحياة غالباً في الأيام العادية.",
          "ما يهمك يستحق مكاناً في يومك، لا في نواياك فقط.",
          "الاختيار هو أيضاً تقدير للحظة الحاضرة.",
          "قِصر الحياة لا ينتقص من قيمة الأيام، بل يذكّرنا بها."
        ],
        [
          "قد تجعلك العجلة تكسب أشياء كثيرة وتفوتك الأمور الأهم.",
          "سيصبح هذا اليوم ذكرى؛ عِشه بانتباه.",
          "تأجيل الفرح دائماً قد يعني ألا تفتح له الباب أبداً.",
          "لا تُقاس الحياة بما نجمعه بقدر ما تُقاس بما نتعلم أن نحبّه.",
          "قبول حدودك يساعدك أحياناً على اختيار ما يستحق طاقتك."
        ],
        [
          "أين تنفق أثمن ساعاتك؟",
          "ما الذي يستحق حضورك وانتباهك اليوم؟",
          "أي فرح صغير تؤجله ويمكن أن تبدأه اليوم؟",
          "ماذا ستغيّر لو عشت يومك كهدية لا كعبء؟",
          "ما الذي يمكنك تركه جانباً لتفسح المجال للأهم؟"
        ]
      ]
    },
    {
      category: "الكلمات",
      fragments: [
        [
          "لا تحتاج الحقيقة إلى القسوة كي تكون شجاعة.",
          "الإنصات حتى النهاية احترام نادر وكريم.",
          "قد تعيش الكلمات التي تقال بغضب أطول من الغضب نفسه.",
          "قد يحفظ الصمت الكرامة، وقد يخفي حقيقة يجب قولها.",
          "قبول النصيحة اختيار للتعلم بدلاً من ادعاء الكمال."
        ],
        [
          "قد يريحك الكلام المتسرع لحظة ويؤلم طويلاً.",
          "يبدأ فهم الآخر غالباً قبل أن تجهّز ردك.",
          "قد تصبح الجملة ملجأً أو جرحاً في ذاكرة شخص ما.",
          "ليس الصمت سلاماً دائماً؛ فقد يحتاج السلام إلى حقيقة تُقال برفق.",
          "تغيير رأيك أمام سبب وجيه قوة لا هزيمة."
        ],
        [
          "هل تسعى كلماتك إلى الإنصاف أم إلى الانتصار فقط؟",
          "من تستطيع أن تنصت إليه اليوم دون مقاطعة؟",
          "أي كلمات منك قد تبقى في قلب شخص آخر؟",
          "هل هناك حقيقة تستطيع قولها بحزم ولطف؟",
          "ما النصيحة المفيدة التي يمكنك سماعها دون دفاع فوري؟"
        ]
      ]
    },
    {
      category: "النزاهة",
      fragments: [
        [
          "يبني العمل الأمين ثقة لا تشتريها الطرق المختصرة.",
          "تصوغ العادات الصغيرة المستقبل أحياناً أكثر من الوعود الكبيرة.",
          "يفقد النجاح معناه إذا طلب منك خيانة ما تعرف أنه صواب.",
          "يحوّل الصبر الجهد المتكرر إلى مهارة.",
          "لا تُقاس قيمة الإنسان بما ينتجه."
        ],
        [
          "قد تبهر النتيجة السريعة، لكن العمل المتقن يحتاج إلى وقت.",
          "ما تكرره بعيداً عن الأنظار يصوغ من تصبحه أمام الناس.",
          "قد تكلفك المكاسب على حساب ضميرك أكثر مما تتوقع.",
          "ليس الجهد المثمر دائماً هو الأعلى صوتاً.",
          "الراحة لا تلغي عملك، بل تحمي من يقوم به."
        ],
        [
          "ما الجهد الصغير الثابت الذي يجعل الغد أقوى؟",
          "أي عادة تستحق أن تبنيها بدلاً من الاكتفاء بالوعد؟",
          "هل يحترم الطريق الذي تسلكه القيم التي تريد الحفاظ عليها؟",
          "أين يمكنك اختيار الثبات بدلاً من التظاهر بالسرعة؟",
          "هل ستقدّر نفسك بالقدر نفسه لو توقفت عن قياس قيمتك بالنتائج؟"
        ]
      ]
    },
    {
      category: "العلاقات",
      fragments: [
        [
          "تُعرف الصداقة العميقة بالإنصات كما تُعرف بالأوقات الجميلة.",
          "قد يحرر التسامح القلب دون أن يلزمك بإعادة الثقة.",
          "العطاء الكريم لا يحصي ما ينتظره في المقابل.",
          "قد يكون الحضور الصادق أنفع من نصيحة مثالية.",
          "تعلّمك الوحدة معرفة نفسك، لكن ليس عليك أن تحمل كل شيء وحدك."
        ],
        [
          "تحتاج الروابط الباقية إلى الصدق والوقت والرعاية المتكررة.",
          "يمكنك طلب السلام مع الحفاظ على حدود ضرورية.",
          "العطاء بمحبة يقوّي الصلة، أما العطاء خوفاً من الرفض فيرهق القلب.",
          "البقاء قرب شخص في محنته طريقة هادئة لتقول له: أنت مهم.",
          "طلب المساعدة لا ينتقص من قوتك، بل يفتح باباً للثقة."
        ],
        [
          "لمن تستطيع أن تمنح كامل انتباهك اليوم؟",
          "أي حدّ يحمي سلامك دون أن يغلق قلبك أمام اللطف؟",
          "هل تعطي بحرية أم تحاول شراء المودة في الخفاء؟",
          "من يحتاج إلى أن يعرف أنه لم يُنسَ؟",
          "ما المساعدة التي يمكنك طلبها بدلاً من حمل كل شيء بصمت؟"
        ]
      ]
    }
  ],
  pt: [
    {
      category: "O tempo",
      fragments: [
        [
          "O tempo revela aquilo que a impaciência não consegue ver.",
          "Uma vida constrói-se sobretudo nos dias comuns.",
          "O que importa merece lugar na tua agenda, não apenas nas tuas intenções.",
          "Escolher também é reconhecer o valor do presente.",
          "Os nossos limites não tiram valor aos dias: lembram-nos quanto eles importam."
        ],
        [
          "A pressa promete conquistar tudo, mas pode fazer-nos perder o essencial.",
          "O dia que vives tornar-se-á memória; procura estar presente nele.",
          "Adiar sempre a alegria pode impedir-te de lhe abrir a porta.",
          "Uma vida mede-se raramente pelo que acumula e muitas vezes pelo que aprende a amar.",
          "Aceitar um limite pode ajudar-te a escolher onde investir a tua energia."
        ],
        [
          "Em que estás a gastar as tuas horas mais preciosas?",
          "O que merece hoje mais da tua presença?",
          "Que pequena alegria estás a adiar e poderias começar hoje?",
          "Se tratasses este dia como um presente e não como uma dívida, o que mudarias?",
          "O que poderias deixar de lado para dar espaço ao essencial?"
        ]
      ]
    },
    {
      category: "As palavras",
      fragments: [
        [
          "A verdade não precisa de crueldade para ser corajosa.",
          "Ouvir até ao fim é uma forma rara e generosa de respeito.",
          "As palavras ditas com raiva podem durar mais do que a própria raiva.",
          "O silêncio pode proteger a dignidade, mas também esconder uma verdade necessária.",
          "Aceitar uma correção é escolher aprender em vez de fingir perfeição."
        ],
        [
          "Falar depressa pode aliviar por um instante e magoar durante muito tempo.",
          "Compreender alguém começa muitas vezes antes de preparares a resposta.",
          "Uma frase pode tornar-se abrigo ou ferida na memória de alguém.",
          "O silêncio nem sempre é paz; por vezes, a paz precisa de uma verdade dita com cuidado.",
          "Mudar de opinião perante uma boa razão é força, não derrota."
        ],
        [
          "As tuas palavras procuram ser justas ou apenas vencer?",
          "Quem poderias ouvir hoje sem interromper?",
          "Que palavras tuas poderão ficar no coração de alguém?",
          "Há uma verdade que possas dizer com firmeza e bondade?",
          "Que conselho útil poderias receber sem te defenderes logo?"
        ]
      ]
    },
    {
      category: "Integridade",
      fragments: [
        [
          "O trabalho honesto constrói uma confiança que nenhum atalho pode comprar.",
          "Os pequenos hábitos moldam muitas vezes o futuro melhor do que as grandes promessas.",
          "O sucesso perde o sentido se te pedir que traias aquilo que sabes ser justo.",
          "A paciência transforma o esforço repetido em competência.",
          "O teu valor como pessoa não se mede pelo que produzes."
        ],
        [
          "Um resultado rápido pode impressionar, mas um trabalho sólido precisa de tempo.",
          "Aquilo que praticas em privado acaba por moldar quem te tornas em público.",
          "O que ganhas à custa da consciência pode custar mais do que imaginas.",
          "O esforço que dá fruto nem sempre é o que faz mais barulho.",
          "Descansar não desfaz o teu trabalho; cuida de quem o realiza."
        ],
        [
          "Que pequeno esforço constante pode tornar o amanhã mais firme?",
          "Que hábito merece ser construído em vez de ficar apenas prometido?",
          "O caminho que segues respeita os valores que queres preservar?",
          "Onde poderias escolher a constância em vez da aparência de rapidez?",
          "Dar-te-ias o mesmo valor se deixasses de medir o teu mérito pelos resultados?"
        ]
      ]
    },
    {
      category: "As relações",
      fragments: [
        [
          "Uma amizade profunda revela-se tanto na escuta como nos bons momentos partilhados.",
          "Perdoar pode libertar o coração sem te obrigar a reconstruir a confiança.",
          "A generosidade dá sem manter secretamente a conta do que recebe.",
          "A presença sincera vale por vezes mais do que um conselho perfeito.",
          "A solidão pode ensinar-te a conhecer-te, mas ninguém foi feito para carregar tudo sozinho."
        ],
        [
          "Os laços duradouros precisam de verdade, tempo e cuidado repetido.",
          "Podes procurar a paz e manter um limite necessário.",
          "Dar por amor fortalece o vínculo; dar por medo de desagradar esgota o coração.",
          "Ficar ao lado de alguém na dificuldade diz baixinho: tu importas.",
          "Pedir ajuda não apaga a tua força; abre espaço para a confiança."
        ],
        [
          "A quem poderias oferecer hoje toda a tua atenção?",
          "Que limite protegeria a tua paz sem te fechar à bondade?",
          "Dás livremente ou tentas comprar afeto em segredo?",
          "Quem precisa de sentir que não foi esquecido?",
          "Que ajuda poderias pedir em vez de carregares tudo em silêncio?"
        ]
      ]
    }
  ]
};

export const quoteThemes = Object.fromEntries(
  Object.keys(baseQuoteThemes).map((language) => [
    language,
    [...baseQuoteThemes[language], ...additionalQuoteThemes[language]]
  ])
);
