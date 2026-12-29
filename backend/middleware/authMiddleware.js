import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { errorResponse } from '../utils/apiResponse.js';
import { isLocalStore, readStore } from '../utils/localStore.js';

async function resolveUser(id) {
  if (isLocalStore()) {
    const store = readStore();
    const found = store.users.find((u) => u._id === id);
    if (!found) return null;
    const { password: _pwd, ...safeUser } = found;
    return safeUser;
  }
  return User.findById(id).select('-password');
}

export async function protect(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return errorResponse(res, { statusCode: 401, message: 'Authentication token required' });
  }

  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret-change-in-production');
    const user = await resolveUser(decoded.id);
    if (!user) {
      return errorResponse(res, { statusCode: 401, message: 'User account not found' });
    }
    req.user = user;
    return next();
  } catch {
    return errorResponse(res, { statusCode: 401, message: 'Invalid or expired authentication token' });
  }
}

export async function optionalProtect(req, _res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return next();
  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret-change-in-production');
    const user = await resolveUser(decoded.id);
    if (user) req.user = user;
  } catch {
    // Ignore invalid optional token
  }
  return next();
}
