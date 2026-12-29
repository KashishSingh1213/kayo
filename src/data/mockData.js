// Central data store for Kayo Care — International Medical Value Travel Facilitator.
// Note on compliance & roadmap transparency:
// - Hospital entries are prospective Mumbai/Navi Mumbai institutions referenced for facilitation planning, NOT confirmed partnerships.
// - Doctor entries are clearly labeled illustrative sample profiles until written hospital agreements are executed.
// - All costs are indicative planning estimates; final medical quotations are issued strictly by the hospital after doctor review.

export const BRAND = {
  name: 'Kayo Care',
  legalLabel: 'Kayo Care International (Proposed LLP)',
  tagline: 'Your Health, Our Priority.',
  subtitle: 'International Healthcare Facilitation',
  heroSub:
    'We coordinate your healthcare journey in India — connecting international patients with reputed hospitals, doctor-reviewed estimates, visa documentation, travel, accommodation, and language assistance.',
  location: 'Mumbai & Thane, Maharashtra, India',
  email: 'care@kayocare.example',
  phone: '+91 22 4000 0192',
  whatsapp: '912240000192',
  hours: 'Mon – Sat · 09:00 – 20:00 IST (WhatsApp triage for urgent arrivals)',
};

export const UI_STRINGS = {
  en: {
    langName: 'English',
    badge: 'International Medical Value Travel Facilitator · India',
    heroTitle: 'Your healthcare journey in India, coordinated with care.',
    ctaPrimary: 'Request Consultation',
    ctaSecondary: 'Explore How It Works',
    navHome: 'Home',
    navServices: 'Services',
    navHospitals: 'Hospitals',
    navTreatments: 'Treatments',
    navDoctors: 'Doctors',
    navVisa: 'Medical Visa',
    navTravel: 'Travel & Stay',
    navAbout: 'About',
    navContact: 'Contact',
  },
  bn: {
    langName: 'বাংলা',
    badge: 'আন্তর্জাতিক মেডিকেল ভ্যালু ট্রাভেল ফ্যাসিলিটেটর · ভারত',
    heroTitle: 'ভারতে আপনার চিকিৎসা যাত্রা, যত্ন ও স্বচ্ছতার সাথে সমন্বিত।',
    ctaPrimary: 'পরামর্শের অনুরোধ করুন',
    ctaSecondary: 'কীভাবে কাজ করে দেখুন',
    navHome: 'হোম',
    navServices: 'সেবা',
    navHospitals: 'হাসপাতাল',
    navTreatments: 'চিকিৎসা',
    navDoctors: 'ডাক্তার',
    navVisa: 'মেডিকেল ভিসা',
    navTravel: 'ভ্রমণ ও থাকা',
    navAbout: 'আমাদের সম্পর্কে',
    navContact: 'যোগাযোগ',
  },
  ne: {
    langName: 'नेपाली',
    badge: 'अन्तर्राष्ट्रिय मेडिकल भ्यालु ट्राभल फेसिलिटेटर · भारत',
    heroTitle: 'भारतमा तपाईंको उपचार यात्रा, हेरचाह र पारदर्शिताका साथ समन्वयित।',
    ctaPrimary: 'परामर्श अनुरोध गर्नुहोस्',
    ctaSecondary: 'कसरी काम गर्छ हेर्नुहोस्',
    navHome: 'गृहपृष्ठ',
    navServices: 'सेवाहरू',
    navHospitals: 'अस्पतालहरू',
    navTreatments: 'उपचारहरू',
    navDoctors: 'डाक्टरहरू',
    navVisa: 'मेडिकल भिसा',
    navTravel: 'यात्रा र बसाइ',
    navAbout: 'हाम्रो बारेमा',
    navContact: 'सम्पर्क',
  },
};

export const OFFICIAL_LINKS = {
  nabh: 'https://nabh.co/programmes/medical-value-travel-facilitator-mvtf-empanelment-programme/',
  evisa: 'https://indianvisaonline.gov.in/evisa/',
  mca: 'https://www.mca.gov.in/',
  indiaHealthcare: 'https://www.indiahealthcaretourism.com/',
};

export const SERVICES = [
  {
    id: 'hospital-coordination',
    title: 'Hospital Coordination',
    short: 'Connect patients with appropriate multi-speciality hospitals based on medical reports.',
    description:
      'With your informed consent, we share submitted medical reports with international patient desks at relevant hospitals so their doctors can review suitability and plan care.',
    icon: 'Building2',
  },
  {
    id: 'doctor-appointments',
    title: 'Doctor Appointments',
    short: 'Arrange pre-travel video queries and in-person specialist consultations.',
    description:
      'We coordinate consultation slots, confirm documentation needed before your visit, and align follow-up appointments with your travel schedule.',
    icon: 'Stethoscope',
  },
  {
    id: 'cost-estimation',
    title: 'Cost Estimation Assistance',
    short: 'Obtain written, doctor-reviewed estimates directly from the hospital.',
    description:
      'We help compile transparent, itemised planning budgets separating hospital medical charges, accommodation, flights, transport, and our fixed coordination fee.',
    icon: 'ReceiptText',
  },
  {
    id: 'medical-visa',
    title: 'Medical Visa Assistance',
    short: 'Support with e-Medical and Attendant Visa documentation checklists.',
    description:
      'We request official hospital invitation letters once a case is reviewed and guide you through the official Indian e-Visa portal checklist. Visa decisions belong solely to Indian authorities.',
    icon: 'FileCheck2',
  },
  {
    id: 'flight-booking',
    title: 'Flight Booking Support',
    short: 'Help coordinate international flights aligned with hospital admission dates.',
    description:
      'Working through licensed travel agency partners, we help arrange flexible itineraries for patients and accompanying attendants, including wheelchair requests.',
    icon: 'Plane',
  },
  {
    id: 'accommodation',
    title: 'Accommodation',
    short: 'Corporate-rate hotels and serviced apartments close to your hospital.',
    description:
      'We shortlist clean, caregiver-friendly stays with options for kitchens, elevator access, and extended post-discharge recovery bookings.',
    icon: 'BedDouble',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    short: 'Pre-arranged airport pickups and local hospital-to-hotel transfers.',
    description:
      'Reliable partner vehicles for Mumbai airport (CSMIA) meet-and-greet, outpatient visit transfers, and return airport drop-offs.',
    icon: 'CarFront',
  },
  {
    id: 'translation',
    title: 'Language & Translation',
    short: 'Non-clinical language support for Bengali, Nepali, Arabic, French, and Russian.',
    description:
      'Coordinated interpreter assistance so patients and families feel clearly understood during admissions, logistics, and routine interactions.',
    icon: 'Languages',
  },
  {
    id: 'patient-support',
    title: 'Dedicated Patient Support',
    short: 'One named coordinator for admission logistics and daily non-clinical help.',
    description:
      'From local SIM card guidance and pharmacy errands to scheduling attendant support, one contact manages your entire stay.',
    icon: 'HeartHandshake',
  },
  {
    id: 'aftercare',
    title: 'Aftercare & Return Coordination',
    short: 'Discharge paperwork coordination, return travel, and follow-up reminders.',
    description:
      'We help gather discharge summaries, schedule post-return remote check-ins with the hospital team, and coordinate smooth travel back home.',
    icon: 'CalendarCheck',
  },
];

export const HOSPITALS = [
  {
    id: 'apollo-navi-mumbai',
    name: 'Apollo Hospitals, Navi Mumbai',
    city: 'Navi Mumbai',
    area: 'CBD Belapur',
    partnershipStatus: 'Prospective Partner (Pending Written Agreement)',
    website: 'https://www.apollohospitals.com/',
    airportDistance: '32 km from CSMIA (~55–70 min)',
    accreditationNote: 'Multi-speciality tertiary care centre (verify current accreditation on official site)',
    image:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Cardiology', 'Orthopaedics', 'General Specialist', 'Neurology', 'Oncology'],
    internationalDesk: [
      'Dedicated international patient registration workflow',
      'Assistance with hospital medical visa invitation letters',
      'Coordinated pre-travel doctor opinion requests',
      'Dietary and attendant logistics guidance',
    ],
    summary:
      'A prominent tertiary multi-speciality hospital in Navi Mumbai offering international patient services across cardiac care, joint replacement, and specialist diagnostics.',
    indicativeNote: 'Illustrative network profile — formal facilitation agreement pending.',
  },
  {
    id: 'kokilaben-mumbai',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    city: 'Mumbai',
    area: 'Andheri West',
    partnershipStatus: 'Prospective Partner (Pending Written Agreement)',
    website: 'https://www.kokilabenhospital.com/',
    airportDistance: '9 km from CSMIA (~25–40 min)',
    accreditationNote: 'Full-time specialist tertiary centre (verify current accreditation on official site)',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Cardiology', 'Orthopaedics', 'Dental', 'General Specialist', 'Oncology', 'Fertility'],
    internationalDesk: [
      'International patient services & concierge desk',
      'Close proximity to Mumbai International Airport (Andheri)',
      'Structured case review and treatment planning process',
      'Wide range of nearby serviced apartments and hotels',
    ],
    summary:
      'Well-positioned in western Mumbai near the international airport, making arrival and follow-up commutes convenient for travelling patients and attendants.',
    indicativeNote: 'Illustrative network profile — formal facilitation agreement pending.',
  },
  {
    id: 'fortis-mulund',
    name: 'Fortis Hospital, Mulund',
    city: 'Mumbai',
    area: 'Mulund West (near Thane)',
    partnershipStatus: 'Prospective Partner (Pending Written Agreement)',
    website: 'https://www.fortishealthcare.com/',
    airportDistance: '19 km from CSMIA (~40–55 min)',
    accreditationNote: 'Multi-speciality quaternary care facility (verify current accreditation on official site)',
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Cardiology', 'Orthopaedics', 'General Specialist', 'Spine', 'Neurology'],
    internationalDesk: [
      'Convenient access from Thane and eastern Mumbai corridor',
      'International business & patient facilitation coordination',
      'Cardiology and orthopaedic surgical pathways',
      'Nearby mid-range hotel clusters for extended stays',
    ],
    summary:
      'Accessible from both Mumbai and Thane, recognised for multi-speciality programmes including cardiac sciences, orthopaedics, and specialist consultations.',
    indicativeNote: 'Illustrative network profile — formal facilitation agreement pending.',
  },
  {
    id: 'nanavati-max',
    name: 'Nanavati Max Super Speciality Hospital',
    city: 'Mumbai',
    area: 'Vile Parle West',
    partnershipStatus: 'Prospective Partner (Pending Written Agreement)',
    website: 'https://www.nanavatimaxhospital.org/',
    airportDistance: '5 km from CSMIA (~15–25 min)',
    accreditationNote: 'Legacy super-speciality hospital (verify current accreditation on official site)',
    image:
      'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1200&q=80',
    specialties: ['Orthopaedics', 'Cardiology', 'Dental', 'General Specialist', 'Ophthalmology'],
    internationalDesk: [
      'Very short transit time from Mumbai International Airport',
      'Dedicated international patient communication team',
      'Broad outpatient and surgical specialist access',
      'Suitable for short-stay consultations and dental plans',
    ],
    summary:
      'Located minutes from Chhatrapati Shivaji Maharaj International Airport in Vile Parle, helpful for patients needing minimal transit upon arrival.',
    indicativeNote: 'Illustrative network profile — formal facilitation agreement pending.',
  },
];

export const TREATMENTS = [
  {
    slug: 'orthopaedic-joint-replacement',
    name: 'Orthopaedic & Joint Replacement',
    department: 'Orthopaedics',
    isInitialFocus: true,
    indicativeInr: [180000, 380000],
    indicativeUsd: [2150, 4550],
    hospitalStay: '3 – 6 days',
    totalIndiaStay: '14 – 21 days',
    summary:
      'Coordination for knee replacement, hip replacement, arthroscopy, and orthopaedic specialist evaluations at Mumbai multi-speciality hospitals.',
    includes: [
      'Hospital-reviewed orthopaedic opinion from submitted X-rays/MRI',
      'Indicative implant and room-category estimate options',
      'Wheelchair-accessible airport pickup and ground floor/elevator stay options',
      'Post-discharge physiotherapy schedule coordination',
    ],
    recordsNeeded: [
      'Recent X-ray, MRI, or CT scan reports (within 6 months)',
      'Brief history of current medications and mobility concerns',
      'Any prior surgical discharge summaries',
      'Passport copy of patient & attendant for visa invitation requests',
    ],
    hospitalIds: ['apollo-navi-mumbai', 'kokilaben-mumbai', 'fortis-mulund', 'nanavati-max'],
  },
  {
    slug: 'cardiology-evaluation-procedures',
    name: 'Cardiology & Cardiac Care',
    department: 'Cardiology',
    isInitialFocus: true,
    indicativeInr: [120000, 450000],
    indicativeUsd: [1450, 5400],
    hospitalStay: '2 – 7 days',
    totalIndiaStay: '10 – 20 days',
    summary:
      'Support for cardiac consultations, diagnostic angiography, stenting evaluations, and surgical second opinions reviewed strictly by treating cardiologists.',
    includes: [
      'Forwarding ECG, ECHO, and angiography reports with patient consent',
      'Hospital-issued medical opinion and indicative package ranges',
      'Priority transit scheduling near cardiac care facilities',
      'Attendant accommodation coordination during inpatient stay',
    ],
    recordsNeeded: [
      'Recent ECG, 2D Echocardiogram, or TMT report',
      'Coronary angiography report & CD/DICOM link if performed',
      'Current prescription list & blood test panel',
      'Relevant chronic condition history (diabetes, BP, kidney)',
    ],
    hospitalIds: ['apollo-navi-mumbai', 'kokilaben-mumbai', 'fortis-mulund'],
  },
  {
    slug: 'dental-implants-restoration',
    name: 'Dental Implants & Restoration',
    department: 'Dental',
    isInitialFocus: true,
    indicativeInr: [35000, 140000],
    indicativeUsd: [420, 1680],
    hospitalStay: 'Outpatient',
    totalIndiaStay: '5 – 12 days',
    summary:
      'End-to-end coordination for specialist dental consultations, crowns, implants, and restorative care tailored for short international visits.',
    includes: [
      'Coordinating OPG X-ray review prior to travel',
      'Multi-visit appointment scheduling within your stay window',
      'Airport-adjacent hotel coordination for convenient outpatient travel',
      'Transparent written clinic/hospital quote prior to booking',
    ],
    recordsNeeded: [
      'Recent OPG / panoramic dental X-ray (if available)',
      'Clear description of dental concerns or desired procedure',
      'Medical history (blood thinners, diabetes, allergies)',
    ],
    hospitalIds: ['kokilaben-mumbai', 'nanavati-max'],
  },
  {
    slug: 'general-specialist-consultations',
    name: 'General Specialist Consultations',
    department: 'General Specialist',
    isInitialFocus: true,
    indicativeInr: [12000, 45000],
    indicativeUsd: [145, 540],
    hospitalStay: 'Outpatient / Day care',
    totalIndiaStay: '3 – 7 days',
    summary:
      'Structured executive health checks, multi-department second opinions, and diagnostic workups in Mumbai for travelling patients and families.',
    includes: [
      'Sequenced multi-specialist appointments on compact itineraries',
      'Translation support during registration and logistics',
      'Diagnostic report compilation before return flight',
      'Short-stay hotel and airport transfer coordination',
    ],
    recordsNeeded: [
      'Summary of symptoms or specialist referral note',
      'Last 6–12 months of blood work or imaging',
      'Current medications list',
    ],
    hospitalIds: ['apollo-navi-mumbai', 'kokilaben-mumbai', 'fortis-mulund', 'nanavati-max'],
  },
  {
    slug: 'spine-care-consultation',
    name: 'Spine Care & Minimally Invasive Review',
    department: 'Spine',
    isInitialFocus: false,
    indicativeInr: [190000, 420000],
    indicativeUsd: [2280, 5050],
    hospitalStay: '3 – 5 days',
    totalIndiaStay: '14 – 21 days',
    summary:
      'Coordination of spine specialist evaluations and MRI reviews to understand conservative vs surgical care pathways recommended by doctors.',
    includes: [
      'MRI report sharing with spine department desk',
      'Low-impact transit and caregiver-friendly hotel options',
      'Structured follow-up scheduling post-discharge',
    ],
    recordsNeeded: ['Recent spine MRI report and scan images', 'Neurology/orthopaedic notes'],
    hospitalIds: ['fortis-mulund', 'kokilaben-mumbai'],
  },
  {
    slug: 'ophthalmology-cataract-cornea',
    name: 'Ophthalmology & Cataract Care',
    department: 'Ophthalmology',
    isInitialFocus: false,
    indicativeInr: [30000, 95000],
    indicativeUsd: [360, 1140],
    hospitalStay: 'Day care',
    totalIndiaStay: '4 – 8 days',
    summary:
      'Coordinated eye specialist consultations, cataract lens options, and retinal diagnostics with comfortable outpatient travel.',
    includes: [
      'Pre-travel eye prescription and history forwarding',
      'Short recovery stay coordination close to clinic',
      'Companion-assisted airport transfers',
    ],
    recordsNeeded: ['Current eye exam reports and prescriptions', 'Diabetes/hypertension notes'],
    hospitalIds: ['nanavati-max', 'apollo-navi-mumbai'],
  },
  {
    slug: 'oncology-second-opinion-coordination',
    name: 'Oncology Care & Second Opinions',
    department: 'Oncology',
    isInitialFocus: false,
    indicativeInr: [150000, 550000],
    indicativeUsd: [1800, 6600],
    hospitalStay: 'Varies by protocol',
    totalIndiaStay: '14 – 30+ days',
    summary:
      'Careful non-clinical coordination for oncology diagnostic reviews, multidisciplinary tumour board opinions, and extended-stay attendant planning.',
    includes: [
      'Consent-backed forwarding of biopsy, PET-CT, and pathology reports',
      'Written hospital review and indicative protocol budget options',
      'Extended-stay serviced apartment coordination near cancer centres',
    ],
    recordsNeeded: [
      'Histopathology / biopsy report and slide details',
      'Recent PET-CT, CT, or MRI scans with radiology summary',
      'Prior chemotherapy or surgical summaries',
    ],
    hospitalIds: ['apollo-navi-mumbai', 'kokilaben-mumbai'],
  },
  {
    slug: 'neurology-neurosurgery-evaluation',
    name: 'Neurology & Neurosurgery Review',
    department: 'Neurology',
    isInitialFocus: false,
    indicativeInr: [160000, 480000],
    indicativeUsd: [1920, 5750],
    hospitalStay: '3 – 7 days',
    totalIndiaStay: '14 – 24 days',
    summary:
      'Coordination for specialist neurology assessments, brain/nerve imaging reviews, and hospital-led treatment planning in Mumbai.',
    includes: [
      'Pre-travel MRI/CT report sharing with neurology international desks',
      'Accessible vehicle and recovery-friendly stay coordination',
      'Structured discharge and follow-up documentation support',
    ],
    recordsNeeded: [
      'Recent Brain/Spine MRI or CT scan reports',
      'EEG/EMG/NCS results and current medications',
      'Neurologist referral note if available',
    ],
    hospitalIds: ['apollo-navi-mumbai', 'fortis-mulund'],
  },
  {
    slug: 'cosmetic-reconstructive-care',
    name: 'Cosmetic & Reconstructive Services',
    department: 'Cosmetic & Reconstructive',
    isInitialFocus: false,
    indicativeInr: [85000, 290000],
    indicativeUsd: [1020, 3480],
    hospitalStay: '1 – 3 days',
    totalIndiaStay: '7 – 14 days',
    summary:
      'Discreet coordination for reconstructive and elective aesthetic specialist consultations at accredited multi-speciality hospitals.',
    includes: [
      'Confidential pre-travel specialist review request',
      'Private quiet recovery stay options near airport corridor',
      'Transparent written hospital quotation before confirming travel',
    ],
    recordsNeeded: [
      'Clear clinical summary of goals or reconstructive history',
      'Prior medical/surgical history and allergy notes',
    ],
    hospitalIds: ['kokilaben-mumbai', 'nanavati-max'],
  },
];

export const DOCTORS = [
  {
    id: 'sample-ortho-01',
    name: 'Senior Orthopaedic Specialist (Sample Profile)',
    department: 'Orthopaedics',
    hospitalId: 'apollo-navi-mumbai',
    experience: '15+ years (illustrative)',
    qualifications: 'MS (Orthopaedics), Fellowship in Joint Reconstruction',
    languages: ['English', 'Hindi', 'Marathi'],
    focus: ['Total Knee Replacement', 'Hip Arthroplasty', 'Sports Injury Review'],
    bio: 'Illustrative placeholder profile showing how verified doctor credentials will appear once written hospital facilitation agreements and profile approvals are completed.',
  },
  {
    id: 'sample-cardio-01',
    name: 'Senior Interventional Cardiologist (Sample Profile)',
    department: 'Cardiology',
    hospitalId: 'fortis-mulund',
    experience: '18+ years (illustrative)',
    qualifications: 'MD, DM (Cardiology)',
    languages: ['English', 'Hindi', 'Bengali (with interpreter)'],
    focus: ['Diagnostic Angiography', 'Coronary Evaluation', 'Preventive Cardiology'],
    bio: 'Illustrative placeholder profile demonstrating department expertise, languages, and hospital linkage prior to partner sign-off.',
  },
  {
    id: 'sample-dental-01',
    name: 'Prosthodontist & Implant Specialist (Sample Profile)',
    department: 'Dental',
    hospitalId: 'kokilaben-mumbai',
    experience: '12+ years (illustrative)',
    qualifications: 'BDS, MDS (Prosthodontics)',
    languages: ['English', 'Hindi', 'Gujarati'],
    focus: ['Dental Implants', 'Full Mouth Restoration', 'Digital Smile Planning'],
    bio: 'Illustrative placeholder profile. Kayo Care never lists real practising doctors without written authorisation from the partner hospital.',
  },
  {
    id: 'sample-general-01',
    name: 'Internal Medicine Consultant (Sample Profile)',
    department: 'General Specialist',
    hospitalId: 'nanavati-max',
    experience: '14+ years (illustrative)',
    qualifications: 'MD (Internal Medicine)',
    languages: ['English', 'Hindi', 'Nepali (with interpreter)'],
    focus: ['Complex Second Opinions', 'Executive Diagnostics', 'Multi-morbidity Review'],
    bio: 'Illustrative placeholder profile showing coordinated multi-department consultations for travelling families.',
  },
  {
    id: 'sample-spine-01',
    name: 'Consultant Spine Surgeon (Sample Profile)',
    department: 'Spine',
    hospitalId: 'fortis-mulund',
    experience: '16+ years (illustrative)',
    qualifications: 'MS (Ortho), Spine Fellowship',
    languages: ['English', 'Hindi'],
    focus: ['Disc Disorders', 'Minimally Invasive Spine Care', 'Second Opinions'],
    bio: 'Illustrative placeholder profile representing spine specialty coordination in the Mumbai/Thane corridor.',
  },
  {
    id: 'sample-oph-01',
    name: 'Senior Ophthalmologist (Sample Profile)',
    department: 'Ophthalmology',
    hospitalId: 'nanavati-max',
    experience: '13+ years (illustrative)',
    qualifications: 'MS (Ophthalmology)',
    languages: ['English', 'Hindi'],
    focus: ['Cataract Evaluation', 'Retinal Diagnostics', 'Glaucoma Review'],
    bio: 'Illustrative placeholder profile demonstrating short-stay outpatient specialist coordination.',
  },
];

export const PACKAGE_BREAKDOWN = {
  total: 200000,
  currency: 'INR',
  label: 'Hypothetical Mumbai Patient Package (Illustrative Only)',
  items: [
    { item: 'Hospital treatment (paid directly to hospital)', amount: 120000, direct: true },
    { item: 'Hotel / serviced apartment (paid directly to supplier)', amount: 30000, direct: true },
    { item: 'International flights (paid directly to airline/agency)', amount: 25000, direct: true },
    { item: 'Local airport & hospital transportation', amount: 10000, direct: true },
    { item: 'Translation & local language assistance', amount: 5000, direct: true },
    { item: 'Kayo Care coordination service fee', amount: 10000, direct: false },
  ],
};

export const TARGET_MARKETS = [
  {
    country: 'Bangladesh',
    phase: 'Initial Focus Market',
    flag: 'BD',
    language: 'Bengali-speaking support',
    notes: 'Direct flight connectivity to Mumbai, streamlined e-Medical Visa checklists, and Bengali patient coordination.',
  },
  {
    country: 'Nepal',
    phase: 'Initial Focus Market',
    flag: 'NP',
    language: 'Nepali & Hindi support',
    notes: 'Geographical proximity, cross-border coordination experience, and flexible multi-city travel guidance.',
  },
  {
    country: 'Nigeria',
    phase: 'Planned Expansion',
    flag: 'NG',
    language: 'English support',
    notes: 'Future phase market supported through verified local referral partners and long-stay apartment planning.',
  },
  {
    country: 'Kenya',
    phase: 'Planned Expansion',
    flag: 'KE',
    language: 'English & Swahili (partner)',
    notes: 'Future phase market focused on orthopaedics, cardiology, and structured multi-hospital estimates.',
  },
];

export const ACCOMMODATION_OPTIONS = [
  {
    id: 'serviced-apt-andheri',
    name: 'Recovery-Friendly Serviced Apartments',
    area: 'Andheri West / Vile Parle',
    tier: 'Extended Stay',
    indicativePerNightInr: '₹3,200 – ₹5,500',
    indicativePerNightUsd: '$38 – $66',
    features: ['Kitchenette for home-style meals', 'Elevator & wheelchair access', 'Caregiver extra bedding', 'Laundry & Wi-Fi'],
    bestFor: 'Patients staying 10–21 days with an attendant (Orthopaedics, Spine, Cardiac follow-up).',
  },
  {
    id: 'midrange-hotel-mulund',
    name: 'Partner Business Hotels',
    area: 'Mulund / Thane / Navi Mumbai',
    tier: 'Mid-Range',
    indicativePerNightInr: '₹2,800 – ₹4,800',
    indicativePerNightUsd: '$34 – $58',
    features: ['Daily housekeeping', 'In-house dining options', 'Airport transfer pick-up zone', '24/7 front desk'],
    bestFor: 'Short outpatient consultations, diagnostics, and family stays near Mulund or Belapur.',
  },
  {
    id: 'comfort-suites-west',
    name: 'Comfort Recovery Suites',
    area: 'Vile Parle / Bandra Kurla Corridor',
    tier: 'Premium Comfort',
    indicativePerNightInr: '₹5,800 – ₹9,500',
    indicativePerNightUsd: '$70 – $115',
    features: ['Quiet upper-floor rooms', 'Accessible bathrooms', 'Near CSMIA airport (15–25 min)', 'Flexible late check-out'],
    bestFor: 'Patients prioritising minimal transit time and quiet rest between hospital visits.',
  },
];

export const TRANSPORT_OPTIONS = [
  {
    title: 'Airport Meet & Greet (CSMIA Mumbai)',
    desc: 'Driver and coordinator contact waiting at Terminal 2 arrival gate with name board, luggage help, and direct drop to your hotel or hospital.',
    indicative: '₹1,200 – ₹2,500 per trip (area dependent)',
  },
  {
    title: 'Daily Hospital–Hotel Transfers',
    desc: 'Pre-scheduled sedan or SUV round-trips timed around your outpatient consultations, imaging, and follow-up slots.',
    indicative: '₹800 – ₹1,800 per round trip',
  },
  {
    title: 'Wheelchair-Accessible & Recovery Vans',
    desc: 'Larger spacious vehicles arranged in advance with partner transport vendors for post-orthopaedic or mobility-restricted patients.',
    indicative: 'Custom quote from partner vendor',
  },
  {
    title: 'Return Airport & Wheelchair Assistance',
    desc: 'Departure timing planned around hospital fit-to-fly notes, airline wheelchair pre-booking requests, and baggage assistance.',
    indicative: 'Included in coordination plan',
  },
];

export const TESTIMONIALS = [
  {
    id: 'scenario-bd-ortho',
    name: 'Family from Dhaka (Illustrative Journey)',
    country: 'Bangladesh',
    department: 'Orthopaedics',
    quote:
      'Having one Bengali-speaking coordinator manage our pre-travel hospital estimate, visa letter checklist, and elevator-access apartment made the trip calm and predictable. We paid the hospital directly with zero hidden markups.',
    tag: 'Illustrative Case Scenario',
  },
  {
    id: 'scenario-np-cardio',
    name: 'Patient & Attendant from Kathmandu (Illustrative Journey)',
    country: 'Nepal',
    department: 'Cardiology',
    quote:
      'Before flying to Mumbai, we received the doctor-reviewed estimate and understood the hotel and transport budget separately. Knowing the exact timeline before booking flights removed a huge amount of stress.',
    tag: 'Illustrative Case Scenario',
  },
  {
    id: 'scenario-dental',
    name: 'Travelling Patient from Chattogram (Illustrative Journey)',
    country: 'Bangladesh',
    department: 'Dental',
    quote:
      'Our outpatient appointments were grouped neatly across a single week near Vile Parle, with airport pickups pre-arranged and clear paperwork provided for follow-up care back home.',
    tag: 'Illustrative Case Scenario',
  },
];

export const FAQS = [
  {
    category: 'Role & Safety',
    q: 'Are you a hospital or a medical practitioner?',
    a: 'No. Kayo Care is an independent Medical Value Travel Facilitator based in Mumbai/Thane, Maharashtra. We never diagnose conditions, prescribe medication, recommend surgery, or alter medical reports. All clinical decisions belong solely to the treating doctor and hospital.',
  },
  {
    category: 'Role & Safety',
    q: 'Do you guarantee treatment outcomes or visa approvals?',
    a: 'Never. Medical outcomes are determined by individual clinical factors and handled by the hospital. Medical visa approvals belong exclusively to the Indian immigration authorities. We assist with accurate documentation and coordination only.',
  },
  {
    category: 'Costs & Payments',
    q: 'How do payments work — do I pay you for hospital bills?',
    a: 'We strongly recommend paying the hospital directly for medical treatment and paying hotels/airlines directly wherever possible. Kayo Care invoices only its own transparent coordination fee separately to avoid hidden markups and build complete trust.',
  },
  {
    category: 'Costs & Payments',
    q: 'Are the prices shown on your website guaranteed final prices?',
    a: 'No. All price ranges on this website are indicative planning estimates only. Final treatment quotations are issued directly by the hospital after its medical team reviews your latest diagnostic reports.',
  },
  {
    category: 'Medical Visa',
    q: 'How do I get a hospital invitation letter for an Indian e-Medical Visa?',
    a: 'After you submit your enquiry with informed consent, we forward your medical reports to a suitable hospital’s international desk. Once their doctor reviews the case and accepts it for consultation/admission, the hospital issues the official invitation letter needed for your visa application on indianvisaonline.gov.in/evisa/.',
  },
  {
    category: 'Medical Visa',
    q: 'Can a family member travel with the patient?',
    a: 'Yes. Eligible nationalities can apply for e-Medical Attendant Visas alongside the patient’s e-Medical Visa (subject to current Government of India eligibility rules). We help coordinate the attendant documentation checklist too.',
  },
  {
    category: 'Privacy & Data',
    q: 'How are my medical reports protected?',
    a: 'We follow consent-first data practices aligned with India’s Digital Personal Data Protection (DPDP) Act framework and its 2025 Rules. Your medical reports are only shared with hospitals you authorise, and you can request deletion of records at any time.',
  },
  {
    category: 'Travel & Stay',
    q: 'Do you arrange Bengali or Nepali language support in Mumbai?',
    a: 'Yes. Bangladesh and Nepal are our initial focus markets, and we coordinate Bengali and Nepali non-clinical language support for hospital admission, transport, and everyday logistics.',
  },
];

export const BLOG_POSTS = [
  {
    slug: 'indian-e-medical-visa-checklist-bangladesh-nepal',
    title: 'Preparing for an Indian e-Medical Visa: A Practical Checklist',
    category: 'Medical Visa',
    readTime: '5 min read',
    date: 'December 2026',
    excerpt:
      'Step-by-step overview of documents required for e-Medical and e-Medical Attendant applications, including hospital invitation letters and common mistakes to avoid.',
    keyTakeaways: [
      'Always apply directly through the official Government of India portal (indianvisaonline.gov.in/evisa/).',
      'Wait for the official hospital invitation/admission letter before submitting your visa form.',
      'Ensure passport validity meets current Indian immigration guidelines (typically 6+ months).',
      'No facilitator can guarantee visa approval — plan flexible flight dates until granted.',
    ],
    sections: [
      {
        heading: '1. Start with medical report review, not flights',
        body: 'Before booking non-refundable airline tickets, share your recent diagnostic reports through a secure consent-backed enquiry. Once a hospital doctor reviews your file and confirms appointment/treatment feasibility, the hospital issues the official invitation letter needed for your visa application.',
      },
      {
        heading: '2. Essential documents to keep ready',
        body: 'Keep a clear digital scan of the patient passport bio page, recent passport-size photograph meeting official specifications, hospital invitation letter with treatment details, and matching passport copies for any accompanying attendants applying for e-Medical Attendant visas.',
      },
      {
        heading: '3. Verify current rules on the official portal',
        body: 'Eligibility, fees, and entry rules vary by nationality and can be updated by Indian authorities. Always double-check final instructions on the official Indian e-Visa portal prior to submission.',
      },
    ],
  },
  {
    slug: 'why-direct-hospital-billing-protects-international-patients',
    title: 'Why Direct Hospital Billing Matters in Medical Travel',
    category: 'Pricing & Trust',
    readTime: '4 min read',
    date: 'December 2026',
    excerpt:
      'Understanding the difference between transparent coordination fees and opaque bundled markups — and how patients can verify every rupee spent.',
    keyTakeaways: [
      'Pay the hospital directly for inpatient procedures and diagnostics wherever possible.',
      'Ask for a written itemised hospital estimate before travelling.',
      'Separate accommodation, flights, and facilitator fees into clear line items.',
    ],
    sections: [
      {
        heading: 'Transparency starts with separate invoices',
        body: 'In an ethical medical value travel model, your medical bill belongs to the hospital. Paying hospitals and travel suppliers directly ensures you always receive official receipts and prevents hidden percentage markups.',
      },
      {
        heading: 'How an indicative ₹2,00,000 budget actually breaks down',
        body: 'In our illustrative Mumbai example, ₹1,20,000 covers hospital treatment, ₹30,000 covers hotel stay, ₹25,000 covers flights, ₹10,000 covers local transport, ₹5,000 covers translation, and ₹10,000 is the facilitator’s separate coordination fee.',
      },
    ],
  },
  {
    slug: 'preparing-medical-reports-before-flying-to-india',
    title: 'Which Medical Reports Should You Organise Before Travelling?',
    category: 'Patient Preparation',
    readTime: '4 min read',
    date: 'December 2026',
    excerpt:
      'A clear department-by-department list for Orthopaedics, Cardiology, Dental, and General Specialist enquiries to speed up hospital review.',
    keyTakeaways: [
      'Group reports chronologically in clear PDF or high-resolution image scans.',
      'Include your full list of active medications and allergies.',
      'Send English summaries where available (or flag translation needs upfront).',
    ],
    sections: [
      {
        heading: 'Orthopaedics & Spine',
        body: 'Recent X-rays, MRI/CT reports (within 6 months), and prior surgical discharge notes allow orthopaedic departments to give a much more realistic planning estimate before you travel.',
      },
      {
        heading: 'Cardiology',
        body: 'Keep your latest ECG, 2D Echocardiogram, blood panel, and coronary angiography reports ready. Always bring original hard copies and CDs/digital files when travelling.',
      },
      {
        heading: 'Dental & Outpatient Consultations',
        body: 'A panoramic OPG X-ray and clear summary of prior procedures help dental specialists map out appointment windows during shorter trips.',
      },
    ],
  },
  {
    slug: 'choosing-accommodation-near-mumbai-hospitals',
    title: 'Choosing Recovery-Friendly Accommodation in Mumbai & Navi Mumbai',
    category: 'Travel & Stay',
    readTime: '5 min read',
    date: 'November 2026',
    excerpt:
      'Why proximity to the hospital, elevator access, and kitchenettes often matter more than luxury amenities during medical recovery.',
    keyTakeaways: [
      'Mumbai traffic makes staying within 15–25 minutes of your hospital a major comfort factor.',
      'Serviced apartments with kitchens help attendants prepare familiar, low-spice meals.',
      'Confirm elevator dimensions and bathroom grab-bars for orthopaedic patients.',
    ],
    sections: [
      {
        heading: 'Prioritise commute time over distance on a map',
        body: 'A hospital 5 km away in Mumbai can take 20–45 minutes depending on the time of day. Choosing stays in Vile Parle, Andheri West, Mulund, or Belapur aligned with your hospital dramatically reduces fatigue for follow-up visits.',
      },
    ],
  },
  {
    slug: 'what-nabh-mvtf-empanelment-means-for-patients',
    title: 'What NABH MVTF Empanelment Means for Medical Travellers',
    category: 'Safety & Standards',
    readTime: '4 min read',
    date: 'November 2026',
    excerpt:
      'An introduction to India’s national accreditation framework for Medical Value Travel Facilitators and why compliance standards build confidence.',
    keyTakeaways: [
      'NABH runs a dedicated MVTF empanelment programme for facilitators.',
      'It evaluates patient privacy, organisational policies, ethics, and operational transparency.',
      'Kayo Care aligns its workflows with MVTF standards from day one as it prepares for empanelment.',
    ],
    sections: [
      {
        heading: 'Why facilitator standards matter',
        body: 'While hospitals are accredited for clinical care, facilitators handle sensitive records, estimates, and patient logistics. Building privacy controls, grievance procedures, and clear written agreements right from launch protects patients and prepares Kayo Care for formal NABH MVTF empanelment.',
      },
    ],
  },
  {
    slug: 'protecting-your-medical-privacy-dpdp-act',
    title: 'How Consent-First Privacy Protects Your Medical Records',
    category: 'Safety & Standards',
    readTime: '3 min read',
    date: 'November 2026',
    excerpt:
      'How India’s Digital Personal Data Protection (DPDP) Act framework shapes responsible medical report sharing between patients and hospitals.',
    keyTakeaways: [
      'No medical file should ever be forwarded without explicit patient authorisation.',
      'Only share necessary clinical documents with hospitals you approve.',
      'Understand your right to withdraw consent or request deletion of stored records.',
    ],
    sections: [
      {
        heading: 'Your data, your authorisation',
        body: 'Kayo Care is structured around consent-first data practices. Every enquiry captures explicit permission before sharing reports with prospective hospital international desks, keeping your health records strictly confidential.',
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Patient Contacts Kayo Care',
    desc: 'Reach us via website form, WhatsApp Business, email, or an authorised local referral partner.',
  },
  {
    step: '02',
    title: 'Consent & Medical Info Collection',
    desc: 'With your informed consent, share recent diagnostic reports and treatment requirements securely.',
  },
  {
    step: '03',
    title: 'Hospital Case Review',
    desc: 'We forward records to appropriate hospital international desks for doctor-reviewed opinions and estimates.',
  },
  {
    step: '04',
    title: 'Transparent Treatment Planning',
    desc: 'Review itemised planning estimates clearly separating hospital charges, travel, stay, and coordination fee.',
  },
  {
    step: '05',
    title: 'Visa & Travel Arrangements',
    desc: 'We assist with hospital invitation letter requests, e-Medical Visa checklist, flights, hotels, transfers, and interpreters.',
  },
  {
    step: '06',
    title: 'Treatment Coordination in India',
    desc: 'One dedicated coordinator manages airport pickup, appointments, admission logistics, and non-clinical support.',
  },
  {
    step: '07',
    title: 'Discharge & Aftercare Follow-up',
    desc: 'Smooth discharge summary collection, return airport transfer, and scheduled follow-up communication.',
  },
];

export const LAUNCH_ROADMAP = [
  { year: 'Year 1', title: 'Mumbai Foundation', desc: 'Establish lean Maharashtra operations, initial hospital agreements, and NABH MVTF preparation.' },
  { year: 'Year 2', title: 'Regional Focus', desc: 'Deepen Bengali & Nepali support corridors across Bangladesh and Nepal.' },
  { year: 'Year 3', title: 'Partner Network', desc: 'Develop verified overseas referral agencies and corporate/insurance links.' },
  { year: 'Year 4', title: 'Multi-City India', desc: 'Expand hospital partnerships beyond Mumbai to Delhi, Chennai, Hyderabad, and Bengaluru.' },
  { year: 'Year 5', title: 'Integrated Platform', desc: 'Full patient dashboard for comparing hospital-approved estimates, stays, and appointments.' },
];
