import { Router, type IRouter } from "express";
import healthRouter from "./health";
import curriculumRouter from "./curriculum";
import examRouter from "./exam";
import progressRouter from "./progress";

const router: IRouter = Router();

router.use(healthRouter);
router.use(curriculumRouter);
router.use(examRouter);
router.use(progressRouter);

export default router;
