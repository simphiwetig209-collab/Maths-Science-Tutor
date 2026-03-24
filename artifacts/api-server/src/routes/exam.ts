import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import {
  termsTable,
  topicsTable,
  questionsTable,
  examScoresTable,
} from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/exam/start", async (req, res) => {
  try {
    const { termId, sessionId } = req.body as { termId: string; sessionId: string };
    if (!termId || !sessionId) {
      res.status(400).json({ error: "termId and sessionId are required" });
      return;
    }

    const termRows = await db.select().from(termsTable).where(eq(termsTable.id, termId));
    if (!termRows.length) {
      res.status(404).json({ error: "Term not found" });
      return;
    }
    const term = termRows[0];

    const topics = await db.select().from(topicsTable).where(eq(topicsTable.termId, termId));
    const topicIds = topics.map((t) => t.id);

    let allQuestions: any[] = [];
    for (const tid of topicIds) {
      const qs = await db
        .select()
        .from(questionsTable)
        .where(eq(questionsTable.topicId, tid));
      allQuestions.push(...qs.filter((q) => q.isExamQuestion));
    }

    if (allQuestions.length === 0) {
      for (const tid of topicIds) {
        const qs = await db
          .select()
          .from(questionsTable)
          .where(eq(questionsTable.topicId, tid));
        allQuestions.push(...qs);
      }
    }

    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(20, shuffled.length));
    const totalMarks = selected.reduce((acc, q) => acc + q.marks, 0);

    res.json({
      sessionId,
      termId,
      termName: term.name,
      durationMinutes: 60,
      totalMarks,
      questions: selected.map((q) => ({
        id: q.id,
        topicId: q.topicId,
        type: q.type,
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        marks: q.marks,
        difficulty: q.difficulty,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to start exam");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/exam/submit", async (req, res) => {
  try {
    const { sessionId, termId, answers, timeTakenSeconds } = req.body as {
      sessionId: string;
      termId: string;
      answers: { questionId: string; answer: string }[];
      timeTakenSeconds: number;
    };

    if (!sessionId || !termId || !answers) {
      res.status(400).json({ error: "sessionId, termId, and answers are required" });
      return;
    }

    const questionIds = answers.map((a) => a.questionId);
    let allQuestions: any[] = [];
    for (const qId of questionIds) {
      const rows = await db
        .select()
        .from(questionsTable)
        .where(eq(questionsTable.id, qId));
      allQuestions.push(...rows);
    }

    const questionMap = new Map(allQuestions.map((q) => [q.id, q]));

    const questionResults = answers.map((answer) => {
      const question = questionMap.get(answer.questionId);
      if (!question) {
        return {
          questionId: answer.questionId,
          correct: false,
          studentAnswer: answer.answer,
          correctAnswer: "Unknown",
          marks: 0,
          marksAwarded: 0,
          explanation: "Question not found",
        };
      }
      const isCorrect =
        answer.answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
      return {
        questionId: answer.questionId,
        correct: isCorrect,
        studentAnswer: answer.answer,
        correctAnswer: question.correctAnswer,
        marks: question.marks,
        marksAwarded: isCorrect ? question.marks : 0,
        explanation: question.explanation,
      };
    });

    const score = questionResults.reduce((acc, r) => acc + r.marksAwarded, 0);
    const totalMarks = questionResults.reduce((acc, r) => acc + r.marks, 0);
    const percentage = totalMarks > 0 ? Math.round((score / totalMarks) * 100) : 0;
    const passed = percentage >= 50;

    await db.insert(examScoresTable).values({
      sessionKey: sessionId,
      termId,
      score,
      totalMarks,
      percentage,
      timeTakenSeconds: timeTakenSeconds || 0,
    });

    res.json({
      sessionId,
      termId,
      score,
      totalMarks,
      percentage,
      timeTakenSeconds: timeTakenSeconds || 0,
      passed,
      questionResults,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to submit exam");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
