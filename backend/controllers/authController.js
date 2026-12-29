import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { isLocalStore, makeId, readStore, writeStore } from '../utils/localStore.js';

function formatUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role || 'patient',
    phone: user.phone || '',
    country: user.country || '',
    preferredLanguage: user.preferredLanguage || 'English',
    consentAccepted: Boolean(user.consentAccepted),
  };
}

export async function register(req, res, next) {
  try {
    const { name, email, password, phone, country, preferredLanguage, consentAccepted } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();

    if (isLocalStore()) {
      const store = readStore();
      if (store.users.some((u) => u.email === normalizedEmail)) {
        return errorResponse(res, { statusCode: 409, message: 'An account with this email already exists' });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        _id: makeId(),
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role: 'patient',
        phone: phone || '',
        country: country || 'Bangladesh',
        preferredLanguage: preferredLanguage || 'English',
        consentAccepted: Boolean(consentAccepted),
        createdAt: new Date().toISOString(),
      };
      store.users.push(newUser);
      store.notifications.unshift({
        _id: makeId(),
        user: newUser._id,
        title: 'Welcome to Kayo Care',
        message: `Hi ${newUser.name}, your patient portal is ready. Submit a consultation or upload medical reports anytime.`,
        type: 'system',
        isRead: false,
        actionUrl: '/patient/dashboard',
        createdAt: new Date().toISOString(),
      });
      writeStore(store);

      const token = generateToken({ id: newUser._id, role: newUser.role });
      return successResponse(res, {
        statusCode: 201,
        message: 'Account registered successfully',
        data: { token, user: formatUser(newUser) },
      });
    }

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return errorResponse(res, { statusCode: 409, message: 'An account with this email already exists' });
    }
    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      phone,
      country,
      preferredLanguage,
      consentAccepted: Boolean(consentAccepted),
    });
    const token = generateToken({ id: user._id, role: user.role });
    return successResponse(res, {
      statusCode: 201,
      message: 'Account registered successfully',
      data: { token, user: formatUser(user) },
    });
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();

    if (isLocalStore()) {
      const store = readStore();
      const user = store.users.find((u) => u.email === normalizedEmail);
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return errorResponse(res, { statusCode: 401, message: 'Invalid email or password' });
      }
      const token = generateToken({ id: user._id, role: user.role });
      return successResponse(res, {
        message: 'Signed in successfully',
        data: { token, user: formatUser(user) },
      });
    }

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return errorResponse(res, { statusCode: 401, message: 'Invalid email or password' });
    }
    const token = generateToken({ id: user._id, role: user.role });
    return successResponse(res, {
      message: 'Signed in successfully',
      data: { token, user: formatUser(user) },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getMe(req, res) {
  return successResponse(res, { data: formatUser(req.user) });
}

export async function updateMe(req, res, next) {
  try {
    const allowed = ['name', 'phone', 'country', 'preferredLanguage'];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    if (isLocalStore()) {
      const store = readStore();
      const idx = store.users.findIndex((u) => u._id === req.user._id);
      if (idx === -1) {
        return errorResponse(res, { statusCode: 404, message: 'User not found' });
      }
      store.users[idx] = { ...store.users[idx], ...updates, updatedAt: new Date().toISOString() };
      writeStore(store);
      return successResponse(res, { message: 'Profile updated', data: formatUser(store.users[idx]) });
    }

    const updated = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    return successResponse(res, { message: 'Profile updated', data: formatUser(updated) });
  } catch (err) {
    return next(err);
  }
}
