import express from 'express';
import {
  getGroups,
  createGroup,
  getRandomWord,
  getGroupsWithCount
} from "../controllers/groupsController.js";
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.get("/", requireAuth, getGroups);
router.post("/", requireAuth, createGroup);
router.get("/:groupId/random-word", requireAuth, getRandomWord);
router.get("/with-count", getGroupsWithCount);

export default router;