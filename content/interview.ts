import type { Pack } from "@/lib/types";

/** Sample resume and job post, written for this demo. The person and the post are invented. */
const resumeLabel = { en: "Resume", ta: "Resume" };
const jobLabel = { en: "Job post", ta: "Job post" };

export const interview: Pack = {
  mode: "interview",
  title: "GIS Analyst, Chennai",
  summary: [
    { id: "title", label: { en: "Job title", ta: "வேலை" }, value: "GIS Analyst, Chennai" },
    { id: "study", label: { en: "Your degree", ta: "உங்க degree" }, value: "M.Sc. Geoinformatics, 2026" },
    { id: "skills", label: { en: "Main skills", ta: "முக்கிய skills" }, value: "Python, QGIS, ArcGIS Pro, Google Earth Engine" },
    { id: "gap", label: { en: "Asked for, not on resume", ta: "கேட்டிருக்காங்க, resume-ல இல்லை" }, value: "SQL and PostGIS" },
  ],
  levels: [
    { id: "hr", label: { en: "HR", ta: "HR" } },
    { id: "technical", label: { en: "Technical", ta: "Technical" } },
    { id: "mixed", label: { en: "Mixed", ta: "Mixed" } },
  ],
  defaultLevel: "mixed",
  pages: [
    {
      id: "resume", kind: "lines", heading: "K. Meena (sample)", label: resumeLabel,
      see: { en: "See your resume", ta: "உங்க resume பாருங்க" },
      body: [
        "Phone, address and date of birth removed before reading",
        "Looking for a GIS Analyst post where I can use mapping and Python",
        "M.Sc. Geoinformatics, 2026, 8.1 CGPA",
        "Expert in Python",
        "QGIS, ArcGIS Pro, Google Earth Engine",
        "Project: flood mapping of the lower Adyar basin with Random Forest, 84% accuracy",
        "Group project: ward map of 120 waste collection points, team of four",
        "Internship, two months: digitised 45 cadastral sheets",
        "Works well under pressure and meets deadlines",
      ],
    },
    {
      id: "job", kind: "lines", heading: "GIS Analyst, Chennai (sample)", label: jobLabel,
      see: { en: "See the job post", ta: "Job post பாருங்க" },
      body: [
        "Join a team of six that makes land and utility maps",
        "Must know SQL and PostGIS",
        "Prepare area statements for clients in UTM Zone 44N (EPSG:32644)",
        "Weekly deadlines; freshers may apply",
      ],
    },
  ],
  criteria: [
    { id: "fit", label: { en: "Answer fits the question", ta: "கேள்விக்கு பொருத்தமான பதில்" }, marks: 25 },
    { id: "proof", label: { en: "Gives proof or example", ta: "ஆதாரம், example சொல்றது" }, marks: 25 },
    { id: "technical", label: { en: "Technical knowledge", ta: "Technical knowledge" }, marks: 20 },
    { id: "honest", label: { en: "Honest match with resume", ta: "Resume-ஓட நேர்மையா பொருந்துது" }, marks: 15 },
    { id: "clear", label: { en: "Clear and short answers", ta: "தெளிவான, சுருக்கமான பதில்" }, marks: 15 },
  ],
  questions: [
    {
      id: "yourself", criterion: "fit", marks: 9, pageId: "resume", need: 3,
      stage: { en: "Introduction", ta: "அறிமுகம்" },
      quote: "Looking for a GIS Analyst post",
      ask: { en: "Tell me about yourself.", tg: "உங்களை பத்தி சொல்லுங்க.", ta: "உங்களைப் பற்றிச் சொல்லுங்கள்." },
      hint: { en: "Your degree, one thing you made, and the job you want.", ta: "உங்க degree, நீங்க செஞ்ச ஒரு வேலை, உங்களுக்கு வேண்டிய job." },
      points: [
        { label: { en: "your degree", ta: "உங்க degree" }, match: [/m\.?\s?sc|geoinformatics|degree|master/i, /படிச்ச|முதுகலை/] },
        { label: { en: "one project or internship", ta: "ஒரு project அல்லது internship" }, match: [/project|flood|intern|mapped/i, /வெள்ள|ஆய்வு|பயிற்சி/] },
        { label: { en: "the job you want", ta: "உங்களுக்கு வேண்டிய job" }, match: [/analyst|this (job|post|role)|looking for|want to/i, /வேலை/] },
      ],
      followUp: { en: "And why this job?", tg: "இந்த job ஏன் வேணும்?", ta: "இந்த வேலை ஏன் வேண்டும்?" },
      weak: { en: "Link three things: your degree, one piece of work, and this job.", ta: "மூணையும் சேர்த்து சொல்லுங்க: degree, ஒரு work, இந்த job." },
      good: { en: "A short, complete introduction.", ta: "சுருக்கமான, முழுமையான அறிமுகம்." },
      say: {
        en: "I finished M.Sc. Geoinformatics in 2026. My project mapped flooded land in the lower Adyar basin with 84% accuracy. I am looking for a GIS Analyst post where I can use mapping and Python.",
        ta: "நான் 2026-ல M.Sc. Geoinformatics முடிச்சேன். என் project-ல lower Adyar basin வெள்ளத்தை 84% accuracy-ஓட map பண்ணேன். GIS Analyst வேலை தேடுறேன்.",
      },
    },
    {
      id: "python", criterion: "honest", marks: 8, pageId: "resume", need: 2,
      stage: { en: "Resume check", ta: "Resume check" },
      quote: "Expert in Python",
      ask: {
        en: "You wrote “Expert in Python”. What did you build with it?",
        tg: "“Expert in Python”-னு போட்டிருக்கீங்க. அதுல என்ன build பண்ணீங்க?",
        ta: "“Expert in Python” என்று எழுதியிருக்கிறீர்கள். அதில் என்ன உருவாக்கினீர்கள்?",
      },
      hint: { en: "Name one script, and what it did for you.", ta: "ஒரு script பேர் சொல்லுங்க, அது என்ன வேலை செஞ்சது?" },
      points: [
        { label: { en: "one thing you built", ta: "நீங்க build பண்ண ஒண்ணு" }, match: [/script|tool|program|automat|built|wrote|plugin|notebook/i, /எழுதின|உருவாக்கி|நிரல்/] },
        { label: { en: "the library or data you used", ta: "use பண்ண library அல்லது data" }, match: [/geopandas|rasterio|pandas|arcpy|numpy|scikit|sklearn|shapely|library/i, /நூலக/] },
        { label: { en: "what it saved or produced", ta: "அதனால கிடைச்ச பலன்" }, match: [/\d+|hour|minute|saved|faster|every sheet|output/i, /நேரம்/] },
      ],
      followUp: { en: "Name one library you used, and why.", tg: "நீங்க use பண்ண ஒரு library, ஏன்னு சொல்லுங்க.", ta: "நீங்கள் பயன்படுத்திய ஒரு நூலகத்தையும் காரணத்தையும் சொல்லுங்கள்." },
      weak: { en: "“Expert” needs proof. Nothing on this line shows it.", ta: "“Expert”-க்கு ஆதாரம் வேணும். இந்த line-ல அது இல்லை." },
      good: { en: "You backed the claim with real work.", ta: "சொன்னதுக்கு உண்மையான work காட்டினீங்க." },
      gap: {
        en: "Your resume does not say what you built. Add one real script to this line, or change “Expert” to “Working knowledge”.",
        ta: "நீங்க என்ன build பண்ணீங்கன்னு resume-ல இல்லை. ஒரு உண்மையான script-ஐ சேர்க்கவும், இல்லன்னா “Expert”-ஐ “Working knowledge”-னு மாத்துங்க.",
      },
    },
    {
      id: "gee", criterion: "technical", marks: 10, pageId: "resume", need: 2,
      stage: { en: "Resume check", ta: "Resume check" },
      quote: "Google Earth Engine",
      ask: {
        en: "You list Google Earth Engine. Which dataset did you use in it, and what did you do first?",
        tg: "Google Earth Engine போட்டிருக்கீங்க. அதுல எந்த dataset use பண்ணீங்க? முதல்ல என்ன பண்ணீங்க?",
        ta: "Google Earth Engine குறிப்பிட்டுள்ளீர்கள். அதில் எந்தத் தரவைப் பயன்படுத்தினீர்கள்? முதலில் என்ன செய்தீர்கள்?",
      },
      hint: { en: "Name the satellite. Then the filters: place, date, cloud.", ta: "Satellite பேர் சொல்லுங்க. அப்புறம் filter: இடம், தேதி, மேகம்." },
      points: [
        { label: { en: "the dataset", ta: "dataset பேர்" }, match: [/sentinel|landsat|modis|srtm|chirps/i, /லேண்ட்சேட்/] },
        { label: { en: "the first step, such as a filter", ta: "முதல் step: filter மாதிரி" }, match: [/filter|cloud|date|clip|median|composite|mask/i, /வடிகட்ட|தேதி|மேக/] },
        { label: { en: "what you exported", ta: "export பண்ணது" }, match: [/export|download|chart|classif/i, /பதிவிறக்க|வகைப்படுத்த/] },
      ],
      followUp: { en: "Which dates did you filter for, and why?", tg: "எந்த dates filter பண்ணீங்க? ஏன்?", ta: "எந்தத் தேதிகளை வடிகட்டினீர்கள்? ஏன்?" },
      weak: { en: "Name the dataset and the first step. A tool name alone proves little.", ta: "Dataset பேரும் முதல் step-உம் சொல்லுங்க. Tool பேர் மட்டும் போதாது." },
      good: { en: "You clearly have used it.", ta: "நீங்க இதை use பண்ணியிருக்கீங்கன்னு தெரியுது." },
      gap: {
        en: "Your resume does not mention a dataset. Add the one you used to this line.",
        ta: "எந்த dataset-னு resume-ல இல்லை. நீங்க use பண்ணதை இந்த line-ல சேருங்க.",
      },
    },
    {
      id: "internship", criterion: "honest", marks: 7, pageId: "resume", need: 2,
      stage: { en: "Resume check", ta: "Resume check" },
      quote: "digitised 45 cadastral sheets",
      ask: {
        en: "You digitised 45 cadastral sheets in your internship. How did you check your own work?",
        tg: "Internship-ல 45 cadastral sheets digitise பண்ணீங்க. உங்க work-ஐ நீங்களே எப்படி check பண்ணீங்க?",
        ta: "பயிற்சியில் 45 நில அளவை வரைபடங்களை எண்ணிமமாக்கினீர்கள். உங்கள் வேலையை எப்படிச் சரிபார்த்தீர்கள்?",
      },
      hint: { en: "Think of gaps, overlaps, and the original sheet.", ta: "Gap, overlap, original sheet: இதை யோசிங்க." },
      points: [
        { label: { en: "gaps and overlaps", ta: "gap, overlap" }, match: [/gap|overlap|topolog|sliver/i, /இடைவெளி|மேற்பொருந்த/] },
        { label: { en: "comparison with the original sheet", ta: "original sheet-ஓட ஒப்பீடு" }, match: [/compar|original|scanned|overlay|against/i, /ஒப்பி/] },
        { label: { en: "a second check", ta: "ரெண்டாவது check" }, match: [/supervisor|senior|second|again|review|area/i, /மறுபடி/] },
      ],
      followUp: { en: "What kind of mistake did you find most?", tg: "எந்த மாதிரி mistake அதிகமா வந்தது?", ta: "எந்த வகையான பிழை அதிகம் வந்தது?" },
      weak: { en: "The number is strong. Say how you know the work was correct.", ta: "Number நல்லா இருக்கு. ஆனா work சரின்னு எப்படி தெரியும்னு சொல்லுங்க." },
      good: { en: "You showed care in your work.", ta: "Work-ல கவனமா இருந்ததை காட்டினீங்க." },
      gap: {
        en: "Your resume does not mention any check. Say what you really did, then add it here.",
        ta: "Check பண்ணதை பத்தி resume-ல இல்லை. நீங்க உண்மையா செஞ்சதை சொல்லுங்க, இங்கயும் சேருங்க.",
      },
    },
    {
      id: "project", criterion: "proof", marks: 8, pageId: "resume", need: 2,
      stage: { en: "Project", ta: "Project" },
      quote: "flood mapping of the lower Adyar basin with Random Forest, 84% accuracy",
      ask: {
        en: "Explain your flood project to someone who does not know GIS.",
        tg: "GIS தெரியாத ஒருத்தருக்கு உங்க flood project-ஐ explain பண்ணுங்க.",
        ta: "GIS தெரியாத ஒருவருக்கு உங்கள் வெள்ள ஆய்வை விளக்குங்கள்.",
      },
      hint: { en: "What went under water, how you found it, how often you were right.", ta: "எது தண்ணில இருந்தது, எப்படி கண்டுபிடிச்சீங்க, எவ்வளவு சரியா இருந்தது." },
      points: [
        { label: { en: "the problem in plain words", ta: "சாதாரண வார்த்தையில problem" }, match: [/flood|under water/i, /வெள்ள|தண்ணி/] },
        { label: { en: "the result as a number", ta: "result ஒரு number-ஆ" }, match: [/84/] },
      ],
      followUp: { en: "How often was your map right?", tg: "உங்க map எவ்வளவு சரியா இருந்தது?", ta: "உங்கள் வரைபடம் எவ்வளவு சரியாக இருந்தது?" },
      conflict: {
        accuracy: 84,
        ask: {
          en: "Your resume says 84%. You gave a different number. Which one is right?",
          tg: "Resume-ல 84%-னு இருக்கு. நீங்க வேற number சொன்னீங்க. எது சரி?",
          ta: "உங்கள் resume-இல் 84% என்று உள்ளது. நீங்கள் வேறு எண் சொன்னீர்கள். எது சரி?",
        },
        remark: { en: "You gave a different number from the one on your resume.", ta: "Resume-ல இருக்கிற number-ம் நீங்க சொன்ன number-ம் வேற." },
      },
      weak: { en: "Say the problem in plain words, then the result as a number.", ta: "Problem-ஐ சாதாரண வார்த்தையில சொல்லுங்க, அப்புறம் result-ஐ number-ஆ சொல்லுங்க." },
      good: { en: "Anyone could follow this.", ta: "யாருக்கும் புரியும்." },
      say: {
        en: "When the city floods, we need to know which places are under water. I taught a computer to find them in satellite images. It was right 84 times out of 100.",
        ta: "City-ல வெள்ளம் வந்தா, எந்த இடம் தண்ணில இருக்குன்னு தெரியணும். Satellite images-ல அதை கண்டுபிடிக்க computer-க்கு சொல்லி கொடுத்தேன். 100-ல 84 தடவை சரியா சொன்னது.",
      },
    },
    {
      id: "group", criterion: "proof", marks: 8, pageId: "resume", need: 2,
      stage: { en: "Project", ta: "Project" },
      quote: "team of four",
      ask: {
        en: "Four of you mapped 120 collection points. What was your own part?",
        tg: "நாலு பேர் சேர்ந்து 120 points map பண்ணீங்க. அதுல உங்க part என்ன?",
        ta: "நான்கு பேர் சேர்ந்து 120 இடங்களை வரைபடமாக்கினீர்கள். அதில் உங்கள் பங்கு என்ன?",
      },
      hint: { en: "Start with “I”, not “we”.", ta: "“நாங்க” வேண்டாம், “நான்”-னு ஆரம்பிங்க." },
      points: [
        { label: { en: "your own task", ta: "உங்க சொந்த வேலை" }, match: [/\bI (collected|made|mapped|did|surveyed|designed|cleaned|checked|led|took|prepared|was)/i, /நான்(?!கு)/] },
        { label: { en: "how much of the work was yours", ta: "எவ்வளவு வேலை உங்களோடது" }, match: [/\d+|half|all the|ward/i, /பாதி|முழு/] },
      ],
      followUp: { en: "How many of the 120 points did you do yourself?", tg: "120-ல நீங்க மட்டும் எத்தனை points பண்ணீங்க?", ta: "120-இல் நீங்கள் மட்டும் எத்தனை செய்தீர்கள்?" },
      weak: { en: "Your own part is not clear. Say “I did” and give a number.", ta: "உங்க part தெளிவா இல்லை. “நான் பண்ணேன்”-னு ஒரு number-ஓட சொல்லுங்க." },
      good: { en: "Your own part is clear.", ta: "உங்க part தெளிவா இருக்கு." },
      gap: {
        en: "Your resume does not say which part was yours. Add it to this line.",
        ta: "எந்த part உங்களோடதுன்னு resume-ல இல்லை. இந்த line-ல சேருங்க.",
      },
    },
    {
      id: "sql", criterion: "fit", marks: 8, pageId: "job", need: 2,
      stage: { en: "Job fit", ta: "Job fit" },
      quote: "Must know SQL and PostGIS",
      ask: {
        en: "This job needs SQL. It is not on your resume. How will you manage?",
        tg: "இந்த job-க்கு SQL வேணும். உங்க resume-ல இல்லை. எப்படி manage பண்ணுவீங்க?",
        ta: "இந்த வேலைக்கு SQL தேவை. உங்கள் resume-இல் இல்லை. எப்படிச் சமாளிப்பீர்கள்?",
      },
      hint: { en: "Be honest first. Then give a plan with a date.", ta: "முதல்ல உண்மையை சொல்லுங்க. அப்புறம் ஒரு plan, ஒரு date." },
      points: [
        { label: { en: "an honest answer about your level", ta: "உங்க level பத்தி உண்மையான பதில்" }, match: [/not (yet|used|know)|don['’]?t know|haven['’]?t|basic|beginner|learning|new to/i, /தெரியாது|கத்து|பண்ணலை/], denialCounts: true },
        { label: { en: "a plan to learn it", ta: "கத்துக்க ஒரு plan" }, match: [/learn|course|practi[cs]e|week|month|install|tutorial/i, /கத்துக்க|வாரம்|மாசம்/] },
        { label: { en: "a skill that helps, such as Python", ta: "உதவுற skill: Python மாதிரி" }, match: [/python|qgis|attribute|query/i, /பைத்தான்/] },
      ],
      followUp: { en: "What will you learn in the first week?", tg: "முதல் week-ல என்ன கத்துப்பீங்க?", ta: "முதல் வாரத்தில் என்ன கற்றுக்கொள்வீர்கள்?" },
      weak: { en: "The post says “must”. Admit the gap and give a plan.", ta: "Post-ல “must”-னு இருக்கு. இல்லைங்கிறதை ஒத்துக்கிட்டு ஒரு plan சொல்லுங்க." },
      good: { en: "Honest, with a plan.", ta: "உண்மையான பதில், plan-ஓட." },
      say: {
        en: "I have not used SQL in a project yet. I know Python and QGIS, so tables and queries are not strange to me. I am ready to learn PostGIS and practise every day in the first month.",
        ta: "SQL-ஐ இன்னும் project-ல use பண்ணலை, basic level தான். Python, QGIS தெரியும். முதல் மாசத்துல தினமும் PostGIS practice பண்ணி கத்துக்கிறேன்.",
      },
    },
    {
      id: "crs", criterion: "technical", marks: 10, pageId: "job", need: 2,
      stage: { en: "Job fit", ta: "Job fit" },
      quote: "Prepare area statements for clients in UTM Zone 44N (EPSG:32644)",
      ask: {
        en: "A client sends a layer in EPSG:4326. What do you do before you measure area?",
        tg: "Client ஒரு layer-ஐ EPSG:4326-ல அனுப்புறாங்க. Area measure பண்றதுக்கு முன்னாடி என்ன பண்ணுவீங்க?",
        ta: "வாடிக்கையாளர் ஒரு layer-ஐ EPSG:4326-இல் அனுப்புகிறார். பரப்பளவை அளப்பதற்கு முன் என்ன செய்வீர்கள்?",
      },
      hint: { en: "EPSG:4326 is in degrees. Area needs metres.", ta: "EPSG:4326 degrees-ல இருக்கு. Area-க்கு metres வேணும்." },
      points: [
        { label: { en: "reproject the layer", ta: "layer-ஐ reproject பண்றது" }, match: [/re-?project|transform|convert|32644|utm/i, /மாத்த|மாத்து|மாற்ற|மாற்று/] },
        { label: { en: "degrees and metres", ta: "degrees, metres வித்தியாசம்" }, match: [/degree|met(re|er)/i, /மீட்டர்|பாகை/], not: /measure\w*( it)?( directly)? in degrees/i },
        { label: { en: "check the result", ta: "result-ஐ சரிபார்க்கிறது" }, match: [/check|verify|base map|overlay/i, /சரிபார்/] },
      ],
      followUp: { en: "Why not measure it as it is?", tg: "அப்படியே measure பண்ணா என்ன ஆகும்?", ta: "அப்படியே அளந்தால் என்ன ஆகும்?" },
      weak: { en: "Say the step and the reason: reproject, because degrees are not metres.", ta: "Step-உம் reason-உம் சொல்லுங்க: reproject பண்ணணும், ஏன்னா degrees வேற, metres வேற." },
      good: { en: "Correct step, correct reason.", ta: "சரியான step, சரியான reason." },
      say: {
        en: "EPSG:4326 is in degrees, so area would be wrong. I would reproject the layer to UTM Zone 44N, EPSG:32644, which is in metres, and check it against the base map.",
        ta: "EPSG:4326 degrees-ல இருக்கு, அதனால area தப்பா வரும். Layer-ஐ EPSG:32644-க்கு reproject பண்ணுவேன், அது metres-ல இருக்கு. அப்புறம் base map-ஓட check பண்ணுவேன்.",
      },
    },
    {
      id: "deadline", criterion: "proof", marks: 9, pageId: "resume", need: 3,
      stage: { en: "Situation", ta: "சூழ்நிலை" },
      quote: "meets deadlines",
      ask: {
        en: "Tell me about a time you missed a deadline.",
        tg: "நீங்க ஒரு deadline miss பண்ண சம்பவத்தை சொல்லுங்க.",
        ta: "நீங்கள் ஒரு காலக்கெடுவைத் தவறவிட்ட நிகழ்வைச் சொல்லுங்கள்.",
      },
      hint: { en: "What happened, what you did, what you changed after.", ta: "என்ன ஆச்சு, நீங்க என்ன பண்ணீங்க, அப்புறம் என்ன மாத்தினீங்க." },
      points: [
        { label: { en: "what happened", ta: "என்ன ஆச்சு" }, match: [/late|missed|delay|submission|deadline|(could|did) not finish/i, /லேட்|தாமத/], denialCounts: true, not: /never (missed|been late|delayed)/i },
        { label: { en: "what you did about it", ta: "நீங்க என்ன பண்ணீங்க" }, match: [/told|informed|asked|called|explained|worked|spoke/i, /சொன்னேன்|கேட்டேன்/] },
        { label: { en: "what you changed after", ta: "அப்புறம் என்ன மாத்தினீங்க" }, match: [/now i|since then|after that|learn|next time|plan|earlier/i, /இப்போ|கத்துக்கிட்ட|முன்னாடியே/] },
      ],
      followUp: { en: "What do you do differently now?", tg: "இப்போ வித்தியாசமா என்ன பண்றீங்க?", ta: "இப்போது வித்தியாசமாக என்ன செய்கிறீர்கள்?" },
      weak: { en: "Give one true story in three parts: what happened, what you did, what changed.", ta: "ஒரு உண்மை சம்பவம், மூணு பகுதியா: என்ன ஆச்சு, என்ன பண்ணீங்க, என்ன மாறுச்சு." },
      good: { en: "A true story with a lesson.", ta: "உண்மை சம்பவம், ஒரு பாடத்தோட." },
      gap: {
        en: "Your resume does not mention such a case. Prepare one true story from your project or internship.",
        ta: "Resume-ல இப்படி ஒரு சம்பவம் இல்லை. Project அல்லது internship-ல நடந்த ஒரு உண்மை சம்பவத்தை ready பண்ணுங்க.",
      },
    },
    {
      id: "questions", criterion: "fit", marks: 8, pageId: "job", need: 2,
      stage: { en: "Closing", ta: "முடிவு" },
      quote: "Join a team of six that makes land and utility maps",
      ask: {
        en: "Do you have any questions for us?",
        tg: "எங்க கிட்ட ஏதாவது கேட்கணுமா?",
        ta: "எங்களிடம் ஏதாவது கேட்க விரும்புகிறீர்களா?",
      },
      hint: { en: "Ask about the work or the team. The job post gives you a start.", ta: "Work பத்தியோ team பத்தியோ கேளுங்க. Job post-ல இருந்து ஆரம்பிங்க." },
      points: [
        { label: { en: "a real question", ta: "ஒரு உண்மையான கேள்வி" }, match: [/\?|\b(what|how|which|who|when)\b/i, /என்ன|எப்படி|யார்|எந்த|எத்தனை/], not: /\bno (questions?|doubts?)\b/i },
        { label: { en: "about the work or the team", ta: "work அல்லது team பத்தி" }, match: [/team|work|project|train|map|first (month|week)|software|client/i, /வேலை|குழு/], not: /\bno (questions?|doubts?)\b/i },
      ],
      followUp: { en: "Is there anything about the team you want to know?", tg: "Team பத்தி ஏதாவது தெரியணுமா?", ta: "குழுவைப் பற்றி ஏதாவது தெரிய வேண்டுமா?" },
      weak: { en: "“No questions” sounds like no interest. Ask one about the work.", ta: "“கேள்வி இல்லை”-னா interest இல்லைன்னு தெரியும். Work பத்தி ஒண்ணு கேளுங்க." },
      good: { en: "A good question about the work.", ta: "Work பத்தி நல்ல கேள்வி." },
      say: {
        en: "Yes. The post says the team has six people. What would I work on in the first month, and who would check my maps?",
        ta: "ஆமா சார். Team-ல ஆறு பேர்னு post-ல இருக்கு. முதல் மாசம் நான் என்ன work பண்ணுவேன்? என் maps-ஐ யார் check பண்ணுவாங்க?",
      },
    },
  ],
};
