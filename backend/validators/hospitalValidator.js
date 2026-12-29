import { body } from 'express-validator';

export const createHospitalValidator = [
  body('name').trim().notEmpty().withMessage('Hospital name is required'),
  body('slug').trim().notEmpty().withMessage('Hospital slug is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('partnerStatus')
    .optional()
    .isIn(['prospective', 'mou_signed', 'active'])
    .withMessage('Invalid partner status'),
];
