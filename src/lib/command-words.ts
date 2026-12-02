export interface CommandWord {
  word: string;
  level: "Knowledge" | "Application" | "Analysis & Evaluation";
  meaning: string;
  examinerExpects: string;
  example: string;
}

/**
 * CSEC-style command word glossary. CXC syllabuses group assessment
 * objectives into cognitive levels (commonly Knowledge & Comprehension,
 * Application / Use of Knowledge, and Analysis/Interpretation or
 * Evaluation — the exact labels vary slightly by subject). Subject
 * reports repeatedly flag the same error: answering with the WRONG
 * command word in mind (e.g. describing when asked to explain) loses
 * more marks than not knowing the content at all.
 */
export const commandWords: CommandWord[] = [
  {
    word: "Define",
    level: "Knowledge",
    meaning: "Give the precise meaning of a term.",
    examinerExpects: "A short, accurate statement — no examples or reasoning needed.",
    example: "Define osmosis. → \"The diffusion of water across a selectively permeable membrane, from high to low water concentration.\"",
  },
  {
    word: "State / Give / Name / List",
    level: "Knowledge",
    meaning: "Provide the fact(s) with no explanation.",
    examinerExpects: "A word, phrase or short list — writing more earns no extra marks.",
    example: "State two functions of the cell membrane. → \"Controls substances entering/leaving the cell; protects the cell contents.\"",
  },
  {
    word: "Identify",
    level: "Knowledge",
    meaning: "Pick out and name a specific item, usually from a diagram, passage or data set.",
    examinerExpects: "Point to or name the exact thing asked for.",
    example: "Identify the independent variable in this experiment. → \"The concentration of the acid.\"",
  },
  {
    word: "Describe",
    level: "Application",
    meaning: "Give a detailed account of what something is, looks like, or what happens — the WHAT, in order.",
    examinerExpects: "Specific facts and features, often step-by-step. No reasons needed.",
    example: "Describe how to prepare a slide of onion cells. → List the steps in order: peel, mount in water, add stain, add coverslip...",
  },
  {
    word: "Explain",
    level: "Application",
    meaning: "Say WHY or HOW something happens — describe PLUS give the reason.",
    examinerExpects: "Every point linked with words like \"because\", \"this means that\", \"as a result\". This is the command word students most often under-answer.",
    example: "Explain why the pressure of a gas increases when heated in a sealed container. → \"The particles gain kinetic energy and move faster, so they collide with the container walls more often and with greater force, increasing pressure.\"",
  },
  {
    word: "Calculate",
    level: "Application",
    meaning: "Work out a numerical answer, usually from a formula.",
    examinerExpects: "Show your working (method marks), state the formula, substitute values, give a final answer WITH units.",
    example: "Calculate the resultant force on a 2 kg object accelerating at 3 m/s². → F = ma = 2 × 3 = 6 N.",
  },
  {
    word: "Compare / Contrast",
    level: "Application",
    meaning: "Point out similarities AND/OR differences between two or more things.",
    examinerExpects: "Direct comparisons that mention both items — not two separate descriptions.",
    example: "Compare plant and animal cells. → \"Both have a nucleus and mitochondria, but only plant cells have a cell wall and chloroplasts.\"",
  },
  {
    word: "Outline",
    level: "Application",
    meaning: "Give the main points only, without going into great depth.",
    examinerExpects: "A brief summary covering the key stages or features — less detail than \"describe\".",
    example: "Outline the stages of the water cycle. → Evaporation, condensation, precipitation, collection.",
  },
  {
    word: "Discuss",
    level: "Analysis & Evaluation",
    meaning: "Explore an issue from more than one angle or viewpoint.",
    examinerExpects: "A balanced look at different sides, perspectives or factors — not necessarily a final verdict unless the syllabus says so.",
    example: "Discuss the causes of the 1865 Morant Bay Rebellion. → Cover economic hardship, lack of political rights, and specific triggering events, giving weight to each.",
  },
  {
    word: "Analyse",
    level: "Analysis & Evaluation",
    meaning: "Break something down into its parts and examine how they relate to each other.",
    examinerExpects: "Go beyond description to show patterns, relationships or significance.",
    example: "Analyse the data in the table to identify a trend. → Identify the pattern AND what it suggests about the relationship between the variables.",
  },
  {
    word: "Evaluate / Assess",
    level: "Analysis & Evaluation",
    meaning: "Weigh up strengths and weaknesses, evidence for and against, and reach a supported judgement.",
    examinerExpects: "Consider both sides, THEN commit to a clear conclusion backed by reasoning — stopping after \"both sides\" without a verdict is the most common way top marks are lost here.",
    example: "Evaluate the effectiveness of the 1739 Maroon treaties. → Weigh the gains (land, freedom) against the costs (obligation to capture runaways), then give a reasoned overall judgement.",
  },
  {
    word: "Justify",
    level: "Analysis & Evaluation",
    meaning: "Give reasons to support a decision, choice or conclusion — arguing for ONE position, not weighing both sides.",
    examinerExpects: "A clear stance followed by logical reasons and evidence supporting it.",
    example: "Justify your choice of depreciation method for this business. → State the method chosen and give reasons it suits this specific business's assets.",
  },
  {
    word: "Suggest",
    level: "Analysis & Evaluation",
    meaning: "Apply your knowledge to propose an answer where there may be more than one acceptable response.",
    examinerExpects: "A reasonable, knowledge-based proposal for an unfamiliar situation — not a known textbook fact.",
    example: "Suggest why a plant in a dark cupboard grows pale and tall. → Apply knowledge of photosynthesis/phototropism to an unfamiliar scenario.",
  },
];

export const examTips = [
  {
    title: "Read the command word first",
    body: "Before writing anything, underline the command word. It tells you how much to write and what kind of answer earns marks — writing a perfect \"describe\" answer to an \"explain\" question still loses most of the marks.",
  },
  {
    title: "Match your effort to the marks",
    body: "A 1-mark question wants one fact. A 6-mark \"evaluate\" question wants a structured, multi-part answer with a conclusion. Spend your time where the marks are.",
  },
  {
    title: "\"Explain\" always needs a reason",
    body: "If your answer doesn't contain a \"because\", \"so\", \"which means\", or \"therefore\", you have probably described instead of explained — the single most common way marks are lost across CSEC subjects.",
  },
  {
    title: "\"Evaluate\" and \"discuss\" need both sides — and evaluate needs a verdict",
    body: "Presenting only one side of an argument cannot earn full marks on an evaluate/discuss question. For \"evaluate\" specifically, you must also state which side you find more convincing, and why.",
  },
  {
    title: "Plan your time per paper",
    body: "On Paper 01 (MCQ), don't spend too long on one question — mark your best guess and move on, you can return if time allows. On Paper 02, divide your time by the marks available for each section before you start writing.",
  },
];
