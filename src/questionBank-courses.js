
import {
  courses as existingCourses,
  questionBank as existingQuestionBank
} from "./questionBank-old";

// Additional named exports
import {
  csc102Questions
} from "./additionalQuestions";

// 200 LEVEL COURSES
import chm263Questions from "./chm263Questions.js";
import chm271Questions from "./chm271Questions.js";
import ent211Questions from "./ent211Questions.js";
import chm284Questions from "./chm284Questions.js";
import chm252Questions from "./chm252Questions.js";
import chm282Questions from "./chm282Questions.js";
import sta202Questions from "./sta202Questions.js";
import gst212Questions from "./gst212Questions.js";

// 100 LEVEL COURSES
import cos102Questions from "./cos102Questions.js";
import fulokcsc104Questions from "./fulokcsc104Questions.js";
import fulokcsc106Questions from "./fulokcsc106Questions.js";
import fulokent102Questions from "./fulokent102Questions.js";
import gst112Questions from "./gst112Questions.js";
import mth102Questions from "./mth102Questions.js";
import phy102Questions from "./phy102Questions.js";
import phy104Questions from "./phy104Questions.js";
import chm141Questions from "./chm141Questions.js";
import cos101Questions from "./cos101Questions.js";
import gst111Questions from "./gst111Questions.js";
import mth101Questions from "./mth101Questions.js";
import mth103Questions from "./mth103Questions.js";
import phy101Questions from "./phy101Questions.js";
import sta111Questions from "./sta111Questions.js";
import agg102Questions from "./agg102Questions.js";
import chm142Questions from "./chm142Questions.js";
import agg112Questions from "./agg112Questions.js";
import bio102Questions from "./bio102Questions.js";

// NEW COURSE QUESTION BANKS
import eco101Questions from "./eco101Questions.js";
import fulokess115Questions from "./fulokess115Questions.js";
import eco102Questions from "./eco102Questions.js";
import fulokeco110Questions from "./fulokeco110Questions.js";
import fulokeco112Questions from "./fulokeco112Questions.js";
import eco201Questions from "./eco201Questions.js";
import eco205Questions from "./eco205Questions.js";
import eds303Questions from "./eds303Questions.js";

// COURSE CATALOGUE
// Original 29 courses + CSC 102 + 8 new courses = 38 courses.
export const courses = [
  ...existingCourses,

  {
    name: "CSC 102",
    title: "Programming and Problem Solving",
    level: "100 Level"
  },

  // NEW COURSES
  {
    name: "ECO 101",
    title: "Principles of Economics I",
    level: "100 Level"
  },
  {
    name: "FULOKESS 115",
    title: "Socio-economic Environment in Nigeria",
    level: "100 Level"
  },
  {
    name: "ECO 102",
    title: "Principles of Economics II",
    level: "100 Level"
  },
  {
    name: "FULOKECO 110",
    title: "Economic History of West Africa",
    level: "100 Level"
  },
  {
    name: "FULOKECO 112",
    title: "Economics of Deforestation",
    level: "100 Level"
  },
  {
    name: "ECO 201",
    title: "Introduction to Microeconomics I",
    level: "200 Level"
  },
  {
    name: "ECO 205",
    title: "Structure of Nigerian Economy",
    level: "200 Level"
  },
  {
    name: "EDS 303",
    title: "Entrepreneurship Mentorship",
    level: "300 Level"
  }
];

// QUESTION BANK
export const questionBank = {
  // Preserve original GST 211 and BIO 101 banks
  ...existingQuestionBank,

  // 200 LEVEL
  "CHM 263": chm263Questions,
  "CHM 271": chm271Questions,
  "ENT 211": ent211Questions,
  "CHM 284": chm284Questions,
  "CHM 252": chm252Questions,
  "CHM 282": chm282Questions,
  "STA 202": sta202Questions,
  "GST 212": gst212Questions,

  // 100 LEVEL
  "COS 102": cos102Questions,
  "CSC 102": csc102Questions,
  "FULOKCSC 104": fulokcsc104Questions,
  "FULOKCSC 106": fulokcsc106Questions,
  "FULOKENT 102": fulokent102Questions,
  "GST 112": gst112Questions,
  "MTH 102": mth102Questions,
  "PHY 102": phy102Questions,
  "PHY 104": phy104Questions,
  "CHM 141": chm141Questions,
  "COS 101": cos101Questions,
  "GST 111": gst111Questions,
  "MTH 101": mth101Questions,
  "MTH 103": mth103Questions,
  "PHY 101": phy101Questions,
  "STA 111": sta111Questions,
  "AGG 102": agg102Questions,
  "CHM 142": chm142Questions,
  "AGG 112": agg112Questions,
  "BIO 102": bio102Questions,

  // NEW COURSES
  "ECO 101": eco101Questions,
  "FULOKESS 115": fulokess115Questions,
  "ECO 102": eco102Questions,
  "FULOKECO 110": fulokeco110Questions,
  "FULOKECO 112": fulokeco112Questions,
  "ECO 201": eco201Questions,
  "ECO 205": eco205Questions,
  "EDS 303": eds303Questions
};

export default questionBank;
