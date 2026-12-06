import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
import { gradeQuiz } from "./grade";

export default function AttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();

  const requireUser = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser;
  };

  // My attempts for one quiz
  const findMyAttemptsForQuiz = async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    res.json(await dao.findAttemptsForQuiz(req.params.quizId, user._id));
  };

  // My attempts for every quiz in a course (for the score on the Quiz List)
  const findMyAttemptsForCourse = async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    res.json(await dao.findAttemptsForCourse(req.params.courseId, user._id));
  };

  // Submit answers -> server grades, enforces the attempt limit, stores the attempt
  const submitAttempt = async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz || !quiz.published) {
      res.status(404).json({ message: "This quiz is not available." });
      return;
    }
    const previous = await dao.findAttemptsForQuiz(quiz._id, user._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (previous.length >= allowed) {
      res.status(403).json({ message: "You have no attempts left for this quiz." });
      return;
    }
    const answers = req.body.answers ?? {};
    const { score, total } = gradeQuiz(quiz, answers);
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      user: user._id,
      course: quiz.course,
      attemptNumber: previous.length + 1,
      answers,
      score,
      totalPoints: total,
      submittedAt: new Date(),
    });
    res.json(attempt);
  };

  app.get("/api/quizzes/:quizId/attempts", findMyAttemptsForQuiz);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/courses/:courseId/attempts", findMyAttemptsForCourse);
}