import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    course: { type: String, ref: "CourseModel" },
    attemptNumber: Number,
    // { [questionId]: answer }  (MC = choice index, TF = "true"/"false", FIB = text)
    answers: { type: mongoose.Schema.Types.Mixed, default: {} },
    score: Number,
    totalPoints: Number,
    submittedAt: { type: Date, default: Date.now },
  },
  // minimize: false keeps an empty answers {} instead of dropping the field
  { collection: "attempts", minimize: false },
);

export default attemptSchema;