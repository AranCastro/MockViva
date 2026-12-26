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
  ["percent", /பெ?ர்[சஸ]ெ?ன்ட்|பெ?ர்[சஸ]ெ?ன்டேஜ்/g],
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
  ["check", /செக்/g],
  ["team", /டீம்/g],
];

/** The answer as said, followed by the same answer with its terms in English. */
export function withEnglishTerms(text: string): string {
  if (!/[\u0B80-\u0BFF]/.test(text)) return text;
  let out = text.replace(/ஃ/g, "");
  for (const [english, spellings] of terms) out = out.replace(spellings, ` ${english} `);
  return `${text} ${out}`;
}
