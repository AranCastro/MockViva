# Viva Ready: UI build plan, stage 0

**Goal:** a working demo of every student-facing screen, for both modes, that a
student can finish on a phone without help.

## Scope

| In | Out (later stages) |
|---|---|
| Home, add file, check summary, free questions, offer, voice check, session, marked report | Reading the student's own file |
| One sample report and one sample resume | AI questions and AI marking |
| Typed answers; spoken answers where the browser supports them | Sarvam speech, sign-in, payment, server storage |
| English and Tamil screens; questions in English, Tanglish and Tamil | Consent tick boxes (nothing is sent anywhere yet, so there is nothing to consent to) |

## Approaches considered

1. **Clickable mock-up only.** Quick, but students cannot answer, so it cannot test the product.
2. **Working demo on fixed sample content, with marking by key points.** *Chosen.* Students
   can go through the whole flow, it costs nothing per user, and the screens carry
   over unchanged when AI replies replace the sample content.
3. **Full build with AI, speech and payment.** Needs accounts and keys, and should wait until
   the questions have been judged useful.

## Design direction

- **Colour:** white paper, black print and neutral greys. Blue is the student's pen: buttons,
  links, good points and the report cover. Red is the examiner's pen: remarks and marks only.
  Hints and quoted lines have a pale blue wash. Gradients are used only to shade the book.
- **Red pen:** remarks are drawn on the student's own page. Red is used for nothing else.
- **Answer booklet:** the score is the marks grid from the front of an answer booklet.
- **One 3D object:** the bound report. It opens on the home screen, waits closed on the
  add-file screen, and turns a page when the question changes. It is drawn with CSS, because a
  3D library would exceed the 300 KB limit for the first page. Students who ask their device
  for less motion see it already open, with no movement.
- **Answer box:** ruled like an answer booklet, with its margin line.
- Everything else is plain: one typeface family (Anek), one main action per screen.

## Changes to the original wireframes

| Change | Reason |
|---|---|
| Marks grid at the top of the report; each box opens its remark | The student finds the weak answer in one tap |
| "See page 22" during the session; page stays open on a computer | Students hold their own report in a real viva |
| Settings change a sample question at once | "Strict" and "Tanglish" mean little without an example |
| The three free questions count towards the ten | Nobody answers the same question twice |
| Microphone is asked for before question 1, with steps to turn it on if blocked | Speaking is the real skill, so the free questions should use it |
| Student chooses the language they will speak, apart from the question language | An English question may be answered in Tamil |
| "Think first" gives 30 seconds and a three-line plan | A short pause gives a better answer than a rushed one |
| Answering again shows what the last answer left out | The student knows what to improve before speaking |
| English terms heard in Tamil letters are matched to English | A spoken answer must earn the same marks as a typed one |
| "I did not do it" earns nothing, and a different accuracy figure is questioned | Naming a term must not earn the mark for using it |
| An unfinished session is offered before a new one replaces it | Starting again must not delete answers by surprise |
| An answer not given yet is saved | Pausing or reloading loses nothing |
| The report stays open to read while one question is answered again | A finished report must not seem lost |
| Text follows the browser's text size; very large text gets its own layout | Readers who need large text must reach every word and button |
| Recognised speech can be corrected before it is given | Wrong recognition must not cost marks |
| "Answer this again" shows old and new marks | Improvement is visible |

## Structure

- `content/`: sample packs. Replace these files to change the sample report.
- `lib/marking.ts`, `lib/session.ts`: pure rules for marks, hints and follow-ups, with tests.
- `lib/heard.ts`: reads Tamil, Tanglish and spoken spellings, and leaves out what the student says was not done.
- `lib/saved.ts`: checks saved answers when they are read, and leaves out damaged ones.
- `lib/store.ts`: answers saved on the device, so a refresh or lost connection loses nothing.
- `components/`, `app/[mode]/`: screens, shared by both modes.

## Rules the tests enforce

- Every question points to a page, and its quoted words are found on that page.
- Marks add up to 100 in both modes.
- The same answer earns the same marks in English, Tamil and Tanglish.
- A question that was not heard clearly is left out of the total.
- At most two follow-ups in a session, and one hint per question.
