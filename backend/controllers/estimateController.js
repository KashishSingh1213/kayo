import Estimate from '../models/Estimate.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function getEstimates(req, res, next) {
  try {
    const estimates = await Estimate.find()
      .populate('hospital', 'name city')
      .populate('enquiry', 'patientName department status')
      .sort({ createdAt: -1 });
    return successResponse(res, { data: estimates });
  } catch (err) {
    return next(err);
  }
}

export async function createEstimate(req, res, next) {
  try {
    const estimate = await Estimate.create(req.body);
    return successResponse(res, { statusCode: 201, message: 'Estimate created', data: estimate });
  } catch (err) {
    return next(err);
  }
}

export async function updateEstimateStatus(req, res, next) {
  try {
    const estimate = await Estimate.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!estimate) {
      return errorResponse(res, { statusCode: 404, message: 'Estimate not found' });
    }
    return successResponse(res, { message: 'Estimate updated', data: estimate });
  } catch (err) {
    return next(err);
  }
}
