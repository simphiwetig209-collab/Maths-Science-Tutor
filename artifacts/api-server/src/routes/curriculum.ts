import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import {
  gradesTable,
  subjectsTable,
  termsTable,
  topicsTable,
  questionsTable,
} from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/grades", async (req, res) => {
  try {
    const grades = await db.select().from(gradesTable).orderBy(gradesTable.number);
    res.json({ grades });
  } catch (err) {
    req.log.error({ err }, "Failed to list grades");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/subjects", async (req, res) => {
  try {
    const { gradeId } = req.query as { gradeId?: string };
    const query = gradeId
      ? db.select().from(subjectsTable).where(eq(subjectsTable.gradeId, gradeId))
      : db.select().from(subjectsTable);
    const subjects = await query;
    res.json({ subjects });
  } catch (err) {
    req.log.error({ err }, "Failed to list subjects");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/terms", async (req, res) => {
  try {
    const { gradeId, subjectId } = req.query as { gradeId?: string; subjectId?: string };
    if (!gradeId || !subjectId) {
      res.status(400).json({ error: "gradeId and subjectId are required" });
      return;
    }
    const terms = await db
      .select()
      .from(termsTable)
      .where(and(eq(termsTable.gradeId, gradeId), eq(termsTable.subjectId, subjectId)))
      .orderBy(termsTable.number);
    res.json({ terms });
  } catch (err) {
    req.log.error({ err }, "Failed to list terms");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/topics", async (req, res) => {
  try {
    const { termId } = req.query as { termId?: string };
    if (!termId) {
      res.status(400).json({ error: "termId is required" });
      return;
    }
    const topics = await db
      .select({
        id: topicsTable.id,
        termId: topicsTable.termId,
        name: topicsTable.name,
        order: topicsTable.order,
        questionCount: questionsTable.id,
      })
      .from(topicsTable)
      .where(eq(topicsTable.termId, termId))
      .orderBy(topicsTable.order);

    const fullTopics = await db
      .select()
      .from(topicsTable)
      .where(eq(topicsTable.termId, termId))
      .orderBy(topicsTable.order);

    const topicsWithCount = await Promise.all(
      fullTopics.map(async (t) => {
        const qs = await db
          .select({ id: questionsTable.id })
          .from(questionsTable)
          .where(eq(questionsTable.topicId, t.id));
        return {
          id: t.id,
          termId: t.termId,
          name: t.name,
          order: t.order,
          questionCount: qs.length,
          completed: false,
        };
      })
    );

    res.json({ topics: topicsWithCount });
  } catch (err) {
    req.log.error({ err }, "Failed to list topics");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/topics/:topicId", async (req, res) => {
  try {
    const { topicId } = req.params;
    const topicRows = await db
      .select()
      .from(topicsTable)
      .where(eq(topicsTable.id, topicId));

    if (!topicRows.length) {
      res.status(404).json({ error: "Topic not found" });
      return;
    }
    const topic = topicRows[0];

    const questions = await db
      .select()
      .from(questionsTable)
      .where(eq(questionsTable.topicId, topicId));

    res.json({
      id: topic.id,
      termId: topic.termId,
      name: topic.name,
      order: topic.order,
      summary: topic.summary,
      keyFormulas: topic.keyFormulas,
      tips: topic.tips,
      workedExamples: topic.workedExamples,
      questions: questions.map((q) => ({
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
    req.log.error({ err }, "Failed to get topic");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/questions", async (req, res) => {
  try {
    const { topicId, type } = req.query as { topicId?: string; type?: string };
    if (!topicId) {
      res.status(400).json({ error: "topicId is required" });
      return;
    }
    let query = db.select().from(questionsTable).where(eq(questionsTable.topicId, topicId));
    const questions = await query;
    const filtered = type === "exam"
      ? questions.filter((q) => q.isExamQuestion)
      : questions.filter((q) => !q.isExamQuestion);
    res.json({
      questions: filtered.map((q) => ({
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
    req.log.error({ err }, "Failed to list questions");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
