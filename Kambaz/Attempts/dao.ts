import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function AttemptsDao() {
  // oldest first, so the LAST element is the latest attempt
  function findAttemptsForQuiz(quizId, userId) {
    return model.find({ quiz: quizId, user: userId }).sort({ attemptNumber: 1 });
  }
  function findAttemptsForCourse(courseId, userId) {
    return model.find({ course: courseId, user: userId }).sort({ attemptNumber: 1 });
  }
  function createAttempt(attempt) {
    return model.create({ ...attempt, _id: uuidv4() });
  }
  function deleteAttemptsForQuiz(quizId) {
    return model.deleteMany({ quiz: quizId });
  }
  return { findAttemptsForQuiz, findAttemptsForCourse, createAttempt, deleteAttemptsForQuiz };
}