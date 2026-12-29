import Enquiry from '../models/Enquiry.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { sendEnquiryConfirmationEmail } from '../services/emailService.js';
import { createNotification } from '../services/notificationService.js';
import { isLocalStore, makeId, readStore, writeStore } from '../utils/localStore.js';

export async function createEnquiry(req, res, next) {
  try {
    const payload = { ...req.body };
    if (req.user) payload.patient = req.user._id;

    let enquiry;
    if (isLocalStore()) {
      const store = readStore();
      enquiry = {
        _id: makeId(),
        refCode: `KC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        ...payload,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      store.enquiries.unshift(enquiry);
      if (req.user) {
        store.notifications.unshift({
          _id: makeId(),
          user: req.user._id,
          title: 'Enquiry Submitted',
          message: `Your enquiry (${enquiry.refCode}) for ${enquiry.department} has been received.`,
          type: 'enquiry',
          isRead: false,
          actionUrl: `/patient/enquiries/${enquiry._id}`,
          createdAt: new Date().toISOString(),
        });
      }
      writeStore(store);
    } else {
      enquiry = await Enquiry.create(payload);
      if (req.user) {
        await createNotification({
          userId: req.user._id,
          title: 'Enquiry Submitted',
          message: `Your enquiry for ${enquiry.department} has been received.`,
          type: 'enquiry',
          actionUrl: `/patient/enquiries/${enquiry._id}`,
        });
      }
    }

    await sendEnquiryConfirmationEmail({
      to: enquiry.email,
      patientName: enquiry.patientName,
      department: enquiry.department,
    });

    return successResponse(res, {
      statusCode: 201,
      message: 'Enquiry submitted with informed consent',
      data: enquiry,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getEnquiries(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const list =
        req.user.role === 'patient'
          ? store.enquiries.filter((e) => e.patient === req.user._id || e.email === req.user.email)
          : store.enquiries;
      return successResponse(res, { data: list });
    }

    const filter = req.user.role === 'patient' ? { patient: req.user._id } : {};
    const enquiries = await Enquiry.find(filter)
      .populate('hospitalPreference', 'name city')
      .populate('assignedCoordinator', 'name email')
      .sort({ createdAt: -1 });
    return successResponse(res, { data: enquiries });
  } catch (err) {
    return next(err);
  }
}

export async function getEnquiryById(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const enquiry = store.enquiries.find((e) => e._id === req.params.id || e.refCode === req.params.id);
      if (!enquiry) return errorResponse(res, { statusCode: 404, message: 'Enquiry not found' });
      return successResponse(res, { data: enquiry });
    }

    const enquiry = await Enquiry.findById(req.params.id)
      .populate('hospitalPreference', 'name city')
      .populate('assignedCoordinator', 'name email');
    if (!enquiry) {
      return errorResponse(res, { statusCode: 404, message: 'Enquiry not found' });
    }
    if (req.user.role === 'patient' && String(enquiry.patient) !== String(req.user._id)) {
      return errorResponse(res, { statusCode: 403, message: 'Access denied' });
    }
    return successResponse(res, { data: enquiry });
  } catch (err) {
    return next(err);
  }
}

export async function updateEnquiryStatus(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const idx = store.enquiries.findIndex((e) => e._id === req.params.id);
      if (idx === -1) return errorResponse(res, { statusCode: 404, message: 'Enquiry not found' });
      store.enquiries[idx].status = req.body.status;
      writeStore(store);
      return successResponse(res, { message: 'Enquiry status updated', data: store.enquiries[idx] });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, assignedCoordinator: req.body.assignedCoordinator || req.user._id },
      { new: true, runValidators: true }
    );
    if (!enquiry) {
      return errorResponse(res, { statusCode: 404, message: 'Enquiry not found' });
    }
    return successResponse(res, { message: 'Enquiry status updated', data: enquiry });
  } catch (err) {
    return next(err);
  }
}
