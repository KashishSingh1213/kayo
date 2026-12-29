import { validationResult } from 'express-validator';
import { errorResponse } from '../utils/apiResponse.js';

export function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }
  return errorResponse(res, {
    statusCode: 422,
    message: 'Validation failed',
    errors: result.array().map((e) => ({ field: e.path, message: e.msg })),
  });
}
