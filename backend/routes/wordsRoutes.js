import express from 'express';
import upload from '../middlewares/upload.js';
import {
  createWord,
  getWordsByGroup,
  uploadWordsFromExcel
} from "../controllers/wordsController.js";
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.post("/", createWord);
router.get("/group/:group_id", getWordsByGroup);
router.post("/upload", requireAuth, upload.single("file"), uploadWordsFromExcel);

export default router;