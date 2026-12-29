import Doctor from '../models/Doctor.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function getDoctors(req, res, next) {
  try {
    const { department } = req.query;
    const filter = department ? { department } : {};
    const doctors = await Doctor.find(filter).populate('hospital', 'name city').sort({ name: 1 });
    return successResponse(res, { data: doctors });
  } catch (err) {
    return next(err);
  }
}

export async function getDoctorById(req, res, next) {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('hospital', 'name city');
    if (!doctor) {
      return errorResponse(res, { statusCode: 404, message: 'Doctor profile not found' });
    }
    return successResponse(res, { data: doctor });
  } catch (err) {
    return next(err);
  }
}

export async function createDoctor(req, res, next) {
  try {
    const doctor = await Doctor.create(req.body);
    return successResponse(res, { statusCode: 201, message: 'Doctor profile created', data: doctor });
  } catch (err) {
    return next(err);
  }
}
