import QuizzesDao from "./dao";
import AttemptsDao from "../Attempts/dao";
import { isFaculty, requireFaculty } from "../auth";

export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = AttemptsDao();

  const findQuizzesForCourse = async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    const user = req.session["currentUser"];
    res.json(isFaculty(user) ? quizzes : quizzes.filter((q) => q.published));
  };

  const createQuizForCourse = async (req, res) => {
    const created = await dao.createQuiz({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    const user = req.session["currentUser"];
    if (!quiz || (!quiz.published && !isFaculty(user))) {
      res.sendStatus(404);
      return;
    }
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.updateQuiz(quizId, req.body);
    res.json(await dao.findQuizById(quizId)); // return the updated doc, like Assignments
  };
  const deleteQuiz = async (req, res) => {
    await attemptsDao.deleteAttemptsForQuiz(req.params.quizId);
    res.send(await dao.deleteQuiz(req.params.quizId));
  };

  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", requireFaculty, createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", requireFaculty, updateQuiz);
  app.delete("/api/quizzes/:quizId", requireFaculty, deleteQuiz);
}
