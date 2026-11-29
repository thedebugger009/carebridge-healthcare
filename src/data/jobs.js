export const jobs = [
  {
    id: 'cardiology-mumbai',
    title: 'Consultant Cardiologist',
    specialty: 'Cardiology',
    location: 'Mumbai',
    hospital: 'Tertiary Heart & Care Hospital',
    experience: '5+ years',
    salary: '₹30–45 LPA',
    salaryBand: '30+',
    type: 'Full time',
    qualification: 'DM / DNB Cardiology',
    summary:
      'Join a multidisciplinary cardiac care team with dedicated cath-lab infrastructure and strong ICU support.',
  },
  {
    id: 'nursing-bengaluru',
    title: 'Nursing Superintendent',
    specialty: 'Nursing',
    location: 'Bengaluru',
    hospital: 'NABH Multispecialty City Hospital',
    experience: '8+ years',
    salary: '₹16–22 LPA',
    salaryBand: '15-30',
    type: 'Full time',
    qualification: 'M.Sc / B.Sc Nursing',
    summary:
      'Lead nursing operations, quality accreditation standards and clinical workforce development across 200+ beds.',
  },
  {
    id: 'radiology-pune',
    title: 'Radiology Technician',
    specialty: 'Radiology',
    location: 'Pune',
    hospital: 'Advanced Diagnostics & Imaging Centre',
    experience: '2–4 years',
    salary: '₹4–6 LPA',
    salaryBand: 'under-8',
    type: 'Contract',
    qualification: 'B.Sc / Diploma in Radiology',
    summary:
      'Support a high-volume CT, MRI and digital imaging service with a patient-first clinical workflow.',
  },
  {
    id: 'operations-delhi',
    title: 'Hospital Operations Manager',
    specialty: 'Operations',
    location: 'Delhi NCR',
    hospital: 'Regional Multispecialty Hospital',
    experience: '7+ years',
    salary: '₹20–28 LPA',
    salaryBand: '15-30',
    type: 'Full time',
    qualification: 'MHA / MBA Healthcare',
    summary:
      'Oversee OPD/IPD floor operations, billing turnaround and cross-department service excellence.',
  },
  {
    id: 'paediatrics-hyderabad',
    title: 'Consultant Paediatrician',
    specialty: 'Paediatrics',
    location: 'Hyderabad',
    hospital: 'Women & Children’s Specialty Hospital',
    experience: '4+ years',
    salary: '₹22–32 LPA',
    salaryBand: '30+',
    type: 'Visiting consultant',
    qualification: 'MD / DNB Paediatrics',
    summary:
      'Deliver outpatient and NICU/paediatric inpatient care alongside a collaborative clinical team.',
  },
]

export const specialties = [...new Set(jobs.map((job) => job.specialty))]
export const locations = [...new Set(jobs.map((job) => job.location))]
