import { Router } from "express";
import { getNotes, createNote, updatenotes, deletenotes } from "../controllers/noteController.js";

const router=Router();

router.get("/",getNotes);
router.post("/",createNote);
router.put("/:id",updatenotes);
router.delete("/:id",deletenotes);

export default router;
