import express from 'express';
import { body, param } from 'express-validator';
import { getAllNotes, createNote, deleteNote, updateNote, getNoteById } from '../controllers/notesController.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const idParam = param('id').isMongoId().withMessage('Invalid note id');
const titleField = body('title').isString().trim().notEmpty().withMessage('Title is required');
const contentField = body('content').isString().trim().notEmpty().withMessage('Content is required');

router.get('/', getAllNotes);
router.get('/:id', idParam, validate, getNoteById);
router.post('/', [titleField, contentField], validate, createNote);
router.delete('/:id', idParam, validate, deleteNote);
router.put('/:id', [idParam, titleField, contentField], validate, updateNote);

export default router;
