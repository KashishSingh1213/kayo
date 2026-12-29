import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PortalLayout } from './components/PortalLayout';
import { AdminLayout } from './components/AdminLayout';
import { PortalProvider } from './context/PortalContext';
import { AdminProvider } from './context/AdminContext';

// Public Website Pages (Priority 1: 1–19)
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { HospitalsPage } from './pages/HospitalsPage';
import { HospitalDetailPage } from './pages/HospitalDetailPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { DoctorDetailPage } from './pages/DoctorDetailPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { MedicalVisaPage } from './pages/MedicalVisaPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { TransportationPage } from './pages/TransportationPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { RequestConsultationPage } from './pages/RequestConsultationPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';

// Patient Portal Pages (Priority 2: 20–31)
import { PatientLoginPage } from './pages/patient/PatientLoginPage';
import { PatientRegisterPage } from './pages/patient/PatientRegisterPage';
import { ForgotPasswordPage } from './pages/patient/ForgotPasswordPage';
import { PatientDashboardPage } from './pages/patient/PatientDashboardPage';
import { PatientProfilePage } from './pages/patient/PatientProfilePage';
import { PatientEnquiriesPage } from './pages/patient/PatientEnquiriesPage';
import { PatientEnquiryDetailPage } from './pages/patient/PatientEnquiryDetailPage';
import { PatientDocumentsPage } from './pages/patient/PatientDocumentsPage';
import { PatientAppointmentsPage } from './pages/patient/PatientAppointmentsPage';
import { PatientTravelPage } from './pages/patient/PatientTravelPage';
import { PatientMessagesPage } from './pages/patient/PatientMessagesPage';
import { PatientNotificationsPage } from './pages/patient/PatientNotificationsPage';

// Admin Dashboard Pages (Priority 3: 32–47)
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminPatientsPage } from './pages/admin/AdminPatientsPage';
import { AdminPatientDetailPage } from './pages/admin/AdminPatientDetailPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';
import { AdminHospitalsPage } from './pages/admin/AdminHospitalsPage';
import { AdminHospitalFormPage } from './pages/admin/AdminHospitalFormPage';
import { AdminDoctorsPage } from './pages/admin/AdminDoctorsPage';
import { AdminTreatmentsPage } from './pages/admin/AdminTreatmentsPage';
import { AdminAppointmentsPage } from './pages/admin/AdminAppointmentsPage';
import { AdminEstimatesPage } from './pages/admin/AdminEstimatesPage';
import { AdminTravelPage } from './pages/admin/AdminTravelPage';
import { AdminBookingsPage } from './pages/admin/AdminBookingsPage';
import { AdminStaffPage } from './pages/admin/AdminStaffPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

// Legal & Additional Pages (48–53)
import { PrivacyPolicyPage } from './pages/legal/PrivacyPolicyPage';
import { TermsPage } from './pages/legal/TermsPage';
import { RefundPolicyPage } from './pages/legal/RefundPolicyPage';
import { DisclaimerPage } from './pages/legal/DisclaimerPage';
import { CookiePolicyPage } from './pages/legal/CookiePolicyPage';
import { NotFoundPage } from './pages/legal/NotFoundPage';

export default function App() {
  const [lang, setLang] = useState('en');

  const withPublic = (node) => (
    <Layout lang={lang} setLang={setLang}>
      {node}
    </Layout>
  );

  const withPortal = (node) => <PortalLayout>{node}</PortalLayout>;
  const withAdmin = (node) => <AdminLayout>{node}</AdminLayout>;

  return (
    <PortalProvider>
      <AdminProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Website (19 routes) */}
            <Route path="/" element={withPublic(<HomePage lang={lang} />)} />
            <Route path="/about" element={withPublic(<AboutPage />)} />
            <Route path="/services" element={withPublic(<ServicesPage />)} />
            <Route path="/hospitals" element={withPublic(<HospitalsPage />)} />
            <Route path="/hospitals/:id" element={withPublic(<HospitalDetailPage />)} />
            <Route path="/treatments" element={withPublic(<TreatmentsPage />)} />
            <Route path="/treatments/:slug" element={withPublic(<TreatmentDetailPage />)} />
            <Route path="/doctors" element={withPublic(<DoctorsPage />)} />
            <Route path="/doctors/:id" element={withPublic(<DoctorDetailPage />)} />
            <Route path="/how-it-works" element={withPublic(<HowItWorksPage />)} />
            <Route path="/medical-visa" element={withPublic(<MedicalVisaPage />)} />
            <Route path="/accommodation" element={withPublic(<AccommodationPage />)} />
            <Route path="/transportation" element={withPublic(<TransportationPage />)} />
            <Route path="/testimonials" element={withPublic(<TestimonialsPage />)} />
            <Route path="/faq" element={withPublic(<FaqPage />)} />
            <Route path="/contact" element={withPublic(<ContactPage />)} />
            <Route path="/request-consultation" element={withPublic(<RequestConsultationPage />)} />
            <Route path="/blog" element={withPublic(<BlogPage />)} />
            <Route path="/blog/:slug" element={withPublic(<BlogDetailPage />)} />

            {/* Patient Portal (12 routes) */}
            <Route path="/patient/login" element={<PatientLoginPage />} />
            <Route path="/patient/register" element={<PatientRegisterPage />} />
            <Route path="/patient/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/patient/dashboard" element={withPortal(<PatientDashboardPage />)} />
            <Route path="/patient/profile" element={withPortal(<PatientProfilePage />)} />
            <Route path="/patient/enquiries" element={withPortal(<PatientEnquiriesPage />)} />
            <Route path="/patient/enquiries/:id" element={withPortal(<PatientEnquiryDetailPage />)} />
            <Route path="/patient/documents" element={withPortal(<PatientDocumentsPage />)} />
            <Route path="/patient/appointments" element={withPortal(<PatientAppointmentsPage />)} />
            <Route path="/patient/travel" element={withPortal(<PatientTravelPage />)} />
            <Route path="/patient/messages" element={withPortal(<PatientMessagesPage />)} />
            <Route path="/patient/notifications" element={withPortal(<PatientNotificationsPage />)} />

            {/* Admin Dashboard (16 routes) */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/dashboard" element={withAdmin(<AdminDashboardPage />)} />
            <Route path="/admin/patients" element={withAdmin(<AdminPatientsPage />)} />
            <Route path="/admin/patients/:id" element={withAdmin(<AdminPatientDetailPage />)} />
            <Route path="/admin/enquiries" element={withAdmin(<AdminEnquiriesPage />)} />
            <Route path="/admin/hospitals" element={withAdmin(<AdminHospitalsPage />)} />
            <Route path="/admin/hospitals/form" element={withAdmin(<AdminHospitalFormPage />)} />
            <Route path="/admin/doctors" element={withAdmin(<AdminDoctorsPage />)} />
            <Route path="/admin/treatments" element={withAdmin(<AdminTreatmentsPage />)} />
            <Route path="/admin/appointments" element={withAdmin(<AdminAppointmentsPage />)} />
            <Route path="/admin/estimates" element={withAdmin(<AdminEstimatesPage />)} />
            <Route path="/admin/travel" element={withAdmin(<AdminTravelPage />)} />
            <Route path="/admin/bookings" element={withAdmin(<AdminBookingsPage />)} />
            <Route path="/admin/staff" element={withAdmin(<AdminStaffPage />)} />
            <Route path="/admin/reports" element={withAdmin(<AdminReportsPage />)} />
            <Route path="/admin/settings" element={withAdmin(<AdminSettingsPage />)} />

            {/* Legal & Additional Pages (6 routes) */}
            <Route path="/privacy-policy" element={withPublic(<PrivacyPolicyPage />)} />
            <Route path="/terms-and-conditions" element={withPublic(<TermsPage />)} />
            <Route path="/refund-policy" element={withPublic(<RefundPolicyPage />)} />
            <Route path="/disclaimer" element={withPublic(<DisclaimerPage />)} />
            <Route path="/cookie-policy" element={withPublic(<CookiePolicyPage />)} />
            <Route path="/404" element={withPublic(<NotFoundPage />)} />

            <Route path="*" element={withPublic(<NotFoundPage />)} />
          </Routes>
        </BrowserRouter>
      </AdminProvider>
    </PortalProvider>
  );
}
