import express from 'express';
import {
  getGroups,
  createGroup,
  getRandomWord,
  getGroupsWithCount
} from "../controllers/groupsController.js";
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.get("/", getGroups);
router.post("/", requireAuth, createGroup);
router.get("/:id/random-word", getRandomWord);
router.get("/with-count", getGroupsWithCount);

export default router;