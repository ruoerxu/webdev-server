import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function QuizzesDao() {
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId) {
    return model.findById(quizId);
  }
  function createQuiz(quiz) {
    const { _id, ...rest } = quiz; // never trust a client-sent _id on create
    return model.create({ ...rest, _id: uuidv4() });
  }
  function updateQuiz(quizId, updates) {
    const { _id, ...rest } = updates; // _id is immutable; don't $set it
    return model.updateOne({ _id: quizId }, { $set: rest });
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  function deleteQuizzesForCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  return {
    findQuizzesForCourse,
    findQuizById,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    deleteQuizzesForCourse,
  };
}
