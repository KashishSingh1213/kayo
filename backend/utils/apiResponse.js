export function successResponse(res, { statusCode = 200, message = 'Success', data = null, meta = null } = {}) {
  const body = { success: true, message };
  if (data !== null) body.data = data;
  if (meta !== null) body.meta = meta;
  return res.status(statusCode).json(body);
}

export function errorResponse(res, { statusCode = 500, message = 'Internal server error', errors = null } = {}) {
  const body = { success: false, message };
  if (errors !== null) body.errors = errors;
  return res.status(statusCode).json(body);
}
