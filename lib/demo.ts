import type { GenerateRequest, LessonPack } from "./schema";

/**
 * Deterministic demo generator — the no-API-key fallback.
 *
 * BoardReady must never be a dead app: with no LLM key configured (local
 * dev, judging, a paused free tier), generation still returns a complete,
 * structured lesson pack from hand-written templates. Two topics ship as
 * fully hand-authored cached packs (the landing-page examples); any other
 * topic gets a subject-aware template pack built around the teacher's
 * topic, class and language. Packs from here are labelled source:"demo"
 * in the UI. Setting LLM_API_KEY switches generation to the real LLM
 * path in lib/llm.ts; nothing else changes.
 */

type PackBody = Omit<LessonPack, "topic" | "classLevel" | "subject" | "language" | "source" | "generatedAt">;

const FRENCH_REVOLUTION: PackBody = {
  title: "The French Revolution — Liberty, Equality, Fraternity",
  objectives: [
    "Explain why people in France were angry with the king and the nobles by 1789.",
    "Describe the main events from the Estates-General to the storming of the Bastille.",
    "Say what 'Liberty, Equality, Fraternity' meant for ordinary people.",
  ],
  keyTerms: [
    { term: "Estates", meaning: "The three groups French society was divided into: clergy, nobility, and everyone else." },
    { term: "Taille", meaning: "A land tax paid only by the Third Estate — the common people." },
    { term: "Bastille", meaning: "A royal prison-fort in Paris, stormed by a crowd on 14 July 1789." },
    { term: "National Assembly", meaning: "The body formed by the Third Estate to write a constitution for France." },
  ],
  slides: [
    {
      title: "France in 1789: a kingdom in trouble",
      bullets: [
        "King Louis XVI ruled France; the treasury was nearly empty after costly wars.",
        "Society was split into three Estates — but only the Third Estate paid most taxes.",
        "Bad harvests made bread costly. Hungry people blamed the king.",
      ],
      boardNote: "Draw the three Estates as a pyramid. Ask: who carries the weight?",
    },
    {
      title: "The Third Estate says: enough",
      bullets: [
        "The king called the Estates-General in May 1789 to approve new taxes.",
        "The Third Estate demanded voting by head, not by Estate — and was refused.",
        "They walked out and declared themselves the National Assembly.",
      ],
      boardNote: "Tennis Court Oath, 20 June 1789: 'We will not leave until France has a constitution.'",
    },
    {
      title: "14 July 1789: the Bastille falls",
      bullets: [
        "Paris crowds feared the king's soldiers would crush the Assembly.",
        "They stormed the Bastille prison to seize arms and gunpowder.",
        "The fall of the Bastille became the symbol of the Revolution — still France's national day.",
      ],
    },
    {
      title: "New ideas take charge",
      bullets: [
        "The Declaration of the Rights of Man (1789) said all men are born free and equal.",
        "Privileges of the clergy and nobility were abolished in one night, 4 August 1789.",
        "Thinkers like Rousseau had argued that power comes from the people, not the king.",
      ],
      boardNote: "Write the three words large: Liberty · Equality · Fraternity.",
    },
    {
      title: "Why it still matters",
      bullets: [
        "The Revolution ended the idea that birth decides your rights.",
        "Its ideas travelled: constitutions and freedom movements across Europe and beyond.",
        "It also turned violent — a warning that change without limits can harm the innocent.",
      ],
    },
    {
      title: "Recap: tell your partner",
      bullets: [
        "One cause of the Revolution.",
        "One event of 1789, with its date.",
        "One idea from the Revolution that you see in India today.",
      ],
      boardNote: "Exit ticket: collect one line from every student before they leave.",
    },
  ],
  worksheet: {
    instructions: "Answer in your notebook. Write full sentences for Section B and C.",
    sections: [
      {
        heading: "A. Remember",
        questions: [
          "Fill in the blanks: French society was divided into ______ Estates. The tax called ______ was paid only by the Third Estate.",
          "On what date was the Bastille stormed? Why is that date still celebrated in France?",
          "Name the assembly formed by the Third Estate in June 1789.",
        ],
      },
      {
        heading: "B. Understand",
        questions: [
          "Why was the Third Estate angry about taxes? Explain in 3–4 lines.",
          "What did the Tennis Court Oath promise?",
          "'All men are born free and equal.' Which document said this, and what did it change?",
        ],
      },
      {
        heading: "C. Apply and think",
        questions: [
          "Imagine you are a baker in Paris in July 1789. Write 4 lines of your diary for 14 July.",
          "Liberty, Equality, Fraternity — find one example of each in your school or village life.",
          "The Revolution gave people rights but also turned violent. Can a good idea go wrong? Give one reason for your answer.",
        ],
      },
    ],
  },
  quiz: [
    {
      question: "Who paid the taille tax in France before the Revolution?",
      options: ["The clergy", "The nobility", "The Third Estate", "The king"],
      answerIndex: 2,
      explanation: "Only the Third Estate — common people — paid the taille, a major cause of anger.",
    },
    {
      question: "The Bastille was stormed on…",
      options: ["4 August 1789", "14 July 1789", "20 June 1789", "5 May 1789"],
      answerIndex: 1,
      explanation: "14 July 1789; it is still France's national day.",
    },
    {
      question: "The Third Estate declared itself the…",
      options: ["Estates-General", "National Assembly", "Parliament of Paris", "Royal Council"],
      answerIndex: 1,
      explanation: "Refused voting by head, they formed the National Assembly to write a constitution.",
    },
    {
      question: "Which thinker argued that power comes from the people?",
      options: ["Louis XVI", "Rousseau", "Napoleon", "Voltaire's king"],
      answerIndex: 1,
      explanation: "Rousseau's ideas on the people's will inspired the revolutionaries.",
    },
    {
      question: "'Liberty, Equality, Fraternity' means…",
      options: [
        "Freedom, equal rights, brotherhood",
        "Taxes, army, king",
        "Land, bread, peace only",
        "Church, noble, commoner",
      ],
      answerIndex: 0,
      explanation: "The three-word slogan of the Revolution.",
    },
  ],
  homework:
    "Ask an elder at home: 'What is one right you have today that your grandparents did not?' Write their answer in 5 lines and connect it to one idea from today's lesson.",
};

const PHOTOSYNTHESIS: PackBody = {
  title: "Photosynthesis — How Plants Cook Their Food",
  objectives: [
    "State what a plant needs to make food: sunlight, water, air and chlorophyll.",
    "Write the word equation of photosynthesis and explain each part.",
    "Explain why leaves are green and why most life depends on this process.",
  ],
  keyTerms: [
    { term: "Chlorophyll", meaning: "The green pigment in leaves that traps sunlight." },
    { term: "Stomata", meaning: "Tiny pores under the leaf through which air enters and leaves." },
    { term: "Glucose", meaning: "The sugar a plant makes as food during photosynthesis." },
    { term: "Oxygen", meaning: "The gas released by leaves, which animals need to breathe." },
  ],
  slides: [
    {
      title: "Plants make their own food",
      bullets: [
        "Animals hunt or graze. Plants cook — inside their leaves.",
        "This cooking process is called photosynthesis: photo = light, synthesis = making.",
        "The kitchen is the leaf; the stove is sunlight.",
      ],
      boardNote: "Hold up a leaf. Ask: where is the kitchen in this?",
    },
    {
      title: "Four ingredients",
      bullets: [
        "Sunlight — the energy source.",
        "Water — absorbed by roots, carried up the stem.",
        "Carbon dioxide — taken from air through stomata.",
        "Chlorophyll — the green pigment that traps light.",
      ],
    },
    {
      title: "The word equation",
      bullets: [
        "Carbon dioxide + Water —(sunlight, chlorophyll)→ Glucose + Oxygen",
        "Glucose is stored as starch — the plant's food reserve.",
        "Oxygen escapes through stomata into the air we breathe.",
      ],
      boardNote: "Write the equation big. Students copy it into notebooks.",
    },
    {
      title: "How do we know it happens?",
      bullets: [
        "A leaf kept in darkness for a day, then tested with iodine, shows no starch.",
        "A water plant in sunlight releases bubbles — that gas is oxygen.",
        "Variegated leaves make starch only in their green parts.",
      ],
    },
    {
      title: "Why it matters to us",
      bullets: [
        "Nearly all food chains begin with photosynthesis.",
        "It keeps oxygen in the air and takes in carbon dioxide.",
        "Cutting trees weakens both gifts — food and clean air.",
      ],
    },
    {
      title: "Recap: one-minute challenge",
      bullets: [
        "Name the four ingredients without looking.",
        "Say the word equation to your partner.",
        "Give one reason a plant in a dark room slowly dies.",
      ],
      boardNote: "Exit ticket: the word equation, from memory.",
    },
  ],
  worksheet: {
    instructions: "Draw diagrams where asked. Label neatly — labels carry marks.",
    sections: [
      {
        heading: "A. Remember",
        questions: [
          "Fill in the blanks: The green pigment in leaves is ______. Air enters the leaf through tiny pores called ______.",
          "Write the word equation of photosynthesis.",
          "Which gas is released during photosynthesis?",
        ],
      },
      {
        heading: "B. Understand",
        questions: [
          "Why are leaves mostly green? Answer in 2–3 lines.",
          "A plant is kept in a dark cupboard for a week. What will happen to it, and why?",
          "How does water reach the leaf from the soil?",
        ],
      },
      {
        heading: "C. Apply and think",
        questions: [
          "Draw and label a leaf showing sunlight, carbon dioxide, water, glucose and oxygen.",
          "A farmer plants trees around his field. Give two ways the trees help his crop and his family.",
          "If all plants stopped photosynthesis for one month, list three things that would change.",
        ],
      },
    ],
  },
  quiz: [
    {
      question: "Which pigment traps sunlight in a leaf?",
      options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"],
      answerIndex: 1,
      explanation: "Chlorophyll gives leaves their green colour and traps light energy.",
    },
    {
      question: "Photosynthesis releases which gas?",
      options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
      answerIndex: 2,
      explanation: "Oxygen is released through the stomata.",
    },
    {
      question: "The food made by the plant is stored as…",
      options: ["Protein", "Starch", "Fat", "Salt"],
      answerIndex: 1,
      explanation: "Glucose made in the leaf is stored as starch.",
    },
    {
      question: "Air enters the leaf through…",
      options: ["Roots", "Veins", "Stomata", "Petals"],
      answerIndex: 2,
      explanation: "Stomata are tiny pores, mostly on the underside of the leaf.",
    },
    {
      question: "Which of these is NOT needed for photosynthesis?",
      options: ["Sunlight", "Water", "Carbon dioxide", "Soil minerals as food"],
      answerIndex: 3,
      explanation: "Plants make food from light, water and air — minerals help growth but are not the food.",
    },
  ],
  homework:
    "Keep one small plant near a window and cover one leaf with black paper. After three days, compare the covered leaf with the others and write what you observe.",
};

const CACHED: Array<{ match: RegExp; body: PackBody }> = [
  { match: /french revolution/i, body: FRENCH_REVOLUTION },
  { match: /photosynthesis/i, body: PHOTOSYNTHESIS },
];

/** Hand-authored packs shown on the landing page, no generation needed. */
export const EXAMPLE_PACKS: LessonPack[] = [
  {
    ...FRENCH_REVOLUTION,
    topic: "The French Revolution",
    classLevel: 8,
    subject: "Social Science",
    language: "en",
    source: "demo",
    generatedAt: "2026-12-16T00:00:00.000Z",
  },
  {
    ...PHOTOSYNTHESIS,
    topic: "Photosynthesis",
    classLevel: 7,
    subject: "Science",
    language: "en",
    source: "demo",
    generatedAt: "2026-12-16T00:00:00.000Z",
  },
];

const SUBJECT_FLAVOUR: Record<string, { hook: string; apply: string; think: string }> = {
  "Social Science": {
    hook: "Start with a person, a place, or a decision — history is people making choices.",
    apply: "Connect the topic to one event or place near your own town or state.",
    think: "Whose point of view is missing from this story, and why does that matter?",
  },
  Science: {
    hook: "Start with something students can see, touch, or test in the classroom.",
    apply: "Predict what changes if one condition in the process is removed, then reason it out.",
    think: "Design a simple test that could prove your explanation wrong.",
  },
  Mathematics: {
    hook: "Start with a sharing, measuring, or money problem from daily life.",
    apply: "Solve one problem two different ways and compare which is shorter and why.",
    think: "Where does this method break down? Find a case it cannot handle.",
  },
  English: {
    hook: "Start by reading one strong line aloud and asking what picture it creates.",
    apply: "Rewrite one sentence from the lesson in your own words without losing its meaning.",
    think: "What would change if the same idea were written for a younger reader?",
  },
  Hindi: {
    hook: "पाठ की शुरुआत किसी परिचित उदाहरण या कहानी से करें।",
    apply: "पाठ के एक विचार को अपने शब्दों में लिखिए।",
    think: "लेखक का मुख्य संदेश आज के जीवन में कैसे उपयोगी है?",
  },
  "Computer Science": {
    hook: "Start by doing the task by hand, slowly — then show how the computer does it.",
    apply: "Trace the steps on paper with a small example before touching a keyboard.",
    think: "What input would break this method, and how would you guard against it?",
  },
};

function genericPack(req: GenerateRequest): PackBody {
  const { topic, classLevel, subject, language } = req;
  const flavour = SUBJECT_FLAVOUR[subject] ?? SUBJECT_FLAVOUR["Social Science"];
  const senior = classLevel >= 9;

  if (language === "hi") {
    return {
      title: `${topic} — कक्षा ${classLevel} पाठ`,
      objectives: [
        `${topic} का मुख्य विचार अपने शब्दों में समझाना।`,
        `${topic} से जुड़े प्रमुख तथ्य और उदाहरण याद रखना।`,
        `${topic} को दैनिक जीवन से जोड़कर एक उदाहरण देना।`,
      ],
      keyTerms: [
        { term: topic, meaning: "आज के पाठ का मुख्य विषय — पहले इसकी सरल परिभाषा लिखिए।" },
        { term: "मुख्य विचार", meaning: "वह एक बात जो हर विद्यार्थी को पाठ के अंत में याद रहनी चाहिए।" },
        { term: "उदाहरण", meaning: "मुख्य विचार को स्पष्ट करने वाला परिचित प्रसंग।" },
      ],
      slides: [
        { title: "आज का प्रश्न", bullets: [`आज हम ${topic} को समझेंगे।`, "पहले अनुमान लगाइए: यह विषय हमारे जीवन में कहाँ दिखता है?", flavour.hook], boardNote: "विद्यार्थियों के अनुमान बोर्ड पर लिखिए।" },
        { title: "मुख्य विचार", bullets: [`${topic} की सरल परिभाषा बोर्ड पर लिखिए।`, "परिभाषा के हर कठिन शब्द को आसान भाषा में समझाइए।", "एक परिचित उदाहरण से विचार को जोड़िए।"] },
        { title: "मुख्य भाग", bullets: ["विषय को दो-तीन छोटे भागों में बाँटिए।", "हर भाग के लिए एक तथ्य और एक उदाहरण दीजिए।", senior ? "कारण और परिणाम का संबंध स्पष्ट कीजिए।" : "चित्र या तालिका से क्रम स्पष्ट कीजिए।"] },
        { title: "दैनिक जीवन से संबंध", bullets: [flavour.apply, "विद्यार्थियों से अपने घर या गाँव का एक उदाहरण पूछिए।", "सही उदाहरणों को बोर्ड पर स्थान दीजिए।"] },
        { title: "सामान्य भूल", bullets: [`${topic} के बारे में एक आम गलतफहमी बताइए।`, "सही बात उदाहरण सहित स्पष्ट कीजिए।", "विद्यार्थियों से पूछिए: अब आप क्या कहेंगे?"] },
        { title: "दोहराव", bullets: ["मुख्य विचार एक वाक्य में कहिए।", "दो प्रमुख तथ्य याद कीजिए।", "एक प्रश्न जो अभी भी मन में है, लिखिए।"], boardNote: "बाहर जाने से पहले हर विद्यार्थी से एक पंक्ति लीजिए।" },
      ],
      worksheet: {
        instructions: "उत्तर अपनी कॉपी में लिखिए। खंड B और C में पूरे वाक्य लिखिए।",
        sections: [
          { heading: "A. याद कीजिए", questions: [`${topic} की परिभाषा अपने शब्दों में लिखिए।`, "आज के पाठ के दो प्रमुख तथ्य लिखिए।", "एक कठिन शब्द चुनकर उसका अर्थ लिखिए।"] },
          { heading: "B. समझिए", questions: [`${topic} क्यों महत्वपूर्ण है? 3–4 पंक्तियों में समझाइए।`, "पाठ का मुख्य उदाहरण अपने शब्दों में लिखिए।"] },
          { heading: "C. सोचिए", questions: [flavour.apply, flavour.think] },
        ],
      },
      quiz: [
        { question: `आज के पाठ का मुख्य विषय क्या था?`, options: [topic, "खेल-कूद", "मौसम", "यात्रा"], answerIndex: 0, explanation: `पाठ ${topic} पर था।` },
        { question: "मुख्य विचार को याद रखने का सबसे अच्छा तरीका है…", options: ["केवल रटना", "उदाहरण से जोड़ना", "छोड़ देना", "केवल शीर्षक पढ़ना"], answerIndex: 1, explanation: "उदाहरण से जुड़ा विचार लंबे समय तक याद रहता है।" },
        { question: "परिभाषा लिखते समय सबसे पहले क्या करना चाहिए?", options: ["कठिन शब्द लिखना", "सरल भाषा में अर्थ लिखना", "चित्र बनाना", "प्रश्न छोड़ना"], answerIndex: 1, explanation: "सरल भाषा में अर्थ ही परिभाषा की नींव है।" },
        { question: "सामान्य भूल को सुधारने का तरीका है…", options: ["चुप रहना", "उदाहरण सहित सही बात बताना", "विषय बदलना", "केवल उत्तर बताना"], answerIndex: 1, explanation: "उदाहरण सहित सुधार सबसे प्रभावी होता है।" },
        { question: "पाठ के अंत में दोहराव क्यों करते हैं?", options: ["समय बिताने के लिए", "मुख्य बातें पक्की करने के लिए", "कॉपी भरने के लिए", "कोई कारण नहीं"], answerIndex: 1, explanation: "दोहराव से मुख्य विचार पक्का होता है।" },
      ],
      homework: `${topic} पर घर पर किसी बड़े से बात कीजिए और उनकी एक बात 5 पंक्तियों में लिखकर लाइए।`,
    };
  }

  return {
    title: `${topic} — Class ${classLevel} ${subject}`,
    objectives: [
      `Explain the main idea of ${topic} in your own words.`,
      `Recall the key facts, steps, or events that make up ${topic}.`,
      `Connect ${topic} to one example from daily life.`,
    ],
    keyTerms: [
      { term: topic, meaning: "Today's main topic — write its simple definition first, then refine it together." },
      { term: "Main idea", meaning: "The one sentence every student should remember when the period ends." },
      { term: "Example", meaning: "A familiar case that makes the main idea easy to see." },
      ...(senior
        ? [{ term: "Cause and effect", meaning: "What led to it, and what it led to — the chain behind the topic." }]
        : []),
    ],
    slides: [
      {
        title: "Today's big question",
        bullets: [
          `Today we unpack ${topic}.`,
          "First, guess: where do you already meet this in daily life?",
          flavour.hook,
        ],
        boardNote: "Write student guesses on the board; revisit them at the end.",
      },
      {
        title: "The main idea",
        bullets: [
          `Write a one-line definition of ${topic} on the board.`,
          "Unpack every hard word in it into simple language.",
          "Anchor it with one familiar example before going deeper.",
        ],
      },
      {
        title: "The key parts",
        bullets: [
          `Break ${topic} into two or three parts, in order.`,
          "For each part: one fact, one example, one check question.",
          senior
            ? "Make the cause-and-effect chain explicit at each step."
            : "Use a diagram or table so the order is visible, not just heard.",
        ],
      },
      {
        title: "Where it shows up in life",
        bullets: [
          flavour.apply,
          "Ask for one example from home, the market, or the school ground.",
          "Put the best student examples on the board next to the definition.",
        ],
      },
      {
        title: "The common confusion",
        bullets: [
          `Name the mistake students most often make with ${topic}.`,
          "Show why it is tempting, then correct it with the example.",
          "Ask: what will you say next time instead?",
        ],
      },
      {
        title: "Recap: tell your partner",
        bullets: [
          "The main idea, in one sentence.",
          "Two key facts from today.",
          "One question you still have.",
        ],
        boardNote: "Exit ticket: one line from every student before they leave.",
      },
    ],
    worksheet: {
      instructions: "Answer in your notebook. Write full sentences for Sections B and C.",
      sections: [
        {
          heading: "A. Remember",
          questions: [
            `Define ${topic} in your own words.`,
            "Write two key facts from today's lesson.",
            "Pick one key term and write its meaning with an example.",
          ],
        },
        {
          heading: "B. Understand",
          questions: [
            `Why does ${topic} matter? Explain in 3–4 lines.`,
            "Describe today's main example in your own words.",
            senior
              ? "Explain one cause and one effect connected to this topic."
              : "Draw or describe the order of the key parts.",
          ],
        },
        {
          heading: "C. Apply and think",
          questions: [flavour.apply, flavour.think],
        },
      ],
    },
    quiz: [
      {
        question: `What was today's main topic?`,
        options: [topic, "Sports day", "The weather", "A field trip"],
        answerIndex: 0,
        explanation: `The lesson was about ${topic}.`,
      },
      {
        question: "The best way to remember a main idea is to…",
        options: ["Only memorise it", "Connect it to an example", "Skip it", "Read only the title"],
        answerIndex: 1,
        explanation: "Ideas tied to examples stay in memory far longer.",
      },
      {
        question: "When writing a definition, you should first…",
        options: ["Use hard words", "State the meaning in simple language", "Draw a picture", "Leave it blank"],
        answerIndex: 1,
        explanation: "Simple-language meaning is the foundation of a good definition.",
      },
      {
        question: "A common confusion is best corrected by…",
        options: ["Staying silent", "Showing the correct idea with an example", "Changing the topic", "Giving only the answer"],
        answerIndex: 1,
        explanation: "Correction with an example is what actually fixes the mistake.",
      },
      {
        question: "Why do we recap at the end of a lesson?",
        options: ["To pass time", "To fix the main points in memory", "To fill the notebook", "No reason"],
        answerIndex: 1,
        explanation: "Recap locks in the main idea before students leave.",
      },
    ],
    homework: `Talk to an elder at home about ${topic}: ask where they have seen it in real life, and write their answer in 5 lines.`,
  };
}

export function demoPack(req: GenerateRequest, source: "demo" | "demo-fallback" = "demo"): LessonPack {
  const cached = CACHED.find((c) => c.match.test(req.topic));
  const body = cached && req.language === "en" ? cached.body : genericPack(req);
  return {
    ...body,
    topic: req.topic,
    classLevel: req.classLevel,
    subject: req.subject,
    language: req.language,
    source,
    generatedAt: new Date().toISOString(),
  };
}
