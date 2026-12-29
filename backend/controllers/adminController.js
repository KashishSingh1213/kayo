import User from '../models/User.js';
import Enquiry from '../models/Enquiry.js';
import Hospital from '../models/Hospital.js';
import Appointment from '../models/Appointment.js';
import { successResponse } from '../utils/apiResponse.js';

export async function getAdminOverview(_req, res, next) {
  try {
    const [totalPatients, totalEnquiries, openEnquiries, totalHospitals, upcomingAppointments] =
      await Promise.all([
        User.countDocuments({ role: 'patient' }),
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: { $nin: ['completed', 'closed'] } }),
        Hospital.countDocuments(),
        Appointment.countDocuments({ status: { $in: ['requested', 'confirmed'] } }),
      ]);

    return successResponse(res, {
      data: {
        totalPatients,
        totalEnquiries,
        openEnquiries,
        totalHospitals,
        upcomingAppointments,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getAllUsers(_req, res, next) {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    return successResponse(res, { data: users });
  } catch (err) {
    return next(err);
  }
}
