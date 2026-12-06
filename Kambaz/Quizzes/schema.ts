import mongoose from "mongoose";

// One choice of a multiple-choice question. _id: false keeps choices simple (we key them by index).
const choiceSchema = new mongoose.Schema(
  {
    text: { type: String, default: "" },
    correct: { type: Boolean, default: false },
  },
  { _id: false },
);

// Questions are embedded in the quiz document (not a separate collection).
const questionSchema = new mongoose.Schema({
  _id: String, // uuid generated on the client when "New Question" is clicked
  type: {
    type: String,
    enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_IN_BLANK"],
    default: "MULTIPLE_CHOICE",
  },
  title: { type: String, default: "New Question" },
  points: { type: Number, default: 1 },
  question: { type: String, default: "" }, // the question text (HTML from the WYSIWYG editor)
  choices: { type: [choiceSchema], default: [] }, // MULTIPLE_CHOICE
  trueFalseAnswer: { type: Boolean, default: true }, // TRUE_FALSE
  possibleAnswers: { type: [String], default: [] }, // FILL_IN_BLANK (compared case-insensitively)
});

const quizSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, default: "Unnamed Quiz" },
    course: { type: String, ref: "CourseModel" },
    description: { type: String, default: "" },
    quizType: {
      type: String,
      enum: [
        "GRADED_QUIZ",
        "PRACTICE_QUIZ",
        "GRADED_SURVEY",
        "UNGRADED_SURVEY",
      ],
      default: "GRADED_QUIZ",
    },
    assignmentGroup: {
      type: String,
      enum: ["QUIZZES", "EXAMS", "ASSIGNMENTS", "PROJECT"],
      default: "QUIZZES",
    },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 }, // minutes
    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: {
      type: String,
      enum: ["IMMEDIATELY", "AFTER_DUE_DATE", "NEVER"],
      default: "IMMEDIATELY",
    },
    accessCode: { type: String, default: "" },
    oneQuestionAtATime: { type: Boolean, default: true },
    webcamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },
    due: { type: String, default: "" }, // "YYYY-MM-DDTHH:mm" from <input type="datetime-local">
    available: { type: String, default: "" },
    until: { type: String, default: "" },
    published: { type: Boolean, default: false },
    questions: { type: [questionSchema], default: [] },
  },
  { collection: "quizzes" },
);

export default quizSchema;
