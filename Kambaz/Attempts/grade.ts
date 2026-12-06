// Same rules as the client's utils.ts, but this is the one that counts.
export function isCorrect(question, answer) {
  if (answer === undefined || answer === null || answer === "") return false;
  if (question.type === "MULTIPLE_CHOICE") {
    return question.choices[Number(answer)]?.correct === true;
  }
  if (question.type === "TRUE_FALSE") {
    return answer === String(question.trueFalseAnswer);
  }
  const typed = String(answer).trim().toLowerCase();
  return (question.possibleAnswers || []).some(
    (p) => p.trim().toLowerCase() === typed,
  );
}

export function gradeQuiz(quiz, answers) {
  let score = 0;
  let total = 0;
  for (const q of quiz.questions) {
    const points = Number(q.points) || 0;
    total += points;
    if (isCorrect(q, answers[q._id])) score += points;
  }
  return { score, total };
}