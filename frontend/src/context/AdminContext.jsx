import { createContext, useContext, useState } from 'react';
import {
  INITIAL_ADMIN_PATIENTS,
  INITIAL_ADMIN_ENQUIRIES,
  INITIAL_ADMIN_HOSPITALS,
  INITIAL_ADMIN_DOCTORS,
  INITIAL_ADMIN_TREATMENTS,
  INITIAL_ADMIN_APPOINTMENTS,
  INITIAL_ADMIN_ESTIMATES,
  INITIAL_ADMIN_TRAVEL,
  INITIAL_ADMIN_BOOKINGS,
  INITIAL_ADMIN_STAFF,
} from '../data/adminData';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [patients] = useState(INITIAL_ADMIN_PATIENTS);
  const [enquiries, setEnquiries] = useState(INITIAL_ADMIN_ENQUIRIES);
  const [hospitals, setHospitals] = useState(INITIAL_ADMIN_HOSPITALS);
  const [doctors, setDoctors] = useState(INITIAL_ADMIN_DOCTORS);
  const [treatments, setTreatments] = useState(INITIAL_ADMIN_TREATMENTS);
  const [appointments, setAppointments] = useState(INITIAL_ADMIN_APPOINTMENTS);
  const [estimates, setEstimates] = useState(INITIAL_ADMIN_ESTIMATES);
  const [travel, setTravel] = useState(INITIAL_ADMIN_TRAVEL);
  const [bookings, setBookings] = useState(INITIAL_ADMIN_BOOKINGS);
  const [staff, setStaff] = useState(INITIAL_ADMIN_STAFF);
  const [settings, setSettings] = useState({
    companyName: 'Kayo Care International (Proposed LLP)',
    location: 'Mumbai & Thane, Maharashtra, India',
    defaultCurrency: 'INR',
    defaultCoordFee: 10000,
    nabhChecklistMode: true,
    dpdpStrictConsent: true,
    directBillingOnly: true,
    whatsappAlerts: true,
    autoAssignCoordinator: true,
  });

  const saveHospital = (item) => {
    setHospitals((prev) => {
      const exists = prev.some((h) => h.id === item.id);
      if (exists) return prev.map((h) => (h.id === item.id ? item : h));
      return [item, ...prev];
    });
  };

  const deleteHospital = (id) => setHospitals((prev) => prev.filter((h) => h.id !== id));

  const updateEnquiryStatus = (id, status) =>
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status, updated: 'Just now' } : e)));

  const updateAppointmentStatus = (id, status) =>
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  const updateEstimateStatus = (id, status) =>
    setEstimates((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));

  const updateBookingStatus = (id, status) =>
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));

  const updateTravelVisa = (id, visaStatus) =>
    setTravel((prev) => prev.map((t) => (t.id === id ? { ...t, visaStatus } : t)));

  const toggleTreatmentActive = (id) =>
    setTreatments((prev) => prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));

  const addDoctor = (doc) => setDoctors((prev) => [doc, ...prev]);
  const addStaff = (member) => setStaff((prev) => [member, ...prev]);
  const updateSettings = (patch) => setSettings((prev) => ({ ...prev, ...patch }));

  return (
    <AdminContext.Provider
      value={{
        patients,
        enquiries,
        updateEnquiryStatus,
        hospitals,
        saveHospital,
        deleteHospital,
        doctors,
        addDoctor,
        treatments,
        toggleTreatmentActive,
        appointments,
        updateAppointmentStatus,
        estimates,
        updateEstimateStatus,
        travel,
        updateTravelVisa,
        bookings,
        updateBookingStatus,
        staff,
        addStaff,
        settings,
        updateSettings,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
