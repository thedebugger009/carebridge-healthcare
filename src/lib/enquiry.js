const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
const COOLDOWN_MS = 60_000
const RECENT_KEY = 'medital_last_enquiry'

const TYPE_META = {
  doctor: {
    label: 'Doctor Career Enquiry',
    badge: 'FOR DOCTORS',
    group: 'recruitment',
  },
  hospital: {
    label: 'Hospital Hiring Mandate',
    badge: 'HOSPITAL HIRING',
    group: 'recruitment',
  },
  property: {
    label: 'Hospital Lease / Sale Enquiry',
    badge: 'LEASE & SALE',
    group: 'assets',
  },
  equipment: {
    label: 'Medical Equipment Enquiry',
    badge: 'EQUIPMENT DESK',
    group: 'assets',
  },
}

const FIELD_LABELS = {
  name: 'Full Name',
  phone: 'Mobile Number',
  email: 'Email Address',
  qualification: 'Qualification',
  specialty: 'Specialty',
  experience: 'Experience',
  city: 'City',
  preferredLocation: 'Preferred Location',
  currentSalary: 'Current Salary',
  expectedSalary: 'Expected Salary',
  noticePeriod: 'Notice Period',
  cvAvailable: 'CV Available',
  message: 'Additional Message',
  hospitalName: 'Hospital Name',
  doctorCount: 'Doctors Required',
  role: 'Role Needed',
  joiningDate: 'Expected Joining Date',
  salaryRange: 'Salary Range',
  accommodation: 'Accommodation Provided',
  revenueShare: 'Revenue Share',
  food: 'Food Facility',
  intent: 'Intention (Lease / Sale)',
  propertyType: 'Property Type',
  area: 'Area / Locality',
  bedCapacity: 'Bed Capacity',
  builtArea: 'Built-up Area',
  floors: 'Number of Floors',
  construction: 'Construction Details',
  ot: 'Operation Theatres',
  icu: 'ICU Beds',
  wards: 'Wards & Rooms',
  equipment: 'Notable Medical Equipment',
  departments: 'Departments / OPD & IPD',
  revenue: 'Patient Load / Revenue',
  expectedValue: 'Expected Value',
  empanelments: 'Empanelments',
  media: 'Photos / Video Availability',
  organisation: 'Organisation',
  side: 'Buyer / Seller',
  category: 'Equipment Category',
  equipmentName: 'Equipment Name',
  model: 'Brand & Model',
  condition: 'Condition',
  quantity: 'Quantity',
  priceRange: 'Budget / Expected Price',
  details: 'Additional Details',
}

function cleanValue(val) {
  if (val === undefined || val === null) return ''
  return String(val)
    .replace(/[<>]/g, '')
    .replace(/\r/g, '')
    .trim()
    .slice(0, 1500)
}

function buildReadableDetails(values) {
  return Object.entries(values)
    .filter(([key, val]) => key !== 'website' && key !== 'type' && cleanValue(val) !== '')
    .map(([key, val]) => {
      const label =
        FIELD_LABELS[key] ||
        key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
      return `${label}: ${cleanValue(val)}`
    })
    .join('\n')
}

function buildSummaryLine(type, v) {
  if (type === 'doctor') {
    return [v.qualification, v.specialty, v.experience, v.preferredLocation || v.city]
      .filter(Boolean)
      .join(' · ')
  }
  if (type === 'hospital') {
    return [v.hospitalName, v.specialty, v.doctorCount ? `${v.doctorCount} doctor(s)` : '', v.city]
      .filter(Boolean)
      .join(' · ')
  }
  if (type === 'property') {
    return [v.intent, v.propertyType, v.bedCapacity ? `${v.bedCapacity} beds` : '', v.city]
      .filter(Boolean)
      .join(' · ')
  }
  return [v.side, v.category, v.equipmentName, v.condition, v.city].filter(Boolean).join(' · ')
}

export function buildFallbackLinks(type, values) {
  const meta = TYPE_META[type] || { label: 'Healthcare Enquiry' }
  const details = buildReadableDetails(values)
  const text = `Hello Medital Placement (${meta.label}),\n${details}`
  return {
    waUrl: `https://wa.me/919166660755?text=${encodeURIComponent(text)}`,
    mailUrl: `mailto:meditalplacement@gmail.com?subject=${encodeURIComponent(
      `Medital Placement: ${meta.label}`
    )}&body=${encodeURIComponent(text)}`,
  }
}

const DEFAULT_EMAILJS = {
  serviceId: 'service_hojyjws',
  publicKey: 'jJjhBTEk6hKP7D1kC',
  recruitmentTemplateId: 'template_ok9xhvu',
  assetsTemplateId: 'template_tnbvrbe',
}

function getTemplateId(group) {
  const recruitmentId =
    import.meta.env.VITE_EMAILJS_TEMPLATE_RECRUITMENT?.trim() ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ADMIN?.trim() ||
    DEFAULT_EMAILJS.recruitmentTemplateId
  const assetsId =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ASSETS?.trim() ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ADMIN?.trim() ||
    DEFAULT_EMAILJS.assetsTemplateId

  return group === 'assets' ? assetsId : recruitmentId
}

async function postEmailJs({ serviceId, templateId, publicKey, templateParams }) {
  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: templateParams,
    }),
  })
  if (!response.ok) {
    const errText = await response.text().catch(() => '')
    throw new Error(errText || `EmailJS error ${response.status}`)
  }
}

function checkRateLimit(fingerprint) {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    const elapsed = Date.now() - Number(parsed.time || 0)
    if (elapsed < COOLDOWN_MS && parsed.fingerprint === fingerprint) {
      return 'We already received this enquiry a moment ago. Please wait a minute before sending again.'
    }
    if (elapsed < 12_000) {
      return 'Please wait a few seconds before sending another enquiry.'
    }
  } catch {
    return null
  }
  return null
}

function recordSubmission(fingerprint) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify({ fingerprint, time: Date.now() }))
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

/**
 * Submit any of the 4 enquiry forms safely through 2 EmailJS admin templates (no auto-reply):
 * - Template 1 (Recruitment): doctor + hospital forms
 * - Template 2 (Assets): property (lease/sale) + equipment forms
 */
export async function submitEnquiry(type, rawValues) {
  if (rawValues?.website && String(rawValues.website).trim() !== '') {
    return { status: 'ok' }
  }

  const sanitized = Object.fromEntries(
    Object.entries(rawValues || {}).map(([k, v]) => [k, cleanValue(v)])
  )
  const meta = TYPE_META[type] || {
    label: 'Healthcare Enquiry',
    badge: 'ENQUIRY',
    group: 'recruitment',
  }
  const summaryLine = buildSummaryLine(type, sanitized)
  const formattedDetails = buildReadableDetails(sanitized)
  const fingerprint = `${type}|${sanitized.email}|${summaryLine}`

  const limitMessage = checkRateLimit(fingerprint)
  if (limitMessage) {
    return { status: 'error', message: limitMessage, ...buildFallbackLinks(type, sanitized) }
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || DEFAULT_EMAILJS.serviceId
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || DEFAULT_EMAILJS.publicKey
  const templateId = getTemplateId(meta.group)

  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  if (serviceId && publicKey && templateId) {
    const templateParams = {
      enquiry_type: meta.label,
      enquiry_badge: meta.badge,
      subject_line: `[${meta.label}] ${summaryLine || sanitized.name || 'New Enquiry'}`,
      from_name: sanitized.name || 'Website Visitor',
      from_email: sanitized.email || 'no-reply@meditalplacement.com',
      from_phone: sanitized.phone || 'Not provided',
      city: sanitized.city || 'Not specified',
      summary_line: summaryLine || meta.label,
      formatted_details: formattedDetails,
      submitted_at: submittedAt,
    }

    try {
      await postEmailJs({
        serviceId,
        templateId,
        publicKey,
        templateParams,
      })

      recordSubmission(fingerprint)
      return { status: 'ok' }
    } catch {
      return { status: 'fallback', ...buildFallbackLinks(type, sanitized) }
    }
  }

  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...sanitized, type }),
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
      if (response.status === 404 || response.status === 405 || response.status === 503) {
        return { status: 'fallback', ...buildFallbackLinks(type, sanitized) }
      }
      return {
        status: 'error',
        message: data.error || 'We could not send your enquiry.',
        ...buildFallbackLinks(type, sanitized),
      }
    }
    recordSubmission(fingerprint)
    return { status: 'ok' }
  } catch {
    return { status: 'fallback', ...buildFallbackLinks(type, sanitized) }
  }
}
