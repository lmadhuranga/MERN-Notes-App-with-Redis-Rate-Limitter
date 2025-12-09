import express from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const emailField = body('email').isEmail().withMessage('Valid email is required');
const passwordField = body('password').isString().isLength({ min: 6 }).withMessage('Password must be at least 6 characters');

router.post('/register', [emailField, passwordField], validate, register);
router.post('/login', [emailField, passwordField], validate, login);

export default router;
