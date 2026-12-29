import Treatment from '../models/Treatment.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function getTreatments(req, res, next) {
  try {
    const { department } = req.query;
    const filter = department ? { department } : {};
    const treatments = await Treatment.find(filter).sort({ isInitialFocus: -1, name: 1 });
    return successResponse(res, { data: treatments });
  } catch (err) {
    return next(err);
  }
}

export async function getTreatmentBySlug(req, res, next) {
  try {
    const treatment = await Treatment.findOne({ slug: req.params.slug });
    if (!treatment) {
      return errorResponse(res, { statusCode: 404, message: 'Treatment not found' });
    }
    return successResponse(res, { data: treatment });
  } catch (err) {
    return next(err);
  }
}

export async function createTreatment(req, res, next) {
  try {
    const treatment = await Treatment.create(req.body);
    return successResponse(res, { statusCode: 201, message: 'Treatment created', data: treatment });
  } catch (err) {
    return next(err);
  }
}
