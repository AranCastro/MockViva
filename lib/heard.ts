/**
 * Speech in Tamil often comes back with English terms in Tamil letters, such as
 * "கன்ஃபியூஷன் மேட்ரிக்ஸ்". Marking looks for the English spelling, so these are
 * put back into English first. Spellings vary, so each term lists the usual ones,
 * written without ஃ. Longer terms come before the terms inside them.
 */
const terms: [english: string, spellings: RegExp][] = [
  ["random forest", /ர[ாே]ண்டம்\s*பா?ரெ?ஸ்ட்/g],
  ["sentinel", /செ[ன்]*டி[னன]ெ?ல்/g],
  ["satellite", /ச[ாே]ட்டி?லைட்|ச[ாே]ட்டலைட்/g],
  ["landsat", /ல[ாே][ன்ண்]*ட்ச[ாே]ட்/g],
  ["radar", /ர[ாே]?டார்/g],
  ["flood", /ப[ி்][ளல]ட்/g],
  ["elevation", /எ[லெ]ி?வ[ேெ]ஷன்|எலிவேசன்/g],
  ["threshold", /த்?ி?ரெஷ்?ஹ?ோல்ட்/g],
  ["classifier", /[கக்]்?ி?ளா[சஸ]ி?ி?பையர்/g],
  ["training", /[டட்]்?ி?ரெயி?ய?்?னிங்/g],
  ["train", /[டட்]்?ி?ரெய்ன்/g],
  ["testing", /டெஸ்டிங்/g],
  ["test", /டெஸ்ட்/g],
  ["point", /பாயி?ண்ட்/g],
  ["confusion", /கன்பி?்?யூ[ஷச]ன்/g],
  ["matrix", /ம[ாேெ]ட்ரிக்ஸ்/g],
  ["kappa", /கா?ப்பா/g],
  ["percent", /பெ?ர்[சஸ]ெ?ன்ட்|பெ?ர்[சஸ]ெ?ன்டேஜ்|சத(வீ|வி[கஹ]ி)த(ம்)?|விழுக்காடு/g],
  ["cloud", /க்?ி?ள(வு|வ்|ௌ)ட்/g],
  ["monsoon", /மான்சூன்/g],
  ["relief", /ரிலீப்/g],
  ["ward", /வார்ட்|வார்டு/g],
  ["planning", /ப[ி்]ளானிங்/g],
  ["night", /நைட்/g],
  ["split", /ஸ்ப[ி்]ளிட்/g],
  ["equal", /ஈக்வல்/g],
  ["combine", /கம்பைன்/g],
  ["different", /டிப்?ப?ரெ?ன்ட்/g],
  ["units", /யூனிட்ஸ்?/g],
  ["importance", /இம்பார்ட்ட?ெ?ன்ஸ்/g],
  ["river", /ரிவர்/g],
  ["street", /ஸ்ட்ரீட்/g],
  ["building", /பில்டிங்/g],
  ["rain", /ரெய்ன்|ரெயின்/g],
  ["field", /பீல்ட்/g],
  ["ground", /க[ி்]ரவுண்ட்/g],
  ["project", /ப[ி்ு]ரா?ஜெக்ட்/g],
  ["internship", /இ[ன்ண்]*டர்ன்ஷிப்/g],
  ["degree", /டிகிரி/g],
  ["analyst", /அனலிஸ்ட்/g],
  ["python", /பைத்?தான்/g],
  ["script", /ஸ்க[ி்]ரிப்ட்/g],
  ["filter", /பில்டர்/g],
  ["export", /எக்ஸ்போர்ட்/g],
  ["overlap", /ஓவர்ல[ாே]ப்/g],
  ["gap", /கேப்/g],
  ["original", /ஒரிஜினல்/g],
  ["compare", /கம்பேர்/g],
  ["supervisor", /சூப்பர்வைசர்/g],
  ["course", /கோர்ஸ்/g],
  ["practice", /ப[ி்]ராக்டிஸ்/g],
  ["convert", /கன்வெ?ர்ட்/g],
  ["accuracy", /[அஆ]க்[கி]?யு?ூ?ரசி|துல்லிய[மத]?்?/g],
  ["check", /செக்/g],
  ["team", /டீம்/g],
];

/**
 * Tanglish typed with English letters, such as "megam" for மேகம். Each word is put
 * into Tamil letters, so one Tamil pattern in the content serves both ways of writing.
 */
const tanglish: [tamil: string, spellings: RegExp][] = [
  ["வேற வருஷம்", /\b(vera|veru|veroru|innoru|adutha)\s+(varush|varsh|aand)\w*/gi],
  ["வெவ்வேறு", /\b(vera\s+vera|veru\s+veru|vevver)\w*/gi],
  ["பண்ணலை", /\b(pann?a|seyy?a|seiyy?a|edukka|poda|paakka|paarkka)l(a|ai|e|ey)?\b|\b(pann?a|seyy?a|seiyy?a)v[ae]\s*illa\w*/gi],
  ["எனக்கு", /\b(enakku|enaku)\b/gi],
  ["தெரியாது", /\bther(i|iy)[ay](th|dh|d)\w*|\btheriyala\w*/gi],
  ["வெள்ளம்", /\bvell(a|am|ath|adh)\w*/gi],
  ["மேகம்", /\bmeg(a|h)\w*/gi],
  ["மழை", /\bmazh?ai?\w*/gi],
  ["இரவு", /\braa?th?iri\w*|\biravu\w*/gi],
  ["தாழ்வு", /\bthaa?(zh|l)v\w*/gi],
  ["ஆத்து", /\baa(thu|tru|rr?u)\w*/gi],
  ["உயரம்", /\buyar\w*/gi],
  ["நிவாரணம்", /\bniv(a|aa)ran\w*/gi],
  ["உதவி", /\bu(dh|th)av\w*/gi],
  ["முக்கியத்துவம்", /\bmukk?iyath\w*/gi],
  ["சமம்", /\bsama(m|ma|maa|maana)?\b/gi],
  ["சதவீதம்", /\bsa(dh|th)a?v(ee|i|ih|igi)(dh|th)\w*/gi],
  ["சோதனை", /\bso(dh|th)an\w*/gi],
  ["தனியா", /\bthaniy\w*/gi],
  ["ஒரே", /\bore\s+(oru|or|our)\b/gi],
  ["ஆத்து", /ஆத்தங்கர\S*|ஆற்றங்கர\S*/g],
  ["ஒரு வருஷம்", /\boru\s+(varush|varsh)\w*/gi],
  ["மட்டும்", /\bmatt?um\b/gi],
  ["இன்னொரு", /\b(innoru|innooru|veroru)\b/gi],
  ["தெரு", /\btheru(v\w*|kk\w*|la)?\b/gi],
  ["கட்டிடம்", /\bkattid\w*/gi],
  ["நேர்ல", /\bner(il|la|ula|adiya)\b/gi],
  ["முன்னாடி", /\bmunn(aa|a)di\w*/gi],
  ["படிச்சேன்", /\bpadi(ch|th)\w*/gi],
  ["வேலை", /\bvelai\w*|\bvela\b/gi],
  ["எழுதினேன்", /\be(zh|l)u(dh|th)\w*/gi],
  ["உருவாக்கினேன்", /\buruvaak?k\w*/gi],
  ["நேரம்", /\bneram\w*/gi],
  ["ஒப்பிட்டு", /\boppi(t|d)\w*/gi],
  ["இடைவெளி", /\bidaivel\w*/gi],
  ["வடிகட்டி", /\bvadi\s?ka(tt?)\w*/gi],
  ["தேதி", /\bthe(dh|th)i\w*/gi],
  ["மறுபடி", /\bmarubad\w*/gi],
  ["தண்ணி", /\bthann(i|eer)\w*/gi],
  ["நான்", /\bnaan\b/gi],
  ["பாதி", /\bpaa(dh|th)i\b/gi],
  ["கத்துக்க", /\bkath?th?uk\w*/gi],
  ["மாசம்", /\bmaa?sa(m|th)\w*|\bmaa(dh|th)am\w*/gi],
  ["மாத்த", /\bmaa(th|tr)(u|a|in)\w*/gi],
  ["தாமதம்", /\bthaa?ma(dh|th)\w*/gi],
  ["சொன்னேன்", /\bsonn(en|ae)\w*/gi],
  ["கேட்டேன்", /\bkett(en|ae)\w*/gi],
  ["இப்போ", /\bipp(o|a)\w*/gi],
  ["என்ன", /\b(enna|yenna)\b/gi],
  ["எப்படி", /\b(epdi|eppadi|yeppadi)\b/gi],
  ["துல்லியம்", /\bthulliy\w*/gi],
];

const ones = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const tens = ["twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const spokenNumber = new RegExp(`\\b(${tens.join("|")})(?:[\\s-]+(${ones.join("|")}))?\\b`, "gi");

/** "eighty four percent" and "84 times out of 100" both become "84 percent". */
const numbers = (text: string) =>
  text
    .replace(spokenNumber, (_, ten: string, one?: string) =>
      String((tens.indexOf(ten.toLowerCase()) + 2) * 10 + (one ? ones.indexOf(one.toLowerCase()) + 1 : 0)),
    )
    .replace(/\b(one |a )?hundred (?=percent|per cent|%)/gi, "100 ")
    .replace(/\b(\d+(?:\.\d+)?)\s*(?:times?\s+)?(?:out of|in)\s+(?:every\s+)?100\b/gi, "$1 percent")
    .replace(/\b100\s*-?\s*(?:ல|la|kku|க்கு)\s+(\d+(?:\.\d+)?)(?!\d)/gi, "$1 percent");

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const tidy = (text: string) => text.replace(/\s+/g, " ").trim();

/** The answer as said, followed by the same answer with its terms in English where they differ. */
export function withEnglishTerms(text: string): string {
  let out = numbers(text);
  for (const [tamil, spellings] of tanglish) out = out.replace(spellings, ` ${tamil} `);
  if (/[\u0B80-\u0BFF]/.test(out)) {
    out = out.replace(/ஃ/g, "");
    for (const [english, spellings] of terms) out = out.replace(spellings, ` ${english} `);
  } else if (out === text) return text;
  return `${tidy(text)}. ${tidy(out)}`;
}

/** Where one statement ends and the next begins, in all three ways of answering. */
const breaks =
  /([.;!?](?=\s|$)|\n+|,(?!\d)|\b(?:but|because|since|so|then|instead|though|although|however|while|aana|aanaa|adhanala|athanala|yenna)\b|ஆனால்?|அதனால|ஏன்னா|ஏனென்றால்|\band (?=(?:i|we|it|they|then|used|made|kept|took|compared)\b))/i;

/** Tamil gives the reason first, so a reason is kept apart from what follows it. */
const reasons = /(\S*(?:தால|தால்|னால|னால்|ந்தா|ும்போது|dhaala|thaala|dhala|thala|irundha|irukkumbodhu))(?=\s)/g;

const did =
  "do|did|use|used|make|made|know|known|test|tested|check|checked|compare|compared|understand|understood|remember|try|tried|calculate|calculated|measure|measured|build|built|write|written|learn|learnt|learned|study|studied|work|worked|keep|kept|split|divide|divided|take|took|taken|add|added|create|created|verify|verified|validate|validated|train|trained|filter|filtered|export|exported|find|found|have any";
const notDone = [
  new RegExp(`\\b(?:i|we)\\s+(?:\\w+\\s+)?(?:did ?n['’]?t|did not|do not|don['’]?t|have not|haven['’]?t|had not|hadn['’]?t)\\s+(?!only|just)(?:\\w+\\s+)?(?:${did})\\b`, "i"),
  new RegExp(`\\b(?:i|we)\\s+(?:have\\s+)?never\\s+(?:\\w+\\s+)?(?:${did})\\b`, "i"),
  /\b(i|we) (forgot|can ?not (say|explain|remember|recall|tell)|can['’]?t (say|explain|remember|recall|tell))\b/i,
  /\b(no idea|not (really )?(sure|aware)|no need (to|for|of)|don['’]?t know|(there was |did |with)?(no|out) (any )?(testing|validation|confusion matrix|kappa))\b/i,
  /\b(had|have|was|got) no time\b|\b(is|was|were|are) not (there|done|made)\b|\bnot (done|made)\b(?! by)/i,
  /\?\s*(no|illa|இல்ல|இல்லை)\b/i,
  /\b(panni?na|seij?a|eduth?a|vech?a)(dhe|the|dhu|de)?\s*illa\w*|(பண்ணின|செஞ்ச|எடுத்த|வெச்ச)(தே|து)?\s*இல்ல/i,
  /(பண்ண|செய்ய|எடுக்க|போட|பாக்க|பார்க்க|பயன்படுத்த|உருவாக்க|எழுத|சரிபார்க்க|ஒப்பிட)(ல|லை|லைங்க|லே|வில்லை|வே\s*இல்ல\S*)(?=[\s.,!?]|$)/,
  /எனக்கு.*(தெரியாது|தெரியல|தெரியவில்லை)|(பத்தி|பற்றி).*(தெரியாது|தெரியல|தெரியவில்லை)/,
];
/** "I wanted to ... but ...": it was not done. Without the "but" it is an aim. */
const wished = /\b(i|we) (wanted|planned|meant|hoped) to\b/i;
/** "The ground is not visible (தெரியாது) in the photo" is a fact, not an admission. */
const unknown = /(தெரியாது|தெரியலை?|தெரியவில்லை)/;
const seen = /photo|image|picture|satellite|map|படம்|படத்|மேக|மழை|cloud/i;

/**
 * The answer without the statements that say something was not done or is not known.
 * "I never made a confusion matrix" must not earn the mark for a confusion matrix.
 */
export function claimed(text: string): string {
  const parts = text
    .replace(/\?\s+(?=(no|illa|இல்ல|இல்லை)(?![a-z]))/gi, "?")
    .replace(reasons, "$1,")
    .split(breaks);
  let kept = "";
  let dropped = false;
  for (let i = 0; i < parts.length; i += 2) {
    const part = parts[i];
    const read = withEnglishTerms(part);
    const denied = notDone.some((re) => re.test(read)) || (unknown.test(read) && !seen.test(read)) || (wished.test(part) && /but/i.test(parts[i + 1] ?? ""));
    // "I did not do testing, confusion matrix or Kappa": the list goes on after the comma.
    const list = /\b(or|nor)\b/i.test(part) || (parts[i - 1] === "," && countWords(part) === 1);
    const goesOn: boolean = dropped && list && !/\b(i|we|it|they|this|that|is|was|are|were)\b/i.test(part);
    dropped = denied || goesOn;
    if (!dropped) kept += part;
    kept += parts[i + 1] ?? "";
  }
  return kept;
}

const other = /confiden|producer|user['’]?s|precision|recall|kappa|training|svm|sure|certain|target|required|minimum|acceptable|other stud|previous/i;

/** The accuracy figures a student gives, as percentages. Shares of points, such as 30%, are not accuracy. */
export function accuracyGiven(text: string): number[] {
  const found: number[] = [];
  for (const part of withEnglishTerms(text).split(/[.;!?](?=\s|$)|,(?!\d)|\b(?:and|but|with)\b/i)) {
    if (other.test(part)) continue;
    const near = [
      /accura\w*(?:(?!kept|keep|use|took|split|aside|check|test|compar|point)\D){0,25}?(\d+(?:\.\d+)?)\s*(?:%|percent|per cent)/gi,
      /(\d+(?:\.\d+)?)\s*(?:%|percent|per cent)\s*(?:overall |classification |is |was )?(?:accura|correct|right|சரி|sari)/gi,
      /(?:correct|right|சரி)\s+(\d+(?:\.\d+)?)\s*(?:%|percent|per cent)/gi,
      // In these questions a bare figure this high can only be the accuracy.
      /\b((?:[89]\d|100)(?:\.\d+)?)\s*(?:%|percent|per cent)/gi,
    ];
    for (const re of near) for (const m of part.matchAll(re)) found.push(Number(m[1]));
  }
  return [...new Set(found)];
}
