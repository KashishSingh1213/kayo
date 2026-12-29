import Hospital from '../models/Hospital.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function getHospitals(req, res, next) {
  try {
    const { city, department } = req.query;
    const filter = {};
    if (city) filter.city = new RegExp(city, 'i');
    if (department) filter.departments = department;
    const hospitals = await Hospital.find(filter).sort({ name: 1 });
    return successResponse(res, { data: hospitals });
  } catch (err) {
    return next(err);
  }
}

export async function getHospitalBySlug(req, res, next) {
  try {
    const hospital = await Hospital.findOne({ slug: req.params.slug });
    if (!hospital) {
      return errorResponse(res, { statusCode: 404, message: 'Hospital not found' });
    }
    return successResponse(res, { data: hospital });
  } catch (err) {
    return next(err);
  }
}

export async function createHospital(req, res, next) {
  try {
    const hospital = await Hospital.create(req.body);
    return successResponse(res, { statusCode: 201, message: 'Hospital created', data: hospital });
  } catch (err) {
    return next(err);
  }
}
