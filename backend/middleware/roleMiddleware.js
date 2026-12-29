import { errorResponse } from '../utils/apiResponse.js';

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, { statusCode: 401, message: 'Authentication required' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return errorResponse(res, {
        statusCode: 403,
        message: 'You do not have permission to perform this action',
      });
    }
    return next();
  };
}
