import { body } from 'express-validator';

export const createEnquiryValidator = [
  body('patientName').trim().notEmpty().withMessage('Patient name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone / WhatsApp number is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('department').trim().notEmpty().withMessage('Medical department is required'),
  body('consentGiven')
    .isBoolean()
    .custom((val) => val === true)
    .withMessage('Informed consent is required before submitting an enquiry'),
];

export const updateEnquiryStatusValidator = [
  body('status')
    .isIn(['new', 'consent_verified', 'hospital_review', 'estimate_shared', 'visa_in_progress', 'scheduled', 'completed', 'closed'])
    .withMessage('Invalid enquiry status'),
];
