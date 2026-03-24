import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { progressTable, examScoresTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/progress", async (req, res) => {
  try {
    const { gradeId, subjectId } = req.query as { gradeId?: string; subjectId?: string };
    const sessionKey = req.headers["x-session-key"] as string || "anonymous";

    if (!gradeId || !subjectId) {
      res.status(400).json({ error: "gradeId and subjectId are required" });
      return;
    }

    const progressRows = await db
      .select()
      .from(progressTable)
      .where(
        and(
          eq(progressTable.sessionKey, sessionKey),
          eq(progressTable.gradeId, gradeId),
          eq(progressTable.subjectId, subjectId)
        )
      );

    const completedTopics = progressRows
      .filter((p) => p.completed && p.topicId)
      .map((p) => p.topicId as string);

    const examRows = await db
      .select()
      .from(examScoresTable)
      .where(eq(examScoresTable.sessionKey, sessionKey));

    const examScores = examRows.map((e) => ({
      termId: e.termId,
      score: e.score,
      totalMarks: e.totalMarks,
      percentage: e.percentage,
      date: e.createdAt.toISOString(),
    }));

    res.json({ gradeId, subjectId, completedTopics, examScores });
  } catch (err) {
    req.log.error({ err }, "Failed to get progress");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/progress", async (req, res) => {
  try {
    const { gradeId, subjectId, topicId, completed } = req.body as {
      gradeId: string;
      subjectId: string;
      topicId: string;
      completed: boolean;
    };
    const sessionKey = req.headers["x-session-key"] as string || "anonymous";

    if (!gradeId || !subjectId || !topicId) {
      res.status(400).json({ error: "gradeId, subjectId, and topicId are required" });
      return;
    }

    const existing = await db
      .select()
      .from(progressTable)
      .where(
        and(
          eq(progressTable.sessionKey, sessionKey),
          eq(progressTable.gradeId, gradeId),
          eq(progressTable.subjectId, subjectId),
          eq(progressTable.topicId, topicId)
        )
      );

    if (existing.length > 0) {
      await db
        .update(progressTable)
        .set({ completed, updatedAt: new Date() })
        .where(eq(progressTable.id, existing[0].id));
    } else {
      await db.insert(progressTable).values({
        sessionKey,
        gradeId,
        subjectId,
        topicId,
        completed,
      });
    }

    const allProgress = await db
      .select()
      .from(progressTable)
      .where(
        and(
          eq(progressTable.sessionKey, sessionKey),
          eq(progressTable.gradeId, gradeId),
          eq(progressTable.subjectId, subjectId)
        )
      );

    const completedTopics = allProgress
      .filter((p) => p.completed && p.topicId)
      .map((p) => p.topicId as string);

    const examRows = await db
      .select()
      .from(examScoresTable)
      .where(eq(examScoresTable.sessionKey, sessionKey));

    const examScores = examRows.map((e) => ({
      termId: e.termId,
      score: e.score,
      totalMarks: e.totalMarks,
      percentage: e.percentage,
      date: e.createdAt.toISOString(),
    }));

    res.json({ gradeId, subjectId, completedTopics, examScores });
  } catch (err) {
    req.log.error({ err }, "Failed to save progress");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
