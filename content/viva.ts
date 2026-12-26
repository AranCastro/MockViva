import type { Pack } from "@/lib/types";

/**
 * Sample report, written for this demo. The study and its figures are invented.
 * The three works cited in it are real:
 *   Breiman (2001), Machine Learning 45, 5-32. https://doi.org/10.1023/A:1010933404324
 *   Twele et al. (2016), Int. J. Remote Sensing 37, 2990-3004. https://doi.org/10.1080/01431161.2016.1192304
 *   Congalton and Green (2019), CRC Press. https://doi.org/10.1201/9780429052729
 */
export const viva: Pack = {
  mode: "viva",
  title: "Flood mapping of the lower Adyar basin using Sentinel-1 radar images and Random Forest",
  summary: [
    { id: "title", label: { en: "Title", ta: "தலைப்பு" }, value: "Flood mapping of the lower Adyar basin using Sentinel-1 radar images and Random Forest" },
    { id: "aim", label: { en: "Aim", ta: "நோக்கம்" }, value: "To map the flooded area during cloud cover, for ward-level relief planning" },
    { id: "method", label: { en: "Method", ta: "Method" }, value: "Random Forest with 500 trees, on radar and elevation layers" },
    { id: "result", label: { en: "Main result", ta: "முக்கிய result" }, value: "84% accuracy; 38.6 sq km flooded" },
  ],
  levels: [
    { id: "ug", label: { en: "UG", ta: "UG" } },
    { id: "pg", label: { en: "PG", ta: "PG" } },
    { id: "phd", label: { en: "PhD", ta: "PhD" } },
  ],
  defaultLevel: "pg",
  pages: [
    {
      id: "p2", folio: "2", kind: "prose", heading: "Abstract",
      label: { en: "Page 2", ta: "பக்கம் 2" }, see: { en: "See page 2", ta: "பக்கம் 2 பாருங்க" },
      body: [
        "Flood maps are needed within hours of heavy rain, when clouds block most satellite cameras. This study mapped flooded land in the lower Adyar basin, Chennai, from Sentinel-1 radar images.",
        "A Random Forest classifier separated flooded and non-flooded land with 84% accuracy. The flooded area was 38.6 sq km. The map can help ward offices to plan relief work.",
      ],
    },
    {
      id: "p4", folio: "4", kind: "prose", heading: "1.2 Need for the study",
      label: { en: "Page 4", ta: "பக்கம் 4" }, see: { en: "See page 4", ta: "பக்கம் 4 பாருங்க" },
      body: [
        "Relief teams need to know which wards are under water. Maps made from ordinary satellite photographs are often late, because clouds cover the city during the monsoon.",
        "The aim of this study is to map the flooded area during cloud cover, at a level of detail useful to ward offices.",
      ],
    },
    {
      id: "p9", folio: "9", kind: "prose", heading: "2.3 Earlier flood mapping work",
      label: { en: "Page 9", ta: "பக்கம் 9" }, see: { en: "See page 9", ta: "பக்கம் 9 பாருங்க" },
      body: [
        "Twele et al. (2016) described an automated processing chain for flood mapping from Sentinel-1 images, based on thresholds.",
        "The present study also uses Sentinel-1, but it trains a classifier on sample points and adds elevation as a layer.",
      ],
    },
    {
      id: "p18", folio: "18", kind: "prose", heading: "3.2 Satellite data",
      label: { en: "Page 18", ta: "பக்கம் 18" }, see: { en: "See page 18", ta: "பக்கம் 18 பாருங்க" },
      body: [
        "Two Sentinel-1 radar images were used, one taken before the flood and one during it. Radar passes through cloud and works at night.",
        "All layers were brought to WGS 84 / UTM Zone 44N (EPSG:32644) with a pixel size of 10 m.",
      ],
    },
    {
      id: "p22", folio: "22", kind: "prose", heading: "3.4 Classification",
      label: { en: "Page 22", ta: "பக்கம் 22" }, see: { en: "See page 22", ta: "பக்கம் 22 பாருங்க" },
      body: [
        "A Random Forest classifier (Breiman, 2001) with 500 trees was used to separate flooded and non-flooded land.",
        "It was chosen because it combines layers with different units, such as radar values and elevation, and reports the importance of each layer.",
      ],
    },
    {
      id: "p24", folio: "24", kind: "prose", heading: "3.5 Sample points",
      label: { en: "Page 24", ta: "பக்கம் 24" }, see: { en: "See page 24", ta: "பக்கம் 24 பாருங்க" },
      body: [
        "In total, 600 sample points were marked: 300 on flooded land and 300 on non-flooded land.",
        "The points were divided 70:30. The larger part trained the model. The remaining 180 points were kept aside for testing.",
      ],
    },
    {
      id: "p31", folio: "31", kind: "prose", heading: "4.2 Accuracy",
      label: { en: "Page 31", ta: "பக்கம் 31" }, see: { en: "See page 31", ta: "பக்கம் 31 பாருங்க" },
      body: [
        "The model achieved an accuracy of 84%. The Kappa coefficient was 0.68.",
        "Table 4 gives the confusion matrix for the 180 test points, following Congalton and Green (2019).",
      ],
    },
    {
      id: "p33", folio: "33", kind: "prose", heading: "4.3 Flooded area",
      label: { en: "Page 33", ta: "பக்கம் 33" }, see: { en: "See page 33", ta: "பக்கம் 33 பாருங்க" },
      body: [
        "The flooded area was 38.6 sq km, or 21% of the study area.",
        "Most of the flooded land lies below 6 m elevation and close to the river.",
      ],
    },
    {
      id: "p38", folio: "38", kind: "prose", heading: "5.3 Limitations",
      label: { en: "Page 38", ta: "பக்கம் 38" }, see: { en: "See page 38", ta: "பக்கம் 38 பாருங்க" },
      body: [
        "Only one flood event was studied, so the model has not been tested on another year.",
        "Water in narrow streets between tall buildings may be missed in radar images.",
      ],
    },
    {
      id: "p40", folio: "40", kind: "prose", heading: "6.2 Future work",
      label: { en: "Page 40", ta: "பக்கம் 40" }, see: { en: "See page 40", ta: "பக்கம் 40 பாருங்க" },
      body: [
        "Future work may test the model on another flood year and add rainfall data.",
        "Ward offices may be asked to check the map on the ground.",
      ],
    },
  ],
  criteria: [
    { id: "own", label: { en: "Understands own work", ta: "சொந்த வேலையை புரிஞ்சிருக்கீங்க" }, marks: 30 },
    { id: "method", label: { en: "Explains method", ta: "Method-ஐ விளக்குறது" }, marks: 25 },
    { id: "results", label: { en: "Defends results", ta: "Results-ஐ நிரூபிக்கிறது" }, marks: 20 },
    { id: "limits", label: { en: "Knows the limits", ta: "குறைகள் தெரிஞ்சிருக்கு" }, marks: 15 },
    { id: "clear", label: { en: "Clear and short answers", ta: "தெளிவான, சுருக்கமான பதில்" }, marks: 10 },
  ],
  questions: [
    {
      id: "opening", criterion: "own", marks: 10, pageId: "p2", need: 3,
      stage: { en: "Opening", ta: "தொடக்கம்" },
      quote: "This study mapped flooded land in the lower Adyar basin, Chennai, from Sentinel-1 radar images.",
      ask: {
        en: "Explain your project in one minute.",
        tg: "உங்க project-ஐ ஒரு நிமிஷத்துல explain பண்ணுங்க.",
        ta: "உங்கள் ஆய்வை ஒரு நிமிடத்தில் விளக்குங்கள்.",
      },
      hint: {
        en: "Say what you mapped, what you used, and what you found.",
        ta: "எதை map பண்ணீங்க, எதை use பண்ணீங்க, என்ன result வந்தது: இந்த மூணையும் சொல்லுங்க.",
      },
      points: [
        { label: { en: "what you mapped", ta: "எதை map பண்ணீங்க" }, match: [/flood/i, /வெள்ள/] },
        { label: { en: "the data or method", ta: "data அல்லது method" }, match: [/sentinel|radar|random forest|satellite/i, /செயற்கைக்கோள்/] },
        { label: { en: "the main result", ta: "முக்கிய result" }, match: [/84|38\.6/] },
        { label: { en: "who can use it", ta: "யாருக்கு பயன்படும்" }, match: [/\bward|relief|planning/i, /நிவாரண/, /உதவ/] },
      ],
      followUp: {
        en: "Tell me a little more. What was your main result?",
        tg: "இன்னும் கொஞ்சம் சொல்லுங்க. உங்க main result என்ன?",
        ta: "இன்னும் கொஞ்சம் சொல்லுங்கள். உங்கள் முக்கிய முடிவு என்ன?",
      },
      weak: {
        en: "The opening left out part of the story. Give the problem, the method and the result.",
        ta: "தொடக்கம் முழுமையா இல்லை. Problem, method, result மூணையும் சொல்லுங்க.",
      },
      good: { en: "A complete opening.", ta: "முழுமையான தொடக்கம்." },
      say: {
        en: "I mapped flooded land in the lower Adyar basin from Sentinel-1 radar images. A Random Forest model gave 84% accuracy, and the flooded area was 38.6 sq km. Ward offices can use the map to plan relief work.",
        ta: "Lower Adyar basin-ல வெள்ளம் வந்த இடங்களை Sentinel-1 radar images வெச்சு map பண்ணேன். Random Forest model 84% accuracy கொடுத்தது. 38.6 sq km வெள்ளத்துல இருந்தது.",
      },
    },
    {
      id: "aim", criterion: "own", marks: 10, pageId: "p4", need: 2,
      stage: { en: "Aim and need", ta: "நோக்கமும் தேவையும்" },
      quote: "to map the flooded area during cloud cover",
      ask: {
        en: "Why did you choose this problem?",
        tg: "இந்த problem-ஐ ஏன் choose பண்ணீங்க?",
        ta: "இந்தப் பிரச்சினையை ஏன் தேர்ந்தெடுத்தீர்கள்?",
      },
      hint: {
        en: "Page 4 says why ordinary satellite photographs are not enough in the monsoon.",
        ta: "மழைக்காலத்துல சாதாரண satellite photo ஏன் போதாதுன்னு பக்கம் 4-ல இருக்கு.",
      },
      points: [
        { label: { en: "clouds block ordinary images", ta: "மேகம் images-ஐ மறைக்குது" }, match: [/cloud|monsoon|\brain/i, /மேக/, /மழை/] },
        { label: { en: "relief teams need the map", ta: "நிவாரண குழுக்களுக்கு map தேவை" }, match: [/relief|\bward|rescue|help people|planning/i, /நிவாரண/, /உதவ|உதவி/] },
      ],
      followUp: {
        en: "Give me one example. Who needs this map?",
        tg: "ஒரு example சொல்லுங்க. இந்த map யாருக்கு தேவை?",
        ta: "ஓர் உதாரணம் சொல்லுங்கள். இந்த வரைபடம் யாருக்குத் தேவை?",
      },
      weak: {
        en: "You did not say who needs the map, or why the usual images fail.",
        ta: "இந்த map யாருக்கு தேவை, சாதாரண images ஏன் போதாது: இதை நீங்க சொல்லலை.",
      },
      good: { en: "The need is clear.", ta: "தேவை தெளிவா இருக்கு." },
      say: {
        en: "Relief teams need to know which wards are under water. In the monsoon, clouds hide the city from ordinary satellites, so those maps come late. I wanted a map that works through cloud.",
        ta: "எந்த ward தண்ணில இருக்குன்னு relief teams-க்கு தெரியணும். மழைக்காலத்துல மேகம் மறைக்கிறதால சாதாரண satellite map லேட்டா வரும்.",
      },
    },
    {
      id: "literature", criterion: "own", marks: 10, pageId: "p9", need: 2,
      stage: { en: "Literature", ta: "முந்தைய ஆய்வுகள்" },
      quote: "it trains a classifier on sample points and adds elevation as a layer",
      ask: {
        en: "Which study on page 9 is closest to yours, and how is your work different?",
        tg: "பக்கம் 9-ல எந்த study உங்களோடது மாதிரி இருக்கு? உங்க work எப்படி different?",
        ta: "பக்கம் 9-இல் உங்கள் ஆய்வுக்கு நெருக்கமான ஆய்வு எது? உங்கள் ஆய்வு எப்படி வேறுபடுகிறது?",
      },
      hint: {
        en: "That study used thresholds. What did you use in place of them?",
        ta: "அந்த study threshold use பண்ணுச்சு. நீங்க அதுக்கு பதிலா என்ன use பண்ணீங்க?",
      },
      points: [
        { label: { en: "name of the study", ta: "study-யோட பேர்" }, match: [/twele|2016/i, /ட்வெல/] },
        { label: { en: "what you did differently", ta: "நீங்க வித்தியாசமா செஞ்சது" }, match: [/train|classifier|random forest|elevation|machine learning|threshold/i, /உயர/] },
      ],
      followUp: {
        en: "Name one thing you did that they did not.",
        tg: "அவங்க செய்யாத, நீங்க செஞ்ச ஒரு விஷயம் சொல்லுங்க.",
        ta: "அவர்கள் செய்யாத, நீங்கள் செய்த ஒன்றைச் சொல்லுங்கள்.",
      },
      weak: {
        en: "Name the study and one clear difference from yours.",
        ta: "அந்த study-யோட பேரையும், உங்க work-ல ஒரு தெளிவான வித்தியாசத்தையும் சொல்லுங்க.",
      },
      good: { en: "You named the study and the difference.", ta: "Study பேரும் வித்தியாசமும் சொன்னீங்க." },
      say: {
        en: "Twele et al. (2016) is the closest. They also used Sentinel-1, but with thresholds. I trained a classifier on sample points and added elevation.",
        ta: "Twele et al. (2016) தான் நெருக்கமான study. அவங்களும் Sentinel-1 use பண்ணாங்க, ஆனா threshold வெச்சு. நான் sample points வெச்சு classifier train பண்ணேன், elevation-உம் சேர்த்தேன்.",
      },
    },
    {
      id: "data", criterion: "method", marks: 8, pageId: "p18", need: 2,
      stage: { en: "Method", ta: "Method" },
      quote: "Radar passes through cloud and works at night.",
      ask: {
        en: "Page 18 says you used radar images. Why not ordinary satellite photographs?",
        tg: "பக்கம் 18-ல radar images use பண்ணதா இருக்கு. சாதாரண satellite photos ஏன் use பண்ணலை?",
        ta: "பக்கம் 18-இல் ரேடார் படங்களைப் பயன்படுத்தியதாக உள்ளது. சாதாரண செயற்கைக்கோள் படங்களை ஏன் பயன்படுத்தவில்லை?",
      },
      hint: { en: "Think about the sky on a flood day.", ta: "வெள்ளம் வந்த நாள்ல வானம் எப்படி இருக்கும்னு யோசிங்க." },
      points: [
        { label: { en: "radar passes through cloud", ta: "radar மேகத்தை தாண்டி போகும்" }, match: [/cloud|monsoon|\brain/i, /மேக/, /மழை/] },
        { label: { en: "radar works at night", ta: "radar ராத்திரியும் வேலை செய்யும்" }, match: [/night|\bdark|day and|any time|sunlight/i, /ராத்திரி|இரவு|இரவி|இரவுல/] },
        { label: { en: "one image before and one during the flood", ta: "வெள்ளத்துக்கு முன்னாடி ஒண்ணு, அப்போ ஒண்ணு" }, match: [/before.*(during|flood)/i, /முன்னாடி/] },
      ],
      followUp: {
        en: "Give me one reason linked to the weather that day.",
        tg: "அன்னைக்கு weather-ஓட சம்பந்தப்பட்ட ஒரு reason சொல்லுங்க.",
        ta: "அன்றைய வானிலையுடன் தொடர்புடைய ஒரு காரணம் சொல்லுங்கள்.",
      },
      weak: { en: "Give the reason on this page: cloud, and night.", ta: "இந்த பக்கத்துல இருக்கிற காரணத்தை சொல்லுங்க: மேகம், ராத்திரி." },
      good: { en: "A clear reason for the data.", ta: "Data-க்கு தெளிவான காரணம்." },
      say: {
        en: "On a flood day the sky is full of cloud. Radar passes through cloud and works at night, so I could compare one image before the flood with one during it.",
        ta: "வெள்ளம் வந்த நாள்ல வானம் முழுக்க மேகம் இருக்கும். Radar மேகத்தை தாண்டி போகும், ராத்திரியும் வேலை செய்யும்.",
      },
    },
    {
      id: "why-rf", criterion: "method", marks: 9, pageId: "p22", need: 2,
      stage: { en: "Method", ta: "Method" },
      quote: "A Random Forest classifier (Breiman, 2001) with 500 trees was used",
      ask: {
        en: "Page 22 says you used Random Forest. Why not another method?",
        tg: "பக்கம் 22-ல Random Forest use பண்ணதா இருக்கு. வேற method ஏன் use பண்ணலை?",
        ta: "பக்கம் 22-இல் Random Forest பயன்படுத்தியதாக உள்ளது. வேறு முறையை ஏன் பயன்படுத்தவில்லை?",
      },
      hint: {
        en: "Your layers have different units. How does the method treat them?",
        ta: "உங்க layers-க்கு வேற வேற units இருக்கு. இந்த method அதை எப்படி handle பண்ணுது?",
      },
      points: [
        { label: { en: "it combines layers with different units", ta: "வேற வேற units இருக்கிற layers-ஐ சேர்க்கும்" }, match: [/different (units|layers|data|types)|units|combin|elevation/i, /வேற வேற|வெவ்வேறு/, /சேர்க்க|இணைக்க/] },
        { label: { en: "it reports the importance of each layer", ta: "ஒவ்வொரு layer-ஓட முக்கியத்துவத்தை காட்டும்" }, match: [/importan|which layers? (matter|help|count)/i, /முக்கியத்துவ/] },
        { label: { en: "a comparison with another method", ta: "வேற method-ஓட ஒப்பீடு" }, match: [/svm|support vector|maximum likelihood|threshold|neural|deep learning/i, /வேற method|வேறு முறை/], denialCounts: true, not: /(did not|didn['’]?t|never) compare|(don['’]?t|do not) know/i },
      ],
      followUp: {
        en: "Give me one advantage it had for your data.",
        tg: "உங்க data-க்கு அதனால கிடைச்ச ஒரு advantage சொல்லுங்க.",
        ta: "உங்கள் தரவுக்கு அதனால் கிடைத்த ஒரு நன்மையைச் சொல்லுங்கள்.",
      },
      weak: { en: "You did not give the reason. It is written on this page.", ta: "காரணத்தை நீங்க சொல்லலை. அது இந்த பக்கத்துலேயே இருக்கு." },
      good: { en: "You defended the choice of method.", ta: "Method-ஐ ஏன் எடுத்தீங்கன்னு நல்லா சொன்னீங்க." },
      say: {
        en: "My layers have different units: radar values and elevation. Random Forest combines them, and it reports the importance of each layer, so I could see which layer helped.",
        ta: "என் layers-க்கு வேற வேற units: radar values, elevation. Random Forest அதை சேர்த்து handle பண்ணும், ஒவ்வொரு layer-ஓட importance-உம் காட்டும்.",
      },
    },
    {
      id: "samples", criterion: "method", marks: 8, pageId: "p24", need: 2,
      stage: { en: "Method", ta: "Method" },
      quote: "300 on flooded land and 300 on non-flooded land",
      ask: {
        en: "How did you choose your 600 sample points, and how did you divide them?",
        tg: "600 sample points-ஐ எப்படி choose பண்ணீங்க? எப்படி divide பண்ணீங்க?",
        ta: "600 மாதிரிப் புள்ளிகளை எப்படித் தேர்ந்தெடுத்தீர்கள்? எப்படிப் பிரித்தீர்கள்?",
      },
      hint: { en: "Two classes, and two uses: training and testing.", ta: "ரெண்டு class, ரெண்டு வேலை: training, testing." },
      points: [
        { label: { en: "equal points in both classes", ta: "ரெண்டு class-லயும் சம points" }, match: [/300|equal|both class|balanced/i, /சம/] },
        { label: { en: "the 70:30 division", ta: "70:30 பிரிப்பு" }, match: [/70|30\s?(%|percent)|180|split/i, /முப்பது/], not: /70\s?(%|percent)?\s*(points? )?(for|to) (the )?test/i },
      ],
      followUp: {
        en: "How many points were used only for testing?",
        tg: "Testing-க்கு மட்டும் எத்தனை points use பண்ணீங்க?",
        ta: "சோதனைக்கு மட்டும் எத்தனைப் புள்ளிகளைப் பயன்படுத்தினீர்கள்?",
      },
      weak: { en: "Give the numbers: points in each class, and points kept for testing.", ta: "Numbers சொல்லுங்க: ஒவ்வொரு class-க்கும் எத்தனை, testing-க்கு எத்தனை." },
      good: { en: "Exact numbers, clearly given.", ta: "சரியான numbers, தெளிவா சொன்னீங்க." },
      say: {
        en: "I marked 300 points on flooded land and 300 on non-flooded land. I used 70% to train the model and kept 180 points aside for testing.",
        ta: "Flooded land-ல 300 points, non-flooded-ல 300 points எடுத்தேன். 70% training-க்கு, மீதி 180 points testing-க்கு தனியா வெச்சேன்.",
      },
      gap: {
        en: "Your report does not mention how the points were checked on the ground. Ask your guide.",
        ta: "Points-ஐ நேர்ல எப்படி சரிபார்த்தீங்கன்னு உங்க report-ல இல்லை. உங்க guide கிட்ட கேளுங்க.",
      },
    },
    {
      id: "accuracy", criterion: "results", marks: 10, pageId: "p31", need: 2,
      stage: { en: "Results", ta: "Results" },
      quote: "The model achieved an accuracy of 84%.",
      ask: {
        en: "Page 31 gives 84% accuracy. How did you check it?",
        tg: "பக்கம் 31-ல 84% accuracy-னு இருக்கு. அதை எப்படி check பண்ணீங்க?",
        ta: "பக்கம் 31-இல் 84% துல்லியம் என்று உள்ளது. அதை எப்படிச் சரிபார்த்தீர்கள்?",
      },
      hint: { en: "What did you do with the 180 points on page 24?", ta: "பக்கம் 24-ல இருக்கிற 180 points-ஐ என்ன பண்ணீங்க?" },
      points: [
        { label: { en: "points kept aside for testing", ta: "testing-க்கு தனியா வெச்ச points" }, match: [/aside|180|30\s?(%|percent)|test (set|point|data|sample)|testing|validation|h[eo]ld out/i, /தனியா|தனியாக/, /சோதனை/] },
        { label: { en: "the confusion matrix or Kappa", ta: "confusion matrix அல்லது Kappa" }, match: [/confusion|matrix|kappa|table 4|producer/i, /பிழை அணி|குழப்ப/] },
      ],
      followUp: {
        en: "Which points did you compare the map with?",
        tg: "Map-ஐ எந்த points-ஓட compare பண்ணீங்க?",
        ta: "வரைபடத்தை எந்தப் புள்ளிகளுடன் ஒப்பிட்டீர்கள்?",
      },
      conflict: {
        accuracy: 84,
        ask: {
          en: "Page 31 says 84%. You gave a different number. Which one is right?",
          tg: "பக்கம் 31-ல 84%-னு இருக்கு. நீங்க வேற number சொன்னீங்க. எது சரி?",
          ta: "பக்கம் 31-இல் 84% என்று உள்ளது. நீங்கள் வேறு எண் சொன்னீர்கள். எது சரி?",
        },
        remark: { en: "You gave a different number from the one on this page.", ta: "இந்த பக்கத்துல இருக்கிற number-ம் நீங்க சொன்ன number-ம் வேற." },
      },
      weak: { en: "You could not say how this was checked.", ta: "இதை எப்படி check பண்ணீங்கன்னு நீங்க சொல்லலை." },
      good: { en: "You showed how the number was checked.", ta: "இந்த number-ஐ எப்படி check பண்ணீங்கன்னு காட்டினீங்க." },
      say: {
        en: "I kept 30% of the points aside, 180 points, and compared the map with them. Table 4 is the confusion matrix. The accuracy was 84% and Kappa was 0.68.",
        ta: "30% points-ஐ, அதாவது 180 points-ஐ, தனியா வெச்சு map-ஓட compare பண்ணேன். Table 4 தான் confusion matrix. Accuracy 84%, Kappa 0.68.",
      },
    },
    {
      id: "area", criterion: "results", marks: 10, pageId: "p33", need: 2,
      stage: { en: "Results", ta: "Results" },
      quote: "The flooded area was 38.6 sq km, or 21% of the study area.",
      ask: {
        en: "You found 38.6 sq km flooded. Where is it, and why there?",
        tg: "38.6 sq km flood ஆனதா சொல்றீங்க. அது எங்க இருக்கு? ஏன் அங்க?",
        ta: "38.6 சதுர கி.மீ. வெள்ளத்தில் மூழ்கியதாகச் சொல்கிறீர்கள். அது எங்கே உள்ளது? ஏன் அங்கே?",
      },
      hint: { en: "Think about height and distance from the river.", ta: "உயரம், ஆத்துல இருந்து தூரம்: இதை யோசிங்க." },
      points: [
        { label: { en: "low land, below 6 m", ta: "தாழ்வான இடம், 6 m-க்கு கீழ" }, match: [/\blow|\bbelow|\bflat|\bnot (so |very )?high|\b6\s?m|elevation|height/i, /தாழ்வ|உயர|பள்ள/], not: /\b(on|at|is|are) (a |the )?(very )?high|above \d|மேடான|உயரமான/i },
        { label: { en: "close to the river", ta: "ஆத்துக்கு பக்கத்துல" }, match: [/river|bank|adyar|channel/i, /ஆறு|ஆற்ற|ஆத்து/], not: /\b(far|away) from/i },
      ],
      followUp: {
        en: "What is common to the places that flooded?",
        tg: "Flood ஆன இடங்களுக்கு common-ஆ என்ன இருக்கு?",
        ta: "வெள்ளம் வந்த இடங்களுக்குப் பொதுவாக என்ன உள்ளது?",
      },
      weak: { en: "You gave the number but not its meaning. Say where and why.", ta: "Number மட்டும் போதாது. எங்க, ஏன்னு சொல்லுங்க." },
      good: { en: "You explained what the number means.", ta: "இந்த number-க்கு என்ன அர்த்தம்னு சொன்னீங்க." },
      say: {
        en: "Most of it is low land, below 6 m elevation, and close to the river. That is 21% of my study area.",
        ta: "பெரும்பாலும் தாழ்வான இடம், 6 m elevation-க்கு கீழ, ஆத்துக்கு பக்கத்துல இருக்கு. என் study area-ல அது 21%.",
      },
    },
    {
      id: "limits", criterion: "limits", marks: 8, pageId: "p38", need: 2,
      stage: { en: "Limits", ta: "குறைகள்" },
      quote: "Only one flood event was studied, so the model has not been tested on another year.",
      ask: {
        en: "What is the weakest part of this work?",
        tg: "இந்த work-ல weakest part எது?",
        ta: "இந்த ஆய்வின் பலவீனமான பகுதி எது?",
      },
      hint: { en: "How many floods did you study? What can radar miss in a city?", ta: "எத்தனை வெள்ளத்தை study பண்ணீங்க? City-ல radar எதை miss பண்ணும்?" },
      points: [
        { label: { en: "only one flood was studied", ta: "ஒரே ஒரு வெள்ளம் மட்டும்" }, match: [/one (flood|event|year)|single|only one|(an)?other (year|flood|event)/i, /ஒரே/, /(வேற|ஒரு) வருஷ|மட்டும்/], denialCounts: true, not: /\bno (weak|limit)|perfect|nothing (is )?(weak|wrong)/i },
        { label: { en: "narrow streets may be missed", ta: "குறுகலான தெருக்கள் miss ஆகலாம்" }, match: [/street|building|built-up|urban|narrow/i, /தெரு|கட்டிட/], denialCounts: true, not: /\bno (weak|limit)|perfect|nothing (is )?(weak|wrong)/i },
      ],
      followUp: {
        en: "Name one place where your map may be wrong.",
        tg: "உங்க map தப்பா இருக்கக்கூடிய ஒரு இடம் சொல்லுங்க.",
        ta: "உங்கள் வரைபடம் தவறாக இருக்கக்கூடிய ஓர் இடத்தைச் சொல்லுங்கள்.",
      },
      weak: { en: "Name the limits yourself, before the examiner does. They are on this page.", ta: "Examiner கேட்கிறதுக்கு முன்னாடி குறைகளை நீங்களே சொல்லுங்க. இந்த பக்கத்துல இருக்கு." },
      good: { en: "Honest about the limits.", ta: "குறைகளை நேர்மையா சொன்னீங்க." },
      say: {
        en: "I studied only one flood, so the model is not tested on another year. Radar can also miss water in narrow streets between tall buildings.",
        ta: "ஒரே ஒரு வெள்ளத்தை மட்டும் study பண்ணேன், அதனால வேற வருஷத்துல test பண்ணலை. உயரமான buildings நடுவுல இருக்கிற குறுகலான தெருக்கள்ல தண்ணியை radar miss பண்ணலாம்.",
      },
    },
    {
      id: "next", criterion: "limits", marks: 7, pageId: "p40", need: 2,
      stage: { en: "Closing", ta: "முடிவு" },
      quote: "test the model on another flood year and add rainfall data",
      ask: {
        en: "What would you do next?",
        tg: "அடுத்து என்ன பண்ணுவீங்க?",
        ta: "அடுத்து என்ன செய்வீர்கள்?",
      },
      hint: { en: "Start from your limits. How would you fix one of them?", ta: "உங்க குறைகள்ல இருந்து ஆரம்பிங்க. அதுல ஒண்ணை எப்படி சரி பண்ணுவீங்க?" },
      points: [
        { label: { en: "test on another flood year", ta: "வேற வருஷ வெள்ளத்துல test" }, match: [/another|other year|more years|more floods/i, /வேற வருஷ|வேறு ஆண்டு|இன்னொரு|அடுத்த (வருஷ|ஆண்டு|வெள்ள)/] },
        { label: { en: "add rainfall data", ta: "மழை data சேர்க்கிறது" }, match: [/\brain/i, /மழை/] },
        { label: { en: "check on the ground", ta: "நேர்ல சரிபார்க்கிறது" }, match: [/ground|\bfield|\bward/i, /நேர்ல|நேரில்/] },
      ],
      followUp: {
        en: "Which data would you add first?",
        tg: "முதல்ல எந்த data add பண்ணுவீங்க?",
        ta: "முதலில் எந்தத் தரவைச் சேர்ப்பீர்கள்?",
      },
      weak: { en: "Link the next step to a limit you already named.", ta: "ஏற்கனவே சொன்ன குறையோட அடுத்த step-ஐ சேர்த்து சொல்லுங்க." },
      good: { en: "A sensible next step.", ta: "சரியான அடுத்த step." },
      say: {
        en: "I would test the model on another flood year, add rainfall data, and ask ward offices to check the map on the ground.",
        ta: "வேற வருஷ வெள்ளத்துல model-ஐ test பண்ணுவேன், rainfall data சேர்ப்பேன், ward office மூலமா நேர்ல check பண்ணுவேன்.",
      },
    },
  ],
};
