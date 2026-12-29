import { body } from 'express-validator';

export const registerValidator = [
  body('name').trim().notEmpty().withMessage('Full name is required'),
  body('email').trim().isEmail().withMessage('Valid email address is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional().trim().isString(),
  body('country').optional().trim().isString(),
];

export const loginValidator = [
  body('email').trim().isEmail().withMessage('Valid email address is required'),
  body('password').notEmpty().withMessage('Password is required'),
];
