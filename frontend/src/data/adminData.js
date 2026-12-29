// Illustrative Admin Dashboard Data (Demo Operations Center)

export const ADMIN_KPI_SPARKS = {
  patients: [14, 19, 17, 25, 29, 34, 38],
  enquiries: [8, 12, 11, 15, 19, 22, 27],
  revenue: [18, 22, 24, 29, 35, 42, 48],
  conversion: [18, 21, 20, 24, 26, 29, 32],
};

export const MONTHLY_ENQUIRY_SERIES = [
  { label: 'Jul', enquiries: 14, converted: 4 },
  { label: 'Aug', enquiries: 19, converted: 6 },
  { label: 'Sep', enquiries: 22, converted: 7 },
  { label: 'Oct', enquiries: 28, converted: 9 },
  { label: 'Nov', enquiries: 34, converted: 11 },
  { label: 'Dec', enquiries: 42, converted: 14 },
];

export const MARKET_SHARE = [
  { label: 'Bangladesh', value: 48, color: '#0B332F' },
  { label: 'Nepal', value: 30, color: '#1E847A' },
  { label: 'Nigeria', value: 13, color: '#C77C28' },
  { label: 'Kenya', value: 9, color: '#4FA89F' },
];

export const DEPT_DEMAND = [
  { label: 'Orthopaedics', count: 38, color: '#0B332F' },
  { label: 'Cardiology', count: 29, color: '#11544E' },
  { label: 'Dental', count: 24, color: '#1E847A' },
  { label: 'General Spec.', count: 19, color: '#4FA89F' },
  { label: 'Spine', count: 11, color: '#C77C28' },
];

export const INITIAL_ADMIN_PATIENTS = [
  {
    id: 'KC-P-2048',
    name: 'Tanvir Rahman',
    initials: 'TR',
    country: 'Bangladesh',
    city: 'Dhaka',
    age: 46,
    phone: '+880 1711 000 192',
    email: 'tanvir.rahman@example.com',
    language: 'Bengali',
    department: 'Orthopaedics',
    hospital: 'Kokilaben Dhirubhai Ambani Hospital',
    stage: 'Visa Stage',
    progress: 68,
    coordinator: 'Ananya Kulkarni',
    attendant: 'Nusrat Rahman (Spouse)',
    arrivalDate: '11 Jan 2027',
    consentVerified: true,
    budgetInr: 345000,
    notes: 'MRI verified. Needs elevator-access apartment & Bengali interpreter.',
  },
  {
    id: 'KC-P-2051',
    name: 'Sita Gurung',
    initials: 'SG',
    country: 'Nepal',
    city: 'Kathmandu',
    age: 54,
    phone: '+977 9841 000 318',
    email: 'sita.gurung@example.com',
    language: 'Nepali',
    department: 'Cardiology',
    hospital: 'Fortis Hospital, Mulund',
    stage: 'Estimate Ready',
    progress: 52,
    coordinator: 'Rohan Deshmukh',
    attendant: 'Bikash Gurung (Son)',
    arrivalDate: '22 Jan 2027',
    consentVerified: true,
    budgetInr: 218000,
    notes: 'ECHO & ECG reviewed. Waiting family confirmation on travel window.',
  },
  {
    id: 'KC-P-2056',
    name: 'Kamrul Hasan',
    initials: 'KH',
    country: 'Bangladesh',
    city: 'Chattogram',
    age: 39,
    phone: '+880 1819 000 772',
    email: 'kamrul.h@example.com',
    language: 'Bengali',
    department: 'Dental',
    hospital: 'Nanavati Max Hospital',
    stage: 'In India',
    progress: 86,
    coordinator: 'Ananya Kulkarni',
    attendant: 'Solo Traveller',
    arrivalDate: '18 Dec 2026',
    consentVerified: true,
    budgetInr: 92000,
    notes: 'Outpatient implant visits scheduled near Vile Parle.',
  },
  {
    id: 'KC-P-2060',
    name: 'Chidi Okafor',
    initials: 'CO',
    country: 'Nigeria',
    city: 'Lagos',
    age: 51,
    phone: '+234 803 000 410',
    email: 'chidi.o@example.com',
    language: 'English',
    department: 'Orthopaedics',
    hospital: 'Apollo Hospitals, Navi Mumbai',
    stage: 'Under Review',
    progress: 30,
    coordinator: 'Meera Nair',
    attendant: 'Ada Okafor (Spouse)',
    arrivalDate: 'TBD',
    consentVerified: true,
    budgetInr: 410000,
    notes: 'Forwarded X-ray pack to international desk (prospective partner).',
  },
  {
    id: 'KC-P-2063',
    name: 'Prakash Shrestha',
    initials: 'PS',
    country: 'Nepal',
    city: 'Pokhara',
    age: 42,
    phone: '+977 9856 000 905',
    email: 'prakash.s@example.com',
    language: 'Nepali',
    department: 'General Specialist',
    hospital: 'Nanavati Max Hospital',
    stage: 'Completed',
    progress: 100,
    coordinator: 'Rohan Deshmukh',
    attendant: 'Solo Traveller',
    arrivalDate: '04 Dec 2026',
    consentVerified: true,
    budgetInr: 68000,
    notes: 'Follow-up summary shared post return.',
  },
];

export const INITIAL_ADMIN_ENQUIRIES = [
  { id: 'ENQ-1042', patient: 'Tanvir Rahman', country: 'Bangladesh', dept: 'Orthopaedics', hospital: 'Kokilaben', status: 'Visa Stage', priority: 'High', value: 345000, updated: '2h ago', owner: 'Ananya K.' },
  { id: 'ENQ-1045', patient: 'Sita Gurung', country: 'Nepal', dept: 'Cardiology', hospital: 'Fortis Mulund', status: 'Estimate Ready', priority: 'High', value: 218000, updated: '5h ago', owner: 'Rohan D.' },
  { id: 'ENQ-1048', patient: 'Nadia Islam', country: 'Bangladesh', dept: 'Dental', hospital: 'Nanavati Max', status: 'New', priority: 'Medium', value: 78000, updated: '1d ago', owner: 'Unassigned' },
  { id: 'ENQ-1051', patient: 'Chidi Okafor', country: 'Nigeria', dept: 'Orthopaedics', hospital: 'Apollo Navi Mumbai', status: 'Under Review', priority: 'High', value: 410000, updated: '1d ago', owner: 'Meera N.' },
  { id: 'ENQ-1053', patient: 'Grace Mwangi', country: 'Kenya', dept: 'Spine', hospital: 'Fortis Mulund', status: 'New', priority: 'Medium', value: 320000, updated: '2d ago', owner: 'Unassigned' },
  { id: 'ENQ-1055', patient: 'Kamrul Hasan', country: 'Bangladesh', dept: 'Dental', hospital: 'Nanavati Max', status: 'Converted', priority: 'Low', value: 92000, updated: '3d ago', owner: 'Ananya K.' },
];

export const INITIAL_ADMIN_HOSPITALS = [
  { id: 'apollo-navi-mumbai', name: 'Apollo Hospitals, Navi Mumbai', city: 'Navi Mumbai', area: 'CBD Belapur', status: 'Prospective', specialties: ['Cardiology', 'Orthopaedics', 'Neurology'], airportKm: 32, feeModel: 'Direct Billing', contactDesk: 'intl.desk@example.com' },
  { id: 'kokilaben-mumbai', name: 'Kokilaben Dhirubhai Ambani Hospital', city: 'Mumbai', area: 'Andheri West', status: 'Prospective', specialties: ['Orthopaedics', 'Cardiology', 'Dental', 'Oncology'], airportKm: 9, feeModel: 'Direct Billing', contactDesk: 'ipd.coord@example.com' },
  { id: 'fortis-mulund', name: 'Fortis Hospital, Mulund', city: 'Mumbai', area: 'Mulund West', status: 'In Discussion', specialties: ['Cardiology', 'Orthopaedics', 'Spine'], airportKm: 19, feeModel: 'Direct Billing', contactDesk: 'intl.mulund@example.com' },
  { id: 'nanavati-max', name: 'Nanavati Max Super Speciality Hospital', city: 'Mumbai', area: 'Vile Parle West', status: 'Prospective', specialties: ['Dental', 'General Specialist', 'Ophthalmology'], airportKm: 5, feeModel: 'Direct Billing', contactDesk: 'intl.care@example.com' },
];

export const INITIAL_ADMIN_DOCTORS = [
  { id: 'DR-01', name: 'Senior Orthopaedic Specialist (Sample)', dept: 'Orthopaedics', hospital: 'Kokilaben Hospital', exp: '15+ yrs', languages: 'EN, HI, MR', status: 'Sample Template' },
  { id: 'DR-02', name: 'Senior Cardiologist (Sample)', dept: 'Cardiology', hospital: 'Fortis Mulund', exp: '18+ yrs', languages: 'EN, HI, BN', status: 'Sample Template' },
  { id: 'DR-03', name: 'Prosthodontist & Implant Lead (Sample)', dept: 'Dental', hospital: 'Nanavati Max', exp: '12+ yrs', languages: 'EN, HI, GU', status: 'Sample Template' },
  { id: 'DR-04', name: 'Internal Medicine Consultant (Sample)', dept: 'General Specialist', hospital: 'Apollo Navi Mumbai', exp: '14+ yrs', languages: 'EN, HI, NE', status: 'Sample Template' },
  { id: 'DR-05', name: 'Consultant Spine Surgeon (Sample)', dept: 'Spine', hospital: 'Fortis Mulund', exp: '16+ yrs', languages: 'EN, HI', status: 'Sample Template' },
];

export const INITIAL_ADMIN_TREATMENTS = [
  { id: 'TR-01', name: 'Orthopaedic & Joint Replacement', dept: 'Orthopaedics', minInr: 180000, maxInr: 380000, stayDays: '14–21 d', focus: true, active: true },
  { id: 'TR-02', name: 'Cardiology & Cardiac Care', dept: 'Cardiology', minInr: 120000, maxInr: 450000, stayDays: '10–20 d', focus: true, active: true },
  { id: 'TR-03', name: 'Dental Implants & Restoration', dept: 'Dental', minInr: 35000, maxInr: 140000, stayDays: '5–12 d', focus: true, active: true },
  { id: 'TR-04', name: 'General Specialist Consultations', dept: 'General Specialist', minInr: 12000, maxInr: 45000, stayDays: '3–7 d', focus: true, active: true },
  { id: 'TR-05', name: 'Spine Care Evaluation', dept: 'Spine', minInr: 190000, maxInr: 420000, stayDays: '14–21 d', focus: false, active: true },
  { id: 'TR-06', name: 'Ophthalmology & Cataract', dept: 'Ophthalmology', minInr: 30000, maxInr: 95000, stayDays: '4–8 d', focus: false, active: true },
];

export const INITIAL_ADMIN_APPOINTMENTS = [
  { id: 'APT-201', patient: 'Tanvir Rahman', dept: 'Orthopaedics', hospital: 'Kokilaben', mode: 'Video Call', date: '23 Dec 2026', time: '11:30 AM', status: 'Confirmed' },
  { id: 'APT-202', patient: 'Kamrul Hasan', dept: 'Dental', hospital: 'Nanavati Max', mode: 'In-Person', date: '21 Dec 2026', time: '02:00 PM', status: 'Confirmed' },
  { id: 'APT-203', patient: 'Sita Gurung', dept: 'Cardiology', hospital: 'Fortis Mulund', mode: 'Video Call', date: '26 Dec 2026', time: '10:00 AM', status: 'Pending' },
  { id: 'APT-204', patient: 'Chidi Okafor', dept: 'Orthopaedics', hospital: 'Apollo Navi Mumbai', mode: 'Video Call', date: '29 Dec 2026', time: '04:30 PM', status: 'Requested' },
  { id: 'APT-205', patient: 'Prakash Shrestha', dept: 'General Specialist', hospital: 'Nanavati Max', mode: 'In-Person', date: '06 Dec 2026', time: '09:30 AM', status: 'Completed' },
];

export const INITIAL_ADMIN_ESTIMATES = [
  { id: 'EST-301', patient: 'Tanvir Rahman', treatment: 'Knee Replacement', hospitalDirect: 245000, travelStay: 90000, coordFee: 10000, status: 'Approved by Patient', date: '06 Dec' },
  { id: 'EST-302', patient: 'Sita Gurung', treatment: 'Cardiac Screening + Review', hospitalDirect: 150000, travelStay: 58000, coordFee: 10000, status: 'Sent to Patient', date: '09 Dec' },
  { id: 'EST-303', patient: 'Kamrul Hasan', treatment: 'Dental Implants', hospitalDirect: 62000, travelStay: 22000, coordFee: 8000, status: 'Finalised', date: '02 Dec' },
  { id: 'EST-304', patient: 'Chidi Okafor', treatment: 'Hip Evaluation', hospitalDirect: 290000, travelStay: 108000, coordFee: 12000, status: 'Draft', date: '15 Dec' },
];

export const INITIAL_ADMIN_TRAVEL = [
  { id: 'TRV-401', patient: 'Tanvir Rahman', route: 'DAC → BOM', visaStatus: 'Checklist 3/4', hotel: 'Andheri Recovery Suite', pickup: 'SUV Reserved', interpreter: 'Bengali', date: '11 Jan 2027' },
  { id: 'TRV-402', patient: 'Sita Gurung', route: 'KTM → BOM', visaStatus: 'Docs Pending', hotel: 'Mulund Business Hotel', pickup: 'Pending Flight', interpreter: 'Nepali', date: '22 Jan 2027' },
  { id: 'TRV-403', patient: 'Kamrul Hasan', route: 'CGP → BOM', visaStatus: 'Approved', hotel: 'Vile Parle Comfort Stay', pickup: 'Completed', interpreter: 'Bengali', date: '18 Dec 2026' },
  { id: 'TRV-404', patient: 'Chidi Okafor', route: 'LOS → BOM', visaStatus: 'Letter Pending', hotel: 'Belapur Serviced Apt', pickup: 'Not Scheduled', interpreter: 'English', date: 'TBD' },
];

export const INITIAL_ADMIN_BOOKINGS = [
  { id: 'BK-501', patient: 'Tanvir Rahman', type: 'Hotel', vendor: 'Andheri Recovery Suites', nights: '16 nights', amount: 52000, payMode: 'Direct to Supplier', status: 'Hold' },
  { id: 'BK-502', patient: 'Kamrul Hasan', type: 'Hotel', vendor: 'Vile Parle Comfort Inn', nights: '7 nights', amount: 21000, payMode: 'Direct to Supplier', status: 'Confirmed' },
  { id: 'BK-503', patient: 'Kamrul Hasan', type: 'Transfer', vendor: 'Mumbai Care Cabs', nights: 'Airport + 3 Trips', amount: 6400, payMode: 'Direct to Supplier', status: 'Confirmed' },
  { id: 'BK-504', patient: 'Sita Gurung', type: 'Flight', vendor: 'Partner Travel Agency', nights: '2 Pax Return', amount: 34000, payMode: 'Direct to Agency', status: 'Pending Visa' },
  { id: 'BK-505', patient: 'Tanvir Rahman', type: 'Interpreter', vendor: 'Regional Lang Partner', nights: 'Arrival + Admission', amount: 5000, payMode: 'Kayo Care Invoice', status: 'Confirmed' },
];

export const INITIAL_ADMIN_STAFF = [
  { id: 'STF-01', name: 'Ananya Kulkarni', initials: 'AK', role: 'Lead Patient Coordinator', languages: 'EN, BN, HI, MR', activeCases: 8, status: 'Online' },
  { id: 'STF-02', name: 'Rohan Deshmukh', initials: 'RD', role: 'Travel & Visa Coordinator', languages: 'EN, NE, HI, MR', activeCases: 6, status: 'Online' },
  { id: 'STF-03', name: 'Meera Nair', initials: 'MN', role: 'Hospital Partnerships Lead', languages: 'EN, HI, ML', activeCases: 4, status: 'Away' },
  { id: 'STF-04', name: 'Arjun Patel', initials: 'AP', role: 'Founder / Managing Director', languages: 'EN, HI, GU, MR', activeCases: 3, status: 'Online' },
  { id: 'STF-05', name: 'Priya Das', initials: 'PD', role: 'Regional Growth (BD/NP)', languages: 'EN, BN, HI', activeCases: 2, status: 'Offline' },
];
