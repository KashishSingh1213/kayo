import Travel from '../models/Travel.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { isLocalStore, makeId, readStore, writeStore } from '../utils/localStore.js';

export async function getTravelPlans(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const plans =
        req.user.role === 'patient'
          ? store.travel.filter((t) => t.patient === req.user._id)
          : store.travel;
      return successResponse(res, { data: plans });
    }

    const filter = req.user.role === 'patient' ? { patient: req.user._id } : {};
    const plans = await Travel.find(filter)
      .populate('enquiry', 'patientName department')
      .sort({ createdAt: -1 });
    return successResponse(res, { data: plans });
  } catch (err) {
    return next(err);
  }
}

export async function upsertTravelPlan(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const patientId = req.body.patient || req.user._id;
      const idx = store.travel.findIndex((t) => t.patient === patientId);
      const plan = {
        ...(idx >= 0 ? store.travel[idx] : { _id: makeId(), createdAt: new Date().toISOString() }),
        ...req.body,
        patient: patientId,
        updatedAt: new Date().toISOString(),
      };
      if (idx >= 0) store.travel[idx] = plan;
      else store.travel.unshift(plan);
      writeStore(store);
      return successResponse(res, { message: 'Travel coordination plan saved', data: plan });
    }

    const { enquiry } = req.body;
    const plan = await Travel.findOneAndUpdate(
      { enquiry },
      { ...req.body, patient: req.body.patient || req.user._id },
      { new: true, upsert: true, runValidators: true }
    );
    return successResponse(res, { message: 'Travel coordination plan saved', data: plan });
  } catch (err) {
    return next(err);
  }
}

export async function updateVisaStatus(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const idx = store.travel.findIndex((t) => t._id === req.params.id);
      if (idx === -1) return errorResponse(res, { statusCode: 404, message: 'Travel plan not found' });
      store.travel[idx].visaStatus = req.body.visaStatus;
      writeStore(store);
      return successResponse(res, { message: 'Visa status updated', data: store.travel[idx] });
    }

    const plan = await Travel.findByIdAndUpdate(
      req.params.id,
      { visaStatus: req.body.visaStatus },
      { new: true, runValidators: true }
    );
    if (!plan) {
      return errorResponse(res, { statusCode: 404, message: 'Travel plan not found' });
    }
    return successResponse(res, { message: 'Visa status updated', data: plan });
  } catch (err) {
    return next(err);
  }
}
