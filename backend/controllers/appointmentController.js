import Appointment from '../models/Appointment.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function getAppointments(req, res, next) {
  try {
    const filter = req.user.role === 'patient' ? { patient: req.user._id } : {};
    const appointments = await Appointment.find(filter)
      .populate('hospital', 'name city')
      .populate('doctor', 'name department')
      .sort({ scheduledDate: 1 });
    return successResponse(res, { data: appointments });
  } catch (err) {
    return next(err);
  }
}

export async function createAppointment(req, res, next) {
  try {
    const appointment = await Appointment.create({
      ...req.body,
      patient: req.body.patient || req.user._id,
    });
    return successResponse(res, { statusCode: 201, message: 'Appointment scheduled', data: appointment });
  } catch (err) {
    return next(err);
  }
}

export async function updateAppointmentStatus(req, res, next) {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, notes: req.body.notes },
      { new: true, runValidators: true }
    );
    if (!appointment) {
      return errorResponse(res, { statusCode: 404, message: 'Appointment not found' });
    }
    return successResponse(res, { message: 'Appointment updated', data: appointment });
  } catch (err) {
    return next(err);
  }
}
