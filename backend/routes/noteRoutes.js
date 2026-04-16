import express from "express";
import {
  createNote,
  getMyNotes,
  getAllNotes,
  getSingleNote,
  updateNote,
  deleteNote
} from "../controllers/noteController.js";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import validate from "../middleware/validateMiddleware.js";
import {
  createNoteValidation,
  updateNoteValidation
} from "../validations/noteValidation.js";

const router = express.Router();

router.get("/all", protect, authorizeRoles("admin"), getAllNotes);
router.post("/", protect, createNoteValidation, validate, createNote);
router.get("/", protect, getMyNotes);
router.get("/:id", protect, getSingleNote);
router.put("/:id", protect, updateNoteValidation, validate, updateNote);
router.delete("/:id", protect, deleteNote);

export default router;