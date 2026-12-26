import { describe, expect, it } from "vitest";
import { packs } from "@/content";
import { markQuestion } from "@/lib/marking";
import type { Mode, Turn } from "@/lib/types";

const said = (...answers: string[]): Turn => ({ answers, followedUp: null, hinted: false, outcome: "answered" });
const mark = (mode: Mode, id: string, ...answers: string[]) =>
  markQuestion(packs[mode].questions.find((q) => q.id === id)!, said(...answers));

/** The same good answer to every question: in Tamil, and in Tanglish typed with English letters. */
const fair: [Mode, string, string, string][] = [
  ["viva", "opening", "வெள்ளம் வந்த இடங்களை செயற்கைக்கோள் படம் வெச்சு கண்டுபிடிச்சேன், துல்லியம் 84 சதவீதம்", "Vellam vandha edatha satellite padam vechu map panninen, thulliyam 84 percent"],
  ["viva", "aim", "மழைக்காலத்துல மேகம் மறைக்கும், நிவாரண குழுக்களுக்கு இது உதவும்", "Mazhai kaalathula megam maraikkum, nivarana kuzhukkalukku idhu udhavum"],
  ["viva", "literature", "ட்வெல் ஆய்வு தான் நெருக்கம், நான் உயரத்தையும் சேர்த்தேன்", "Twele study thaan nerukkam, naan uyarathaiyum serthen"],
  ["viva", "data", "ரேடார் மேகத்தை தாண்டி போகும், இரவுலயும் வேலை செய்யும்", "Radar megatha thaandi pogum, raathiriyum velai seiyum"],
  ["viva", "why-rf", "வெவ்வேறு அலகு இருக்கிற அடுக்குகளை சேர்க்கும், ஒவ்வொண்ணோட முக்கியத்துவமும் தெரியும்", "Vera vera units irukkura layers-a serkkum, ovvoru layer-oda mukkiyathuvam kaattum"],
  ["viva", "samples", "ரெண்டு வகையிலயும் சமமா எடுத்தேன், 30 சதவிகிதம் சோதனைக்கு வெச்சேன்", "Rendu vagailayum samama edutthen, 30 sadhaveedham sodhanaikku vechen"],
  ["viva", "accuracy", "180 புள்ளிகளை தனியா வெச்சு ஒப்பிட்டேன், பிழை அணி போட்டேன்", "Points thaniya vechu compare pannen, confusion matrix potten"],
  ["viva", "area", "தாழ்வான இடம், ஆத்துக்கு பக்கத்துல இருக்கு", "Thaazhvaana edam, aathukku pakkathula irukku"],
  ["viva", "limits", "ஒரே ஒரு வெள்ளம் தான் பார்த்தேன், குறுகலான தெருவுல தப்பா வரலாம்", "Ore oru vellatha mattum study pannen, theruvula miss aagum"],
  ["viva", "next", "வேற வருஷ வெள்ளத்துல பார்ப்பேன், மழை அளவு சேர்ப்பேன்", "Vera varusha vellathula test pannuven, mazhai data serpen"],
  ["interview", "yourself", "முதுகலை படிச்சேன், வெள்ளம் பத்தி ஆய்வு செஞ்சேன், இந்த வேலை வேணும்", "Naan M.Sc. padichen, vellam pathi aaivu senjen, indha velai venum"],
  ["interview", "python", "ஒரு நிரல் எழுதினேன், அதனால நேரம் மிச்சம் ஆச்சு", "Oru script ezhudhinen, adhanala neram micham aachu"],
  ["interview", "gee", "சென்டினல் தரவு எடுத்தேன், முதல்ல தேதி வெச்சு வடிகட்டினேன்", "Sentinel data eduthen, mudhalla thedhi vechu vadikattinen"],
  ["interview", "internship", "இடைவெளி இருக்கான்னு பார்த்தேன், மூல வரைபடத்தோட ஒப்பிட்டேன்", "Idaiveli irukkaanu paathen, moola varaipadathoda oppittu paathen"],
  ["interview", "project", "எந்த இடம் தண்ணில இருக்குன்னு கண்டுபிடிச்சேன், 100-ல 84 தடவை சரி", "Endha edam thannila irukku nu kandupidichen, 100-la 84 thadava sari"],
  ["interview", "group", "நான் பாதி இடங்களை சேகரிச்சேன்", "Naan paadhi points collect pannen"],
  ["interview", "sql", "SQL இன்னும் தெரியாது, ஒரு மாசத்துல கத்துக்குவேன்", "SQL innum theriyadhu, aana oru maasathula kathukaren"],
  ["interview", "crs", "அது பாகையில இருக்கு, மீட்டருக்கு மாத்துவேன்", "Adhu degrees-la irukku, meter-ku maathuven"],
  ["interview", "deadline", "ஒரு தடவை தாமதம் ஆச்சு, guide கிட்ட சொன்னேன், இப்போ முன்னாடியே ஆரம்பிக்கிறேன்", "Oru thadava thaamadham aachu, guide kitta sonnen, ippo munnadiye aarambikkiren"],
  ["interview", "questions", "முதல் மாசம் என்ன வேலை இருக்கும்?", "Mudhal maasam enna velai irukkum?"],
];

describe("no language loses marks", () => {
  it.each(fair)("%s %s", (mode, id, tamil, tanglish) => {
    const full = packs[mode].questions.find((q) => q.id === id)!.marks;
    expect(mark(mode, id, tamil).marks, tamil).toBe(full);
    expect(mark(mode, id, tanglish).marks, tanglish).toBe(full);
  });

  it("marks terms heard in Tamil letters like the same terms in English letters", () => {
    expect(mark("viva", "accuracy", "டெஸ்ட் பாயிண்ட்ஸ் வெச்சு கன்ஃபியூஷன் மேட்ரிக்ஸ் போட்டேன் சார்").marks).toBe(10);
    expect(mark("viva", "samples", "ஈக்வல் பாயிண்ட்ஸ் எடுத்தேன், 30 பர்சென்ட் டெஸ்டிங்").marks).toBe(8);
  });
});

describe("saying it was not done earns nothing", () => {
  it.each([
    ["viva", "accuracy", "I did not do any testing and I never made a confusion matrix."],
    ["viva", "accuracy", "I didn't do testing, confusion matrix or Kappa."],
    ["viva", "accuracy", "Confusion matrix பண்ணலை சார், testing-உம் செய்யவில்லை"],
    ["viva", "accuracy", "Confusion matrix pannala sir, testing-um pannala"],
    ["viva", "data", "I don't know about cloud or night."],
    ["viva", "why-rf", "I did not compare with SVM and I do not know the importance of the layers."],
    ["interview", "gee", "I have never used Sentinel or any filter."],
    ["viva", "accuracy", "Testing? No sir. Confusion matrix is not there."],
    ["viva", "accuracy", "I wanted to do a confusion matrix but had no time."],
    ["interview", "gee", "GEE use panninadhe illa sir, filter-um theriyadhu"],
  ] as [Mode, string, string][])("%s %s: %s", (mode, id, text) => {
    expect(mark(mode, id, text).marks).toBe(0);
  });

  it.each([
    ["viva", "area", "It is on high land far from the river, elevation above 50 m."],
    ["viva", "limits", "There is no weak part in this single perfect work, it covers every street."],
    ["interview", "crs", "I measure it directly in degrees, no need to convert."],
    ["interview", "deadline", "I have never missed a deadline in my life, so far."],
    ["viva", "data", "No idea about radar, cloud, night, all my friend did"],
  ] as [Mode, string, string][])("%s %s stays weak: %s", (mode, id, text) => {
    expect(mark(mode, id, text).verdict).toBe("weak");
  });

  it.each([
    ["viva", "data", "I did not use ordinary images because clouds hide the ground, and radar works at night."],
    ["viva", "data", "மேகம் இருக்கிறதால சாதாரண photo use பண்ணலை, radar ராத்திரியும் வேலை செய்யும்"],
    ["viva", "aim", "We wanted to see the flood through cloud, for the relief teams."],
    ["viva", "aim", "We cannot see the ground through cloud in the monsoon, and relief teams need the map."],
    ["viva", "why-rf", "I did not use SVM because it is slow. Random Forest combines different units."],
    ["viva", "limits", "I did not test it on another year, and it may miss narrow streets."],
    ["viva", "accuracy", "I did not guess. I kept 180 points aside and made a confusion matrix."],
    ["interview", "sql", "I have not used SQL yet, but I will learn it in one month."],
    ["interview", "deadline", "I did not finish on time, so I was late. I told my guide, and now I plan earlier."],
    ["viva", "area", "It is near the river and the land is not high."],
    ["viva", "area", "ஆத்தங்கரை பக்கம், பள்ளமான பகுதி"],
    ["viva", "next", "அடுத்த வருஷ வெள்ளத்தோட சோதிப்பேன், மழை தரவும் சேர்ப்பேன்"],
    ["viva", "why-rf", "It is good with small training data and shows which layer matters. SVM needs more tuning."],
    ["viva", "data", "Radar goes through cloud, night images are also there, no problem."],
    ["viva", "limits", "We have not validated on another flood, and buildings hide water from radar."],
    ["viva", "limits", "Oru varusha vellam mattum thaan, narrow streets-la radar miss pannum"],
    ["viva", "next", "Innoru flood year-la test pannanum, rainfall data add pannanum"],
    ["viva", "accuracy", "We did not use the training points. We tested on 180 separate points and got a Kappa of 0.68."],
  ] as [Mode, string, string][])("%s %s keeps full marks: %s", (mode, id, text) => {
    const m = mark(mode, id, text);
    expect(m.marks).toBe(m.question.marks);
  });
});

describe("a number that differs from the page", () => {
  it.each([
    "The accuracy was 75% from the confusion matrix on 180 test points",
    "Accuracy was 70% on the test points and confusion matrix.",
    "We got 100% accuracy on the test points with a confusion matrix.",
    "Accuracy was ninety five percent on test points, confusion matrix.",
    "துல்லியம் 95 சதவிகிதம், confusion matrix போட்டேன், 180 points",
    "அக்யூரசி 75 பர்சென்ட், கன்ஃபியூஷன் மேட்ரிக்ஸ் போட்டேன்",
  ])("is noticed: %s", (text) => {
    const m = mark("viva", "accuracy", text);
    expect(m.conflict).toBe(true);
    expect(m.verdict).toBe("weak");
  });

  it("is noticed in the interview too", () => {
    expect(mark("interview", "project", "I found the flooded places and it was right 75 times out of 100").conflict).toBe(true);
    expect(mark("interview", "project", "I found the flooded places and it was right 84 times out of 100").conflict).toBe(false);
  });

  it.each([
    "I kept 30% of the points aside and used 70% for training. Accuracy was 84% from the confusion matrix.",
    "To check accuracy I kept 30% of the points aside and made a confusion matrix.",
    "We got eighty four percent on the test points with a confusion matrix.",
    "180 test points and a confusion matrix, with a 95% confidence interval.",
    "I used 180 test points and a confusion matrix. Producer's accuracy of the flooded class was 88%.",
    "I am 100% sure sir, I kept 180 points aside and made a confusion matrix.",
  ])("is not seen where there is none: %s", (text) => {
    const m = mark("viva", "accuracy", text);
    expect(m.conflict).toBe(false);
    expect(m.marks).toBe(10);
  });

  it("is cleared when the next answer gives the right number", () => {
    expect(mark("viva", "accuracy", "Accuracy 75 percent, confusion matrix, 180 test points", "Sorry, 84 percent").conflict).toBe(false);
  });
});
