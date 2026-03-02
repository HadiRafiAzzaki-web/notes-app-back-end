import express from 'express';
import { createNote } from './controller.js';
import { getNotes } from './controller.js';
import { getNoteById } from './controller.js';
import { editNoteById } from './controller.js';
import { deleteNoteById } from './controller.js';

const router = express.Router();
router.post('/notes', createNote);
router.get('/notes', getNotes);
router.get('/notes/:id', getNoteById);
router.put('/notes/:id', editNoteById);
router.delete('/notes/:id', deleteNoteById);

export default router;