import React, { useEffect, useMemo, useState } from "react";
import { trcnCategories, trcnQuestions } from "./trcnData";

const PROGRESS_KEY = "mennom_trcn_progress_v1";
const MOCK_SECONDS = 30 * 60;
const FREE_QUESTIONS_PER_CATEGORY = 30;
const SESSION_QUESTIONS = 10;
const MOCK_QUESTIONS = 25;

const trcnStudyMaterials = [
  // PEDAGOGY
  {
    id: "pedagogy-material-1",
    category: "Pedagogy",
    title: "Introduction to Teaching and Learning",
    isPremium: false,
    content: `Teaching is the planned process of helping learners acquire knowledge, skills, values and attitudes. Learning is a relatively lasting change in knowledge, behaviour or ability that results from experience and practice.

A teacher guides learning by explaining concepts, asking questions, organising activities and assessing learners' progress.

Important characteristics of effective teaching:
• It is purposeful and directed towards clear learning objectives.
• It considers learners' ages, abilities and individual differences.
• It encourages active participation.
• It uses appropriate teaching methods and instructional materials.
• It includes assessment and feedback.

Learning is more effective when learners are actively involved rather than simply listening. Teachers should connect new ideas to learners' previous knowledge and everyday experiences.

Remember: Teaching is not merely the delivery of information; it is the facilitation of meaningful learning.`,
  },
  {
    id: "pedagogy-material-2",
    category: "Pedagogy",
    title: "Lesson Planning and Instructional Objectives",
    isPremium: false,
    content: `A lesson plan is a teacher's written guide for conducting a lesson. It helps the teacher organise content, activities, resources and assessment within a given period.

A good lesson plan commonly includes:
• Topic and subject.
• Class and duration.
• Previous knowledge.
• Behavioural or learning objectives.
• Instructional materials.
• Introduction.
• Lesson presentation and learner activities.
• Evaluation.
• Conclusion and assignment.

Learning objectives should describe what learners should be able to do at the end of a lesson. Objectives are clearer when they use observable action verbs such as identify, explain, demonstrate, compare and list.

Instructional materials are resources used to make teaching clearer. Examples include charts, pictures, models, real objects, textbooks and audio-visual materials.

A well-prepared lesson plan improves organisation, time management and classroom effectiveness.`,
  },
  {
    id: "pedagogy-material-3",
    category: "Pedagogy",
    title: "Teaching Methods and Classroom Strategies",
    isPremium: true,
    content: `Teaching methods are the approaches teachers use to help learners understand and practise knowledge or skills.

Common methods include:

1. Lecture method: The teacher explains information to learners. It is useful for introducing large amounts of information, but should include opportunities for interaction.

2. Discussion method: Learners exchange ideas under the teacher's guidance. It encourages communication, reasoning and critical thinking.

3. Demonstration method: The teacher shows how a task is performed. It is especially useful for practical subjects and skills.

4. Project method: Learners investigate a topic or solve a problem through planned activities.

5. Question-and-answer method: The teacher uses questions to assess understanding, stimulate thinking and encourage participation.

The choice of method depends on the lesson objectives, subject matter, class size, available resources and learners' needs.

Effective teachers may combine different methods within one lesson.`,
  },
  {
    id: "pedagogy-material-4",
    category: "Pedagogy",
    title: "Classroom Management and Learner Motivation",
    isPremium: true,
    content: `Classroom management involves organising the classroom environment, learner behaviour, time and activities to support effective teaching and learning.

Good classroom management includes:
• Establishing clear classroom rules.
• Applying rules fairly and consistently.
• Preparing lessons and materials before class.
• Managing lesson time.
• Encouraging respectful communication.
• Responding to disruptive behaviour calmly.
• Creating a safe and inclusive environment.

Motivation is the force that encourages a learner to participate and continue learning.

Intrinsic motivation comes from within the learner, such as personal interest or satisfaction. Extrinsic motivation comes from external factors, such as praise, rewards or recognition.

Teachers can motivate learners by setting achievable goals, giving constructive feedback, recognising effort and connecting lessons to real-life experiences.`,
  },
  {
    id: "pedagogy-material-5",
    category: "Pedagogy",
    title: "Educational Assessment and Evaluation",
    isPremium: true,
    content: `Assessment is the process of gathering information about learners' knowledge, skills and progress. Evaluation involves making judgements about the quality or value of learning based on evidence.

Major forms of assessment:

1. Diagnostic assessment: Identifies learners' strengths, weaknesses and prior knowledge before instruction.

2. Formative assessment: Takes place during teaching to monitor progress and improve learning. Examples include class exercises, oral questions and observation.

3. Summative assessment: Measures achievement at the end of a unit, term or course. Examples include final examinations.

4. Continuous assessment: Involves regular assessment of learners over a period of time.

Good assessment should be valid, reliable, fair and appropriate to the learning objectives.

Feedback should explain what learners did well, what needs improvement and how they can improve.`,
  },

  // LITERACY
  {
    id: "literacy-material-1",
    category: "Literacy",
    title: "English Grammar and Parts of Speech",
    isPremium: false,
    content: `Grammar refers to the rules governing how words are formed and arranged in sentences.

The major parts of speech include:

• Noun: Names a person, place, animal, thing or idea. Examples: teacher, school, book and honesty.
• Pronoun: Replaces a noun. Examples: he, she, they and it.
• Verb: Expresses an action or state. Examples: teach, write, learn and is.
• Adjective: Describes a noun or pronoun. Example: intelligent student.
• Adverb: Modifies a verb, adjective or another adverb. Example: she speaks clearly.
• Preposition: Shows a relationship between words. Examples: in, on, under and beside.
• Conjunction: Joins words or clauses. Examples: and, but and because.
• Interjection: Expresses sudden emotion. Examples: Oh! and Hurray!

A complete sentence usually contains a subject and a predicate and expresses a complete thought.`,
  },
  {
    id: "literacy-material-2",
    category: "Literacy",
    title: "Reading Comprehension and Vocabulary",
    isPremium: false,
    content: `Reading comprehension is the ability to understand, interpret and respond to written information.

Useful comprehension skills include:
• Identifying the main idea.
• Recognising supporting details.
• Understanding the meaning of words from context.
• Making reasonable inferences.
• Identifying the writer's purpose.
• Summarising important information.

Vocabulary refers to the words a person understands and uses.

Ways to improve vocabulary:
1. Read different types of texts regularly.
2. Learn the meanings of unfamiliar words.
3. Use a dictionary when necessary.
4. Study synonyms and antonyms.
5. Practise using new words in sentences.

A synonym is a word with a similar meaning to another word. An antonym is a word with an opposite meaning.

For comprehension questions, read the passage carefully and base your answers on the information provided.`,
  },
  {
    id: "literacy-material-3",
    category: "Literacy",
    title: "Sentence Structure and Punctuation",
    isPremium: true,
    content: `A sentence is a group of words that expresses a complete thought.

Common sentence types:
• Declarative: Makes a statement.
• Interrogative: Asks a question.
• Imperative: Gives a command or instruction.
• Exclamatory: Expresses strong emotion.

Sentence structures:
• Simple sentence: Contains one independent clause.
• Compound sentence: Contains two or more independent clauses joined appropriately.
• Complex sentence: Contains an independent clause and at least one dependent clause.

Common punctuation marks:
• Full stop (.) ends a statement.
• Comma (,) separates items or parts of a sentence.
• Question mark (?) ends a direct question.
• Exclamation mark (!) expresses strong feeling.
• Apostrophe (') indicates possession or omitted letters.
• Quotation marks (" ") indicate direct speech or quotations.

Correct punctuation makes writing clearer and prevents misunderstanding.`,
  },
  {
    id: "literacy-material-4",
    category: "Literacy",
    title: "Writing Skills and Composition",
    isPremium: true,
    content: `Good writing communicates ideas clearly, accurately and logically.

A composition usually has three major parts:

1. Introduction: Introduces the topic and gives the reader an idea of what the writing will discuss.

2. Body: Develops the main points with explanations, examples and supporting details.

3. Conclusion: Brings the discussion to a suitable close.

Important writing principles:
• Plan your ideas before writing.
• Arrange ideas in a logical order.
• Use paragraphs appropriately.
• Choose words suitable for the audience and purpose.
• Avoid unnecessary repetition.
• Check grammar, spelling and punctuation.

Formal writing should use polite, clear and appropriate language. Informal writing may use a more conversational style depending on the audience.

Proofreading helps identify errors before a piece of writing is submitted.`,
  },
  {
    id: "literacy-material-5",
    category: "Literacy",
    title: "Oral English and Communication Skills",
    isPremium: true,
    content: `Oral English focuses on speaking and listening skills, including pronunciation, stress, intonation and effective communication.

Pronunciation is the way a word or sound is produced.

Stress is the emphasis placed on a syllable or word. In English, changing the stress can sometimes change meaning or grammatical function.

Intonation is the rise and fall of the voice during speech. It helps communicate questions, statements, emotions and attitudes.

Effective communication involves:
• Speaking clearly.
• Listening attentively.
• Using appropriate language.
• Maintaining a suitable tone.
• Respecting the speaker.
• Asking questions when clarification is needed.

Teachers should model correct pronunciation and create opportunities for learners to practise speaking and listening.`,
  },

  // NUMERACY
  {
    id: "numeracy-material-1",
    category: "Numeracy",
    title: "Basic Arithmetic and Number Operations",
    isPremium: false,
    content: `Numeracy is the ability to understand and use numbers in everyday situations.

The four basic arithmetic operations are:

• Addition (+): Combines quantities.
• Subtraction (−): Finds the difference between quantities.
• Multiplication (×): Represents repeated addition.
• Division (÷): Shares or groups quantities equally.

Example:
12 + 8 = 20
15 − 6 = 9
4 × 5 = 20
20 ÷ 4 = 5

Order of operations is important when solving expressions. A commonly used guide is BODMAS:
• Brackets
• Orders
• Division
• Multiplication
• Addition
• Subtraction

Division and multiplication are performed from left to right, as are addition and subtraction, when they have equal priority.

Always check calculations to reduce errors.`,
  },
  {
    id: "numeracy-material-2",
    category: "Numeracy",
    title: "Fractions, Decimals and Percentages",
    isPremium: false,
    content: `A fraction represents part of a whole. It has a numerator (top number) and denominator (bottom number).

Example: 3/4 means three parts out of four equal parts.

A decimal expresses a number using a decimal point. Example: 0.75.

A percentage means a number out of 100. Example: 75%.

Conversions:
• Fraction to decimal: Divide the numerator by the denominator.
• Decimal to percentage: Multiply by 100.
• Percentage to decimal: Divide by 100.

Examples:
1/2 = 0.5 = 50%
1/4 = 0.25 = 25%
3/4 = 0.75 = 75%

To calculate 20% of 150:
20/100 × 150 = 30.

Fractions, decimals and percentages are different ways of representing parts of a whole.`,
  },
  {
    id: "numeracy-material-3",
    category: "Numeracy",
    title: "Ratio, Proportion and Rates",
    isPremium: true,
    content: `A ratio compares two or more quantities of the same kind.

Example:
If a class has 10 boys and 15 girls, the ratio of boys to girls is 10:15, which simplifies to 2:3.

To simplify a ratio, divide all its terms by their highest common factor.

Proportion describes the equality of two ratios.

Example:
2:3 = 4:6.

A rate compares quantities measured in different units. Examples include kilometres per hour and cost per item.

Direct proportion occurs when two quantities increase or decrease together at a constant rate.

Inverse proportion occurs when one quantity increases as another decreases in a way that keeps their product constant.

Ratios and proportions are useful in sharing, scaling, comparison and everyday calculations.`,
  },
  {
    id: "numeracy-material-4",
    category: "Numeracy",
    title: "Algebra and Basic Equations",
    isPremium: true,
    content: `Algebra uses letters and symbols to represent numbers and relationships.

An algebraic expression may contain variables, constants and operations.

Example: 3x + 5.

A variable is a symbol representing an unknown or changing value. A constant is a fixed value.

An equation states that two expressions are equal.

Example:
x + 4 = 10
Subtract 4 from both sides:
x = 6.

Another example:
3x = 18
Divide both sides by 3:
x = 6.

The balance principle is important: whatever operation is performed on one side of an equation must also be performed on the other side.

Substitution involves replacing a variable with a given value and simplifying the expression.`,
  },
  {
    id: "numeracy-material-5",
    category: "Numeracy",
    title: "Statistics, Averages and Data Interpretation",
    isPremium: true,
    content: `Statistics involves collecting, organising, presenting, analysing and interpreting data.

Common measures of central tendency:

1. Mean: Add all the values and divide by the number of values.

2. Median: Arrange values in order and identify the middle value. If there are two middle values, find their average.

3. Mode: The value that occurs most frequently.

Example:
Data: 2, 3, 3, 4, 8.
Mean = 20 ÷ 5 = 4.
Median = 3.
Mode = 3.

Common ways of presenting data include tables, bar charts, pie charts, line graphs and pictograms.

The range is the difference between the highest and lowest values.

When interpreting data, read titles, labels, scales and units carefully before drawing conclusions.`,
  },

  // ICT
  {
    id: "ict-material-1",
    category: "ICT",
    title: "Introduction to Information and Communication Technology",
    isPremium: false,
    content: `Information and Communication Technology (ICT) refers to technologies used to create, store, process, retrieve and communicate information.

Examples include:
• Computers.
• Smartphones.
• Tablets.
• The internet.
• Television and radio.
• Digital projectors.
• Communication networks.

ICT supports teaching and learning by providing access to information, digital learning materials, communication platforms and interactive learning activities.

Benefits of ICT in education:
• Access to wider learning resources.
• Faster communication.
• Support for distance learning.
• Improved presentation of information.
• Opportunities for collaboration.
• Development of digital skills.

ICT should be used responsibly, safely and in ways that support educational objectives.`,
  },
  {
    id: "ict-material-2",
    category: "ICT",
    title: "Computer Hardware and Software",
    isPremium: false,
    content: `Computer hardware refers to the physical parts of a computer that can be seen and touched.

Examples:
• Monitor: Displays information.
• Keyboard: Used to enter text and commands.
• Mouse: Controls the pointer.
• CPU: Processes instructions.
• Printer: Produces hard copies.
• Speakers: Produce sound.

Software refers to the programs and instructions that tell a computer what to do.

Two major types:
1. System software: Manages computer hardware and provides a platform for applications. An operating system is an example.
2. Application software: Helps users perform specific tasks. Examples include word processors, spreadsheets and presentation software.

Input devices send data into a computer. Output devices present processed information. Storage devices keep data for later use.`,
  },
  {
    id: "ict-material-3",
    category: "ICT",
    title: "Internet, Email and Digital Research",
    isPremium: true,
    content: `The internet is a global network of connected computer networks that allows users to exchange information and communicate.

A web browser is software used to access websites. Examples include Chrome, Firefox and Edge.

A search engine helps users find information online.

Email is an electronic method of sending and receiving messages. A typical email address contains a username, the @ symbol and a domain.

Good digital research practices:
• Identify the information you need.
• Use clear search terms.
• Compare information from reliable sources.
• Check publication dates and authorship.
• Avoid accepting every online claim as true.
• Record sources when preparing academic work.

Digital communication should be respectful and professional. Never share passwords or sensitive personal information carelessly.`,
  },
  {
    id: "ict-material-4",
    category: "ICT",
    title: "Digital Learning and Educational Technology",
    isPremium: true,
    content: `Educational technology involves using tools, resources and systems to improve teaching and learning.

Examples include:
• Learning management systems.
• Digital whiteboards.
• Educational applications.
• Online quizzes.
• Video lessons.
• Projectors.
• Digital libraries.

Blended learning combines face-to-face instruction with online learning activities.

Distance learning allows learners to study without being physically present in the same classroom as the teacher.

Teachers can use technology to share resources, give assignments, assess progress and provide feedback.

Technology should complement sound teaching practice. Teachers should consider accessibility, learners' needs, available devices, internet access and the reliability of digital resources.`,
  },
  {
    id: "ict-material-5",
    category: "ICT",
    title: "Cybersecurity, Data Protection and Digital Citizenship",
    isPremium: true,
    content: `Cybersecurity refers to practices used to protect computers, networks, systems and information from unauthorised access, damage or misuse.

Important safety practices:
• Use strong, unique passwords.
• Do not share passwords or verification codes.
• Avoid suspicious links and attachments.
• Keep software updated.
• Use trusted websites and applications.
• Log out of shared devices.
• Back up important files.

Phishing is an attempt to trick people into revealing sensitive information through deceptive messages or websites.

Digital citizenship means using technology responsibly, ethically and respectfully.

Teachers should help learners understand online safety, privacy, responsible communication, copyright and the consequences of cyberbullying.

Personal information should be handled carefully and only shared when appropriate.`,
  },

  // SAFEGUARDING
  {
    id: "safeguarding-material-1",
    category: "Safeguarding",
    title: "Child Protection and Safeguarding Basics",
    isPremium: false,
    content: `Safeguarding refers to actions taken to protect children and vulnerable learners from harm, abuse, neglect and exploitation.

Child protection is an important part of safeguarding. It focuses on preventing and responding to situations where a child may be at risk.

Teachers have a responsibility to:
• Maintain a safe learning environment.
• Treat learners with dignity and respect.
• Be alert to signs of possible abuse or neglect.
• Follow school safeguarding procedures.
• Report concerns through appropriate channels.
• Avoid actions that place learners at risk.

Every child deserves protection regardless of background, ability, gender or circumstances.

A teacher should never ignore a reasonable concern about a learner's safety. Concerns should be handled responsibly and reported to the designated safeguarding authority in accordance with applicable procedures.`,
  },
  {
    id: "safeguarding-material-2",
    category: "Safeguarding",
    title: "Child Rights, Welfare and Responsibilities of Teachers",
    isPremium: false,
    content: `Child rights recognise that children deserve protection, care, development and opportunities to participate in matters affecting them.

Important child rights include:
• The right to education.
• The right to protection from abuse and exploitation.
• The right to healthcare.
• The right to identity.
• The right to express views appropriately.
• The right to fair and respectful treatment.

Teachers support learners' welfare by promoting inclusion, fairness, safety and positive relationships.

Teachers should avoid discrimination, humiliation, intimidation and unfair punishment.

The best interests and welfare of the child should guide decisions affecting learners.

A teacher should understand relevant school policies and applicable child-protection laws and procedures.`,
  },
  {
    id: "safeguarding-material-3",
    category: "Safeguarding",
    title: "Recognising Abuse, Neglect and Warning Signs",
    isPremium: true,
    content: `Child abuse may involve physical, emotional or sexual harm. Neglect occurs when a child's basic needs are not adequately met.

Possible forms include:

1. Physical abuse: Deliberate physical harm or injury.
2. Emotional abuse: Behaviour that seriously harms a child's emotional development or self-worth.
3. Sexual abuse: Involving a child in sexual activity or exploitation.
4. Neglect: Failure to provide necessary care, supervision, food, shelter, education or medical attention.

Possible warning signs may include unexplained injuries, sudden behavioural changes, persistent fear, withdrawal, poor hygiene or frequent unexplained absence.

These signs do not automatically prove abuse. Teachers should avoid making accusations or conducting their own investigations.

Listen calmly, record factual observations and report concerns through the appropriate safeguarding procedures.`,
  },
  {
    id: "safeguarding-material-4",
    category: "Safeguarding",
    title: "Reporting Procedures, Confidentiality and Professional Boundaries",
    isPremium: true,
    content: `When a learner raises a safeguarding concern, the teacher should remain calm, listen carefully and take the concern seriously.

Appropriate actions include:
• Reassuring the learner that they did the right thing by speaking up.
• Listening without leading or pressuring the learner.
• Avoiding promises of absolute secrecy.
• Recording the learner's words accurately where appropriate.
• Reporting the concern promptly through the designated school procedure.
• Seeking immediate assistance if there is an urgent safety risk.

Confidentiality means sharing sensitive information only with people who need it to protect the learner or respond appropriately.

Professional boundaries help teachers maintain safe and respectful relationships with learners.

Teachers should avoid inappropriate private contact, favouritism, exploitation and conduct that could place a learner at risk.`,
  },
  {
    id: "safeguarding-material-5",
    category: "Safeguarding",
    title: "School Safety, Bullying Prevention and Inclusive Practice",
    isPremium: true,
    content: `A safe school environment protects learners physically, emotionally and socially.

Bullying is repeated behaviour intended to hurt, intimidate or undermine another person. It may be physical, verbal, social or carried out through digital platforms.

Teachers can help prevent bullying by:
• Establishing clear expectations for respectful behaviour.
• Encouraging learners to report concerns.
• Responding promptly to incidents.
• Supporting affected learners.
• Following school reporting procedures.
• Promoting empathy and cooperation.

Inclusive practice means ensuring that learners with different backgrounds, abilities and needs can participate meaningfully in education.

Teachers should identify barriers to learning, avoid discrimination and provide appropriate support.

School safety also involves safe facilities, appropriate supervision, emergency procedures and awareness of potential hazards.`,
  },
];

const styles = {
  page: {
    color: "#172033",
    fontFamily: "inherit",
    width: "100%",
  },
  header: {
    background: "linear-gradient(135deg, #102b50, #176b62)",
    color: "#fff",
    padding: "26px",
    borderRadius: "18px",
    marginBottom: "20px",
  },
  eyebrow: {
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "1.5px",
    opacity: 0.8,
    marginBottom: "8px",
  },
  heading: {
    fontSize: "25px",
    fontWeight: 850,
    margin: "0 0 8px",
  },
  muted: {
    color: "#667085",
    fontSize: "13px",
    lineHeight: 1.6,
  },
  button: {
    border: 0,
    borderRadius: "10px",
    padding: "11px 16px",
    background: "#176b62",
    color: "#fff",
    fontWeight: 750,
    cursor: "pointer",
    fontSize: "13px",
  },
  secondary: {
    border: "1px solid #d9e1e8",
    borderRadius: "10px",
    padding: "10px 14px",
    background: "#fff",
    color: "#26364a",
    fontWeight: 700,
    cursor: "pointer",
    fontSize: "13px",
  },
  card: {
    border: "1px solid #e4e9ef",
    background: "#fff",
    borderRadius: "14px",
    padding: "17px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "13px",
  },
  stat: {
    border: "1px solid #e4e9ef",
    borderRadius: "12px",
    padding: "15px",
    background: "#fff",
  },
  badge: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "20px",
    background: "#e9f5f1",
    color: "#176b62",
    fontSize: "11px",
    fontWeight: 800,
  },
};

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getQuestionNumber(question) {
  const match = String(question.id || "").match(/(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");

    return {
      attempts: Number(saved.attempts || 0),
      bestScore: Number(saved.bestScore || 0),
      lastScore: Number(saved.lastScore || 0),
      completed: Number(saved.completed || 0),
    };
  } catch {
    return {
      attempts: 0,
      bestScore: 0,
      lastScore: 0,
      completed: 0,
    };
  }
}

function getFreeQuestions(categoryName) {
  return trcnQuestions
    .filter(
      (question) =>
        question.category === categoryName &&
        getQuestionNumber(question) <= FREE_QUESTIONS_PER_CATEGORY
    )
    .sort((a, b) => getQuestionNumber(a) - getQuestionNumber(b));
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export default function TRCN({
  isPremium,
  onSubscribe,
  paymentLoading,
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    trcnCategories[0]?.name || "Pedagogy"
  );
  const [view, setView] = useState("overview");
  const [materialCategory, setMaterialCategory] = useState(
    trcnCategories[0]?.name || "Pedagogy"
  );
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(MOCK_SECONDS);
  const [isMock, setIsMock] = useState(false);
  const [progress, setProgress] = useState(readProgress);
  const [lastResult, setLastResult] = useState(null);

  const category = useMemo(
    () =>
      trcnCategories.find((item) => item.name === selectedCategory) ||
      trcnCategories[0],
    [selectedCategory]
  );

  const categoryQuestions = useMemo(
    () =>
      trcnQuestions
        .filter((item) => item.category === selectedCategory)
        .sort((a, b) => getQuestionNumber(a) - getQuestionNumber(b)),
    [selectedCategory]
  );

  const freeCategoryQuestions = useMemo(
    () => getFreeQuestions(selectedCategory),
    [selectedCategory]
  );

  const availableCategoryQuestions = isPremium
    ? categoryQuestions
    : freeCategoryQuestions;

  const categoryMaterials = useMemo(
    () =>
      trcnStudyMaterials.filter(
        (item) => item.category === materialCategory
      ),
    [materialCategory]
  );

  const visibleMaterials = isPremium
    ? categoryMaterials
    : categoryMaterials.filter((item) => !item.isPremium);

  const score = useMemo(
    () =>
      quizQuestions.reduce((total, question, index) => {
        return total + (answers[index] === question.answer ? 1 : 0);
      }, 0),
    [quizQuestions, answers]
  );

  const currentQuestion = quizQuestions[current];

  const freeMockPool = useMemo(
    () =>
      trcnCategories.flatMap((item) =>
        getFreeQuestions(item.name)
      ),
    []
  );

  const handleSubscribe = () => {
    if (typeof onSubscribe === "function") {
      onSubscribe();
    }
  };

  const startQuiz = (mock = false) => {
    let pool;

    if (mock) {
      pool = isPremium ? trcnQuestions : freeMockPool;
    } else {
      pool = availableCategoryQuestions;
    }

    if (!pool.length) {
      alert("No questions are currently available for this category.");
      return;
    }

    const numberOfQuestions = mock
      ? Math.min(MOCK_QUESTIONS, pool.length)
      : Math.min(SESSION_QUESTIONS, pool.length);

    const selectedQuestions = shuffle(pool).slice(
      0,
      numberOfQuestions
    );

    setQuizQuestions(selectedQuestions);
    setAnswers({});
    setCurrent(0);
    setIsMock(mock);
    setSecondsLeft(MOCK_SECONDS);
    setLastResult(null);
    setView("quiz");
  };

  const finishQuiz = () => {
    if (!quizQuestions.length) return;

    const finalScore = quizQuestions.reduce(
      (total, question, index) =>
        total + (answers[index] === question.answer ? 1 : 0),
      0
    );

    const percentage = Math.round(
      (finalScore / quizQuestions.length) * 100
    );

    const updated = {
      attempts: progress.attempts + 1,
      bestScore: Math.max(progress.bestScore, percentage),
      lastScore: percentage,
      completed: progress.completed + 1,
    };

    setProgress(updated);
    setLastResult({
      score: finalScore,
      total: quizQuestions.length,
      percentage,
      questions: quizQuestions,
      answers: { ...answers },
      mock: isMock,
    });

    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
    } catch {
      // The quiz result still displays if browser storage is unavailable.
    }

    setView("result");
  };

  useEffect(() => {
    if (view !== "quiz" || !isMock) return;

    if (secondsLeft <= 0) {
      finishQuiz();
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [view, isMock, secondsLeft]);

  const goHome = () => {
    setView("overview");
    setQuizQuestions([]);
    setAnswers({});
    setCurrent(0);
  };

  const openCategory = (name) => {
    setSelectedCategory(name);
    setView("category");
  };

  const openMaterials = (name) => {
    setMaterialCategory(name);
    setSelectedMaterial(null);
    setView("materials");
  };

  const selectAnswer = (optionIndex) => {
    setAnswers((previous) => ({
      ...previous,
      [current]: optionIndex,
    }));
  };

  const progressPercent =
    quizQuestions.length > 0
      ? Math.round(
          (Object.keys(answers).length / quizQuestions.length) * 100
        )
      : 0;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={styles.eyebrow}>
          MENNOM STUDYHUB · TRCN PREPARATION
        </div>

        <h2 style={styles.heading}>
          Professional Teacher Preparation
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: "13px",
            lineHeight: 1.7,
            opacity: 0.9,
          }}
        >
          Prepare for your TRCN examination with practice questions,
          study materials and mock examinations.
        </p>

        <div style={{ marginTop: "15px" }}>
          {isPremium ? (
            <span
              style={{
                ...styles.badge,
                background: "#d8f5e7",
                color: "#176b45",
              }}
            >
              PREMIUM ACCESS ACTIVE
            </span>
          ) : (
            <span
              style={{
                ...styles.badge,
                background: "#fff0d8",
                color: "#87520a",
              }}
            >
              FREE ACCESS
            </span>
          )}
        </div>
      </div>

      {view === "overview" && (
        <>
          <div style={styles.grid}>
            <div style={styles.stat}>
              <div style={styles.muted}>Total question bank</div>
              <div style={{ fontSize: "25px", fontWeight: 850 }}>
                500
              </div>
              <div style={styles.muted}>Across five categories</div>
            </div>

            <div style={styles.stat}>
              <div style={styles.muted}>Your attempts</div>
              <div style={{ fontSize: "25px", fontWeight: 850 }}>
                {progress.attempts}
              </div>
              <div style={styles.muted}>Completed practice sessions</div>
            </div>

            <div style={styles.stat}>
              <div style={styles.muted}>Best score</div>
              <div style={{ fontSize: "25px", fontWeight: 850 }}>
                {progress.bestScore}%
              </div>
              <div style={styles.muted}>Your highest percentage</div>
            </div>

            <div style={styles.stat}>
              <div style={styles.muted}>Latest score</div>
              <div style={{ fontSize: "25px", fontWeight: 850 }}>
                {progress.lastScore}%
              </div>
              <div style={styles.muted}>Your most recent attempt</div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
              margin: "25px 0 13px",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: "18px" }}>
                TRCN Preparation Categories
              </h3>
              <p style={{ ...styles.muted, margin: "5px 0 0" }}>
                Select a category to study or practise.
              </p>
            </div>

            <button
              style={styles.secondary}
              onClick={() => setView("materials")}
            >
              All study materials
            </button>
          </div>

          <div style={styles.grid}>
            {trcnCategories.map((item) => {
              const total = trcnQuestions.filter(
                (question) => question.category === item.name
              ).length;

              const freeTotal = getFreeQuestions(item.name).length;

              return (
                <div
                  key={item.id}
                  style={{
                    ...styles.card,
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div style={styles.badge}>TRCN CATEGORY</div>

                  <h3 style={{ margin: 0, fontSize: "17px" }}>
                    {item.name}
                  </h3>

                  <p style={{ ...styles.muted, margin: 0 }}>
                    {item.description}
                  </p>

                  <div style={{ fontSize: "12px", color: "#475467" }}>
                    {isPremium
                      ? `${total} questions available`
                      : `${freeTotal} free questions · ${total} total`}
                  </div>

                  <button
                    style={{ ...styles.button, marginTop: "auto" }}
                    onClick={() => openCategory(item.name)}
                  >
                    Open category
                  </button>
                </div>
              );
            })}
          </div>

          <div
            style={{
              ...styles.card,
              marginTop: "20px",
              background: "#f7fafc",
            }}
          >
            <h3 style={{ margin: "0 0 7px", fontSize: "17px" }}>
              TRCN Mock Examination
            </h3>

            <p style={{ ...styles.muted, margin: "0 0 14px" }}>
              Test your knowledge with 25 randomly selected questions.
              The mock exam lasts 30 minutes.
            </p>

            <div style={{ ...styles.muted, marginBottom: "13px" }}>
              {isPremium
                ? "Premium mock exam: questions can come from all 500 questions."
                : "Free mock exam: questions come from the 150 free questions across the five categories."}
            </div>

            <button
              style={styles.button}
              onClick={() => startQuiz(true)}
            >
              Start mock examination
            </button>
          </div>

          {!isPremium && (
            <div
              style={{
                ...styles.card,
                marginTop: "18px",
                borderColor: "#e8d5a8",
                background: "#fffbf2",
              }}
            >
              <h3 style={{ margin: "0 0 7px", fontSize: "17px" }}>
                Unlock the complete TRCN preparation package
              </h3>

              <p style={{ ...styles.muted, margin: "0 0 12px" }}>
                Get all 500 questions, all 25 study materials and the
                other Premium features on MENNOM STUDYHUB.
              </p>

              <div style={{ fontWeight: 850, marginBottom: "12px" }}>
                ₦100 · 30 days
              </div>

              <button
                style={styles.button}
                onClick={handleSubscribe}
                disabled={paymentLoading}
              >
                {paymentLoading
                  ? "Processing..."
                  : "Subscribe to Premium"}
              </button>
            </div>
          )}
        </>
      )}

      {view === "category" && category && (
        <>
          <button style={styles.secondary} onClick={goHome}>
            ← Back to TRCN dashboard
          </button>

          <div style={{ ...styles.card, marginTop: "15px" }}>
            <span style={styles.badge}>PREPARATION CATEGORY</span>

            <h2 style={{ fontSize: "23px", margin: "12px 0 6px" }}>
              {category.name}
            </h2>

            <p style={styles.muted}>{category.description}</p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "15px",
              }}
            >
              <div style={styles.stat}>
                <strong>{freeCategoryQuestions.length}</strong>
                <div style={styles.muted}>Free questions</div>
              </div>

              <div style={styles.stat}>
                <strong>{categoryQuestions.length}</strong>
                <div style={styles.muted}>Total questions</div>
              </div>

              <div style={styles.stat}>
                <strong>
                  {isPremium ? "5" : "2"}
                </strong>
                <div style={styles.muted}>Available materials</div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "18px",
              }}
            >
              <button
                style={styles.button}
                onClick={() => startQuiz(false)}
              >
                Start practice
              </button>

              <button
                style={styles.secondary}
                onClick={() => openMaterials(category.name)}
              >
                Study materials
              </button>
            </div>
          </div>

          <div style={{ ...styles.card, marginTop: "15px" }}>
            <h3 style={{ margin: "0 0 8px" }}>
              Your practice access
            </h3>

            <p style={styles.muted}>
              {isPremium
                ? `You can practise with all ${categoryQuestions.length} questions in this category. Each session selects 10 questions randomly.`
                : `You can practise with the first ${freeCategoryQuestions.length} free questions in this category. Each session selects 10 questions randomly. Upgrade to Premium to unlock the complete question bank.`}
            </p>
          </div>
        </>
      )}

      {view === "materials" && (
        <>
          <button style={styles.secondary} onClick={goHome}>
            ← Back to TRCN dashboard
          </button>

          <div style={{ margin: "17px 0" }}>
            <h2 style={{ margin: "0 0 6px", fontSize: "22px" }}>
              TRCN Study Materials
            </h2>

            <p style={styles.muted}>
              Each category contains five study materials. The first
              two are free; the remaining three are included in Premium.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "16px",
            }}
          >
            {trcnCategories.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMaterialCategory(item.name);
                  setSelectedMaterial(null);
                }}
                style={
                  materialCategory === item.name
                    ? styles.button
                    : styles.secondary
                }
              >
                {item.name}
              </button>
            ))}
          </div>

          {selectedMaterial ? (
            <div style={styles.card}>
              <button
                style={styles.secondary}
                onClick={() => setSelectedMaterial(null)}
              >
                ← Back to materials
              </button>

              <div style={{ marginTop: "17px" }}>
                <span style={styles.badge}>
                  {selectedMaterial.category}
                </span>

                <h2 style={{ fontSize: "21px", margin: "12px 0" }}>
                  {selectedMaterial.title}
                </h2>

                <div
                  style={{
                    whiteSpace: "pre-line",
                    fontSize: "14px",
                    lineHeight: 1.85,
                    color: "#344054",
                  }}
                >
                  {selectedMaterial.content}
                </div>
              </div>
            </div>
          ) : (
            <div style={styles.grid}>
              {categoryMaterials.map((material, index) => {
                const locked = material.isPremium && !isPremium;

                return (
                  <div
                    key={material.id}
                    style={{
                      ...styles.card,
                      display: "flex",
                      flexDirection: "column",
                      gap: "11px",
                    }}
                  >
                    <div
                      style={{
                        ...styles.badge,
                        background: locked ? "#fff0d8" : "#e9f5f1",
                        color: locked ? "#87520a" : "#176b62",
                      }}
                    >
                      {locked ? "PREMIUM MATERIAL" : "AVAILABLE"}
                    </div>

                    <div style={styles.muted}>
                      Material {index + 1} of 5
                    </div>

                    <h3 style={{ margin: 0, fontSize: "16px" }}>
                      {material.title}
                    </h3>

                    <p style={{ ...styles.muted, margin: 0 }}>
                      {locked
                        ? "This study material is included in the MENNOM STUDYHUB Premium subscription."
                        : "Open this study material and revise the important concepts for your TRCN preparation."}
                    </p>

                    {locked ? (
                      <button
                        style={styles.button}
                        onClick={handleSubscribe}
                        disabled={paymentLoading}
                      >
                        {paymentLoading
                          ? "Processing..."
                          : "Unlock with Premium"}
                      </button>
                    ) : (
                      <button
                        style={styles.button}
                        onClick={() => setSelectedMaterial(material)}
                      >
                        Read material
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {!isPremium && !selectedMaterial && (
            <div
              style={{
                ...styles.card,
                marginTop: "18px",
                background: "#fffbf2",
                borderColor: "#e8d5a8",
              }}
            >
              <h3 style={{ margin: "0 0 7px" }}>
                Unlock all 25 study materials
              </h3>

              <p style={styles.muted}>
                Premium gives you access to all five materials in every
                category, plus all 500 TRCN practice questions.
              </p>

              <strong style={{ display: "block", marginBottom: "12px" }}>
                ₦100 · 30 days
              </strong>

              <button
                style={styles.button}
                onClick={handleSubscribe}
                disabled={paymentLoading}
              >
                {paymentLoading
                  ? "Processing..."
                  : "Subscribe to Premium"}
              </button>
            </div>
          )}
        </>
      )}

      {view === "quiz" && currentQuestion && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "15px",
            }}
          >
            <button style={styles.secondary} onClick={goHome}>
              ← Exit practice
            </button>

            {isMock && (
              <div
                style={{
                  ...styles.badge,
                  background: secondsLeft <= 60 ? "#ffe4e4" : "#e9f5f1",
                  color: secondsLeft <= 60 ? "#b42318" : "#176b62",
                  fontSize: "13px",
                }}
              >
                <span aria-label="Time remaining">
                  {formatTime(secondsLeft)}
                </span>
              </div>
            )}
          </div>

          <div style={styles.card}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "12px",
              }}
            >
              <span style={styles.badge}>
                {isMock ? "MOCK EXAMINATION" : selectedCategory.toUpperCase()}
              </span>

              <span style={styles.muted}>
                Question {current + 1} of {quizQuestions.length}
              </span>
            </div>

            <div
              style={{
                height: "7px",
                background: "#edf1f5",
                borderRadius: "10px",
                overflow: "hidden",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${((current + 1) / quizQuestions.length) * 100}%`,
                  background: "#176b62",
                  transition: "width 0.2s",
                }}
              />
            </div>

            <h3
              style={{
                fontSize: "17px",
                lineHeight: 1.6,
                margin: "0 0 18px",
              }}
            >
              {currentQuestion.question}
            </h3>

            <div style={{ display: "grid", gap: "10px" }}>
              {currentQuestion.options.map((option, index) => {
                const selected = answers[current] === index;

                return (
                  <button
                    key={`${currentQuestion.id}-${index}`}
                    onClick={() => selectAnswer(index)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      border: selected
                        ? "2px solid #176b62"
                        : "1px solid #e0e6ed",
                      borderRadius: "11px",
                      padding: "13px",
                      background: selected ? "#edf8f4" : "#fff",
                      color: "#253247",
                      cursor: "pointer",
                      fontSize: "13px",
                      lineHeight: 1.6,
                    }}
                  >
                    <strong style={{ marginRight: "9px" }}>
                      {String.fromCharCode(65 + index)}.
                    </strong>
                    {option}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "22px",
              }}
            >
              <button
                style={styles.secondary}
                disabled={current === 0}
                onClick={() => setCurrent((previous) => previous - 1)}
              >
                Previous
              </button>

              {current < quizQuestions.length - 1 ? (
                <button
                  style={styles.button}
                  onClick={() => setCurrent((previous) => previous + 1)}
                >
                  Next question
                </button>
              ) : (
                <button
                  style={styles.button}
                  onClick={finishQuiz}
                >
                  Submit examination
                </button>
              )}
            </div>

            <p style={{ ...styles.muted, marginTop: "16px" }}>
              {Object.keys(answers).length} of {quizQuestions.length} questions
              answered.
            </p>
          </div>
        </>
      )}

      {view === "result" && lastResult && (
        <>
          <div style={{ ...styles.card, textAlign: "center" }}>
            <span style={styles.badge}>EXAMINATION COMPLETED</span>

            <h2 style={{ fontSize: "23px", margin: "14px 0 5px" }}>
              {lastResult.mock ? "Mock Examination Result" : "Practice Result"}
            </h2>

            <div
              style={{
                fontSize: "42px",
                fontWeight: 900,
                color: "#176b62",
                margin: "12px 0",
              }}
            >
              {lastResult.percentage}%
            </div>

            <p style={styles.muted}>
              You scored {lastResult.score} out of {lastResult.total}.
            </p>

            <p style={{ fontWeight: 750 }}>
              {lastResult.percentage >= 70
                ? "Excellent work! Keep it up."
                : lastResult.percentage >= 50
                ? "Good effort. Keep practising."
                : "Keep studying. You can improve with more practice."}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "9px",
                marginTop: "17px",
              }}
            >
              <button
                style={styles.button}
                onClick={() => startQuiz(lastResult.mock)}
              >
                Try another attempt
              </button>

              <button style={styles.secondary} onClick={goHome}>
                Back to dashboard
              </button>
            </div>
          </div>

          <h3 style={{ margin: "23px 0 12px", fontSize: "18px" }}>
            Review your answers
          </h3>

          <div style={{ display: "grid", gap: "12px" }}>
            {lastResult.questions.map((question, index) => {
              const chosenAnswer = lastResult.answers[index];
              const correct = chosenAnswer === question.answer;

              return (
                <div key={question.id} style={styles.card}>
                  <div
                    style={{
                      ...styles.badge,
                      background: correct ? "#e5f6ec" : "#ffe9e7",
                      color: correct ? "#176b45" : "#b42318",
                    }}
                  >
                    {correct ? "CORRECT" : "INCORRECT"}
                  </div>

                  <h4
                    style={{
                      fontSize: "14px",
                      lineHeight: 1.6,
                      margin: "11px 0",
                    }}
                  >
                    {index + 1}. {question.question}
                  </h4>

                  <p style={{ ...styles.muted, margin: "5px 0" }}>
                    Your answer:{" "}
                    {chosenAnswer === undefined
                      ? "Not answered"
                      : question.options[chosenAnswer]}
                  </p>

                  <p style={{ ...styles.muted, margin: "5px 0" }}>
                    Correct answer: {question.options[question.answer]}
                  </p>

                  {question.explanation && (
                    <div
                      style={{
                        background: "#f7f9fb",
                        padding: "11px",
                        borderRadius: "9px",
                        marginTop: "10px",
                        fontSize: "13px",
                        lineHeight: 1.65,
                      }}
                    >
                      <strong>Explanation:</strong>{" "}
                      {question.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      <div
        style={{
          borderTop: "1px solid #e6ebf0",
          marginTop: "25px",
          paddingTop: "14px",
          color: "#8490a0",
          fontSize: "11px",
          lineHeight: 1.6,
        }}
      >
        MENNOM STUDYHUB · TRCN Preparation. These are original study
        materials and practice questions for preparation. They are not
        presented as official TRCN examination questions.
      </div>
    </div>
  );
}