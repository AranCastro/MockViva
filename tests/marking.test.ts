import { describe, expect, it } from "vitest";
import { interview } from "@/content/interview";
import { viva } from "@/content/viva";
import { countWords, markQuestion, markSession } from "@/lib/marking";
import { answer, cancelAgain, dontKnow, lastTime, newSession, notHeard, skip, speakLang, reportOf, startAgain } from "@/lib/session";
import type { Pack, Session, Turn } from "@/lib/types";

const settings = { level: "pg", style: "normal", askLang: "tg" } as const;
const start = (pack: Pack): Session => newSession(pack.mode, settings);
const q = (pack: Pack, id: string) => pack.questions.find((x) => x.id === id)!;
const said = (...answers: string[]): Turn => ({
  answers,
  followedUp: null,
  hinted: false,
  outcome: "answered",
});

describe.each([viva, interview])("$mode pack", (pack) => {
  it("has ten questions whose marks add up to 100", () => {
    expect(pack.questions).toHaveLength(10);
    expect(pack.criteria.reduce((n, c) => n + c.marks, 0)).toBe(100);
    for (const c of pack.criteria.filter((c) => c.id !== "clear")) {
      const sum = pack.questions.filter((x) => x.criterion === c.id).reduce((n, x) => n + x.marks, 0);
      expect(sum, c.id).toBe(c.marks);
    }
  });

  it("points every question to words that exist in the file", () => {
    for (const x of pack.questions) {
      const page = pack.pages.find((p) => p.id === x.pageId);
      expect(page, x.id).toBeDefined();
      expect(page!.body.some((line) => line.includes(x.quote)), x.id).toBe(true);
    }
  });

  it("asks in under 30 words, in all three languages", () => {
    for (const x of pack.questions)
      for (const lang of ["en", "tg", "ta"] as const) {
        expect(x.ask[lang].length).toBeGreaterThan(0);
        expect(countWords(x.ask[lang]), `${x.id} ${lang}`).toBeLessThan(30);
      }
  });

  it("gives either a better answer or says the file lacks the fact", () => {
    for (const x of pack.questions) expect(Boolean(x.say) || Boolean(x.gap), x.id).toBe(true);
  });

  it("gives full marks to its own better answers, in both languages", () => {
    for (const x of pack.questions.filter((x) => x.say))
      for (const lang of ["en", "ta"] as const)
        expect(markQuestion(x, said(x.say![lang])).marks, `${x.id} ${lang}`).toBe(x.marks);
  });
});

describe("marking one answer", () => {
  const accuracy = q(viva, "accuracy");

  it("gives the same marks in English, Tanglish and Tamil", () => {
    const en = markQuestion(accuracy, said("I kept 30 percent of the points aside and made a confusion matrix"));
    const tg = markQuestion(accuracy, said("Sir 30% points-ah thaniya vechu confusion matrix potten"));
    const ta = markQuestion(accuracy, said("30% points-ஐ தனியா வெச்சு confusion matrix போட்டேன் சார்"));
    expect(en.marks).toBe(accuracy.marks);
    expect(tg.marks).toBe(en.marks);
    expect(ta.marks).toBe(en.marks);
  });

  it("gives a spoken answer the same marks when its terms come back in Tamil letters", () => {
    const r = markQuestion(accuracy, said("30% பாயிண்ட்ஸை தனியா வெச்சு கன்ஃபியூஷன் மேட்ரிக்ஸ் போட்டேன் சார்"));
    expect(r.marks).toBe(accuracy.marks);
    expect(markQuestion(accuracy, said("95 பர்சென்ட் accuracy வந்தது, test points-ல")).conflict).toBe(true);
  });

  it("marks a weak answer low and names what was missed", () => {
    const r = markQuestion(accuracy, said("Software gave that value."));
    expect(r.verdict).toBe("weak");
    expect(r.marks).toBeLessThan(accuracy.marks / 2);
    expect(r.missed.length).toBeGreaterThan(0);
  });

  it("caps an answer that disagrees with the page", () => {
    const r = markQuestion(accuracy, said("The accuracy was 95% from the confusion matrix on test points kept aside"));
    expect(r.verdict).toBe("weak");
    expect(r.conflict).toBe(true);
  });

  it("clears the disagreement when the follow-up corrects it", () => {
    const r = markQuestion(accuracy, said("It was 95%", "Sorry, 84% is correct, from the confusion matrix on test points kept aside"));
    expect(r.conflict).toBe(false);
    expect(r.marks).toBe(accuracy.marks);
  });

  it("gives no mark, not zero, when the answer was not heard", () => {
    expect(markQuestion(accuracy, { ...said(), outcome: "unheard" }).marks).toBeNull();
    expect(markQuestion(accuracy, { ...said(), outcome: "skipped" }).marks).toBe(0);
  });
});

describe("session rules", () => {
  const short = "Yes sir";
  const long = "This is a long answer that does not say very much about the project at all";

  it("asks one follow-up on a short answer, then moves on", () => {
    let s = answer(start(viva), viva, short);
    expect(s.prompt).toBe("followup");
    expect(s.index).toBe(0);
    s = answer(s, viva, short);
    expect(s.index).toBe(1);
    expect(s.prompt).toBe("question");
    expect(s.turns[viva.questions[0].id].answers).toEqual([short, short]);
  });

  it("stops after two follow-ups in a session", () => {
    let s = start(viva);
    for (let i = 0; i < 4; i++) s = answer(s, viva, short);
    expect(s.followUpsUsed).toBe(2);
    expect(s.index).toBe(2);
    s = answer(s, viva, short);
    expect(s.index).toBe(3);
  });

  it("asks about a difference from the page", () => {
    let s = start(viva);
    s.index = viva.questions.findIndex((x) => x.id === "accuracy");
    s = answer(s, viva, "We got an accuracy of 95% from the software after running the model twice");
    expect(s.prompt).toBe("conflict");
  });

  it("hints once, then moves on", () => {
    let s = dontKnow(start(viva), viva);
    expect(s.prompt).toBe("hint");
    s = dontKnow(s, viva);
    expect(s.index).toBe(1);
    expect(s.turns[viva.questions[0].id].outcome).toBe("skipped");
  });

  it("keeps the first answer if the student cannot answer the follow-up", () => {
    let s = answer(start(viva), viva, short);
    s = dontKnow(s, viva);
    expect(s.index).toBe(1);
    expect(s.turns[viva.questions[0].id].outcome).toBe("answered");
  });

  it("finishes after the tenth question", () => {
    let s = start(viva);
    for (let i = 0; i < 10; i++) s = answer(s, viva, long);
    expect(s.finished).toBe(true);
  });

  it("answers one question again and remembers the old marks", () => {
    let s = start(viva);
    for (let i = 0; i < 10; i++) s = answer(s, viva, long);
    const before = markSession(viva, s).total!;
    s = startAgain(s, viva, "accuracy");
    expect(s.finished).toBe(false);
    s = answer(s, viva, q(viva, "accuracy").say!.en);
    expect(s.finished).toBe(true);
    expect(s.again).toBeNull();
    expect(s.backTo).toBe("accuracy");
    expect(s.turns.accuracy.before).toBeLessThan(10);
    expect(markSession(viva, s).total!).toBeGreaterThan(before);
  });
});

it("puts the old answer back when the student leaves without a new one", () => {
  let s = start(viva);
  for (let i = 0; i < 10; i++) s = answer(s, viva, "This is a long answer that does not say very much about the project");
  const back = cancelAgain(startAgain(s, viva, "accuracy"));
  expect(back.turns).toEqual(s.turns);
  expect(back.finished).toBe(true);
});

describe("marking a session", () => {
  it("gives 100 for the best answers and leaves unheard questions out", () => {
    let s = start(viva);
    for (const x of viva.questions) s = x.id === "aim" ? notHeard(s, viva) : answer(s, viva, x.say?.en ?? "300 flooded and 300 non-flooded points, split 70:30 for training and testing");
    const r = markSession(viva, s);
    expect(r.counted).toBe(9);
    expect(r.total).toBe(100);
  });

  it("gives zero when everything is skipped", () => {
    let s = start(viva);
    for (let i = 0; i < 10; i++) s = skip(s, viva);
    expect(s.finished).toBe(true);
    expect(markSession(viva, s).total).toBe(0);
  });

  it("gives no total when nothing was heard", () => {
    let s = start(viva);
    for (let i = 0; i < 10; i++) s = notHeard(s, viva);
    expect(markSession(viva, s).total).toBeNull();
  });
});

describe("speaking and improving", () => {
  it("listens in the question language until the student chooses", () => {
    expect(speakLang(newSession("viva", { ...settings, askLang: "en" }))).toBe("en");
    expect(speakLang(start(viva))).toBe("ta");
    expect(speakLang({ ...newSession("viva", { ...settings, askLang: "en" }), speakLang: "ta" })).toBe("ta");
  });

  it("remembers what the old answer left out, only while answering again", () => {
    const s: Session = { ...start(viva), finished: true, turns: { accuracy: said("Software gave that value.") } };
    expect(lastTime(s, viva)).toBeNull();
    const again = startAgain(s, viva, "accuracy");
    expect(lastTime(again, viva)!.missed.length).toBeGreaterThan(0);
    expect(lastTime(cancelAgain(again), viva)).toBeNull();
  });
});

it("keeps the old answer when the new one is not heard", () => {
  const all = Object.fromEntries(viva.questions.map((x) => [x.id, said(x.say!.en)]));
  const s: Session = { ...start(viva), finished: true, turns: { ...all, accuracy: said("Software gave that value to me.") } };
  const after = notHeard(startAgain(s, viva, "accuracy"), viva);
  expect(after.turns.accuracy).toEqual(s.turns.accuracy);
  expect(markSession(viva, after).total).toBe(markSession(viva, s).total);
  expect(after).toMatchObject({ finished: true, again: null, backTo: "accuracy" });
});

describe("the report while one question is answered again", () => {
  const all = Object.fromEntries(viva.questions.map((x) => [x.id, said(x.say!.en)]));
  const done: Session = { ...start(viva), finished: true, turns: { ...all, accuracy: said("Software gave that value to me.") } };

  it("stays, with the old marks", () => {
    const shown = reportOf(startAgain(done, viva, "accuracy"))!;
    expect(shown.finished).toBe(true);
    expect(markSession(viva, shown).total).toBe(markSession(viva, done).total);
  });
  it("is the finished session itself when nothing is being answered again", () => {
    expect(reportOf(done)).toBe(done);
  });
  it("is not there before the first ten answers are done", () => {
    expect(reportOf(start(viva))).toBeNull();
  });
});
