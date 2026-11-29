import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  CheckCircle2,
  LoaderCircle,
  Mail,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  Container,
  FormField,
  SectionHeading,
  SelectField,
} from '../components/ui'

const phone = z.string().min(8, 'Enter a valid mobile number')
const email = z.string().email('Enter a valid email')
const required = z.string().min(1, 'This field is required')

const schemas = {
  doctor: z.object({
    name: required,
    phone,
    email,
    qualification: required,
    specialty: required,
    experience: required,
    city: required,
    preferredLocation: required,
    noticePeriod: required,
    cvAvailable: required,
    currentSalary: z.string().optional(),
    expectedSalary: z.string().optional(),
    message: z.string().max(1500).optional(),
    website: z.string().optional(),
  }),
  hospital: z.object({
    name: required,
    phone,
    email,
    hospitalName: required,
    city: required,
    specialty: required,
    doctorCount: z.coerce.number().min(1, 'Enter at least 1'),
    role: required,
    joiningDate: required,
    salaryRange: required,
    accommodation: required,
    revenueShare: required,
    food: required,
    website: z.string().optional(),
  }),
  property: z.object({
    name: required,
    phone,
    email,
    intent: required,
    propertyType: required,
    city: required,
    media: required,
    bedCapacity: z.string().optional(),
    builtArea: z.string().optional(),
    floors: z.string().optional(),
    construction: z.string().optional(),
    equipment: z.string().optional(),
    departments: z.string().optional(),
    revenue: z.string().optional(),
    expectedValue: z.string().optional(),
    empanelments: z.string().optional(),
    website: z.string().optional(),
  }),
  equipment: z.object({
    name: required,
    phone,
    email,
    side: required,
    category: required,
    equipmentName: required,
    condition: required,
    quantity: z.coerce.number().min(1, 'Enter a quantity'),
    city: required,
    priceRange: required,
    details: z.string().max(1500).optional(),
    website: z.string().optional(),
  }),
}

const tabs = [
  ['doctor', 'For Doctors'],
  ['hospital', 'Hospital Hiring'],
  ['property', 'Sell / Lease Hospital'],
  ['equipment', 'Equipment & Other'],
]

const Field = ({ label, name, register, errors, type = 'text', ...props }) => (
  <FormField label={label} type={type} error={errors[name]} {...register(name)} {...props} />
)

const Select = ({ label, name, register, errors, children }) => (
  <SelectField label={label} error={errors[name]} {...register(name)}>
    {children}
  </SelectField>
)

function formatWhatsAppMessage(type, values) {
  const label = tabs.find((t) => t[0] === type)?.[1] || 'Healthcare Enquiry'
  const lines = Object.entries(values)
    .filter(([k, v]) => k !== 'website' && v !== undefined && String(v).trim() !== '')
    .map(([k, v]) => `${k}: ${v}`)
  return `Hello Medital Placement (${label}),\n${lines.join('\n')}`
}

function EnquiryForm({ type, prefillJob }) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schemas[type]),
    defaultValues:
      type === 'doctor' && prefillJob
        ? { message: `Enquiring regarding opportunity reference: ${prefillJob}` }
        : undefined,
  })
  const [status, setStatus] = useState(null)

  const submit = async (values) => {
    setStatus(null)
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, type }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        if (response.status === 404 || response.status === 405 || response.status === 503) {
          throw new Error('STATIC_FALLBACK')
        }
        throw new Error(data.error || 'We could not send your enquiry.')
      }
      setStatus({ ok: true })
    } catch (error) {
      if (error.message === 'STATIC_FALLBACK' || error instanceof TypeError) {
        const current = getValues()
        const msg = formatWhatsAppMessage(type, current)
        setStatus({
          fallback: true,
          waUrl: `https://wa.me/919166660755?text=${encodeURIComponent(msg)}`,
          mailUrl: `mailto:meditalplacement@gmail.com?subject=${encodeURIComponent(
            `Medital Placement: ${tabs.find((t) => t[0] === type)?.[1]}`
          )}&body=${encodeURIComponent(msg)}`,
        })
      } else {
        const current = getValues()
        const msg = formatWhatsAppMessage(type, current)
        setStatus({
          ok: false,
          message: error.message || 'We could not send your enquiry.',
          waUrl: `https://wa.me/919166660755?text=${encodeURIComponent(msg)}`,
        })
      }
    }
  }

  if (status?.ok) {
    return (
      <div className="py-12 text-center">
        <CheckCircle2 size={42} className="mx-auto text-clinical" />
        <h3 className="mt-4 text-2xl text-clinical-dark">Your enquiry has been sent.</h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          Thank you. A Medital Placement specialist will review your details and contact you
          shortly.
        </p>
      </div>
    )
  }

  if (status?.fallback) {
    return (
      <div className="rounded-2xl border border-warm-amber/40 bg-warm-sand p-7 text-center">
        <CheckCircle2 size={38} className="mx-auto text-clinical" />
        <h3 className="mt-4 text-2xl text-clinical-dark">
          Your details are ready to send directly
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          Choose WhatsApp or email below to deliver your filled enquiry straight to the Medital
          Placement advisory desk.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={status.waUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} />
            Send via WhatsApp
          </Button>
          <Button href={status.mailUrl} variant="outline">
            <Mail size={16} />
            Send via Email
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-5" noValidate>
      <input
        aria-hidden="true"
        tabIndex="-1"
        autoComplete="off"
        className="absolute left-[-9999px]"
        {...register('website')}
      />

      {type === 'doctor' && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" register={register} errors={errors} />
            <Field label="Mobile number" name="phone" type="tel" register={register} errors={errors} />
            <Field label="Email" name="email" type="email" register={register} errors={errors} />
            <Field
              label="Qualification"
              name="qualification"
              placeholder="e.g. MD / MS / DM / DNB"
              register={register}
              errors={errors}
            />
            <Field label="Specialty" name="specialty" register={register} errors={errors} />
            <Field
              label="Experience"
              name="experience"
              placeholder="e.g. 5 years"
              register={register}
              errors={errors}
            />
            <Field label="Current city" name="city" register={register} errors={errors} />
            <Field
              label="Preferred location"
              name="preferredLocation"
              register={register}
              errors={errors}
            />
            <Field label="Current salary" name="currentSalary" register={register} errors={errors} />
            <Field label="Expected salary" name="expectedSalary" register={register} errors={errors} />
            <Field label="Notice period" name="noticePeriod" register={register} errors={errors} />
            <Select label="CV available" name="cvAvailable" register={register} errors={errors}>
              <option value="">Choose an option</option>
              <option>Yes</option>
              <option>No</option>
            </Select>
          </div>
          <label className="block text-sm font-semibold text-ink">
            <span className="mb-2 block">Additional message</span>
            <textarea className="field min-h-28" {...register('message')} />
          </label>
        </>
      )}

      {type === 'hospital' && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Hospital name" name="hospitalName" register={register} errors={errors} />
          <Field label="City" name="city" register={register} errors={errors} />
          <Field label="Specialty needed" name="specialty" register={register} errors={errors} />
          <Field
            label="Doctors required"
            name="doctorCount"
            type="number"
            min="1"
            register={register}
            errors={errors}
          />
          <Field label="Role" name="role" register={register} errors={errors} />
          <Field
            label="Joining date"
            name="joiningDate"
            type="date"
            register={register}
            errors={errors}
          />
          <Field label="Salary range" name="salaryRange" register={register} errors={errors} />
          <Select label="Accommodation" name="accommodation" register={register} errors={errors}>
            <option value="">Choose</option>
            <option>Yes</option>
            <option>No</option>
            <option>To discuss</option>
          </Select>
          <Select label="Revenue share" name="revenueShare" register={register} errors={errors}>
            <option value="">Choose</option>
            <option>Yes</option>
            <option>No</option>
            <option>To discuss</option>
          </Select>
          <Select label="Food" name="food" register={register} errors={errors}>
            <option value="">Choose</option>
            <option>Yes</option>
            <option>No</option>
            <option>To discuss</option>
          </Select>
          <Field label="Contact name" name="name" register={register} errors={errors} />
          <Field label="Mobile number" name="phone" type="tel" register={register} errors={errors} />
          <Field label="Work email" name="email" type="email" register={register} errors={errors} />
        </div>
      )}

      {type === 'property' && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Select label="Lease or sale" name="intent" register={register} errors={errors}>
            <option value="">Choose</option>
            <option>Lease</option>
            <option>Sale</option>
            <option>Both</option>
          </Select>
          <Field label="Property type" name="propertyType" register={register} errors={errors} />
          <Field label="City" name="city" register={register} errors={errors} />
          <Field label="Bed capacity" name="bedCapacity" register={register} errors={errors} />
          <Field label="Built-up area" name="builtArea" register={register} errors={errors} />
          <Field label="Floors" name="floors" register={register} errors={errors} />
          <Field label="Construction details" name="construction" register={register} errors={errors} />
          <Field label="Equipment" name="equipment" register={register} errors={errors} />
          <Field label="Departments" name="departments" register={register} errors={errors} />
          <Field label="Revenue" name="revenue" register={register} errors={errors} />
          <Field label="Expected value" name="expectedValue" register={register} errors={errors} />
          <Field label="Empanelments" name="empanelments" register={register} errors={errors} />
          <Select label="Photos / video availability" name="media" register={register} errors={errors}>
            <option value="">Choose</option>
            <option>Not available</option>
            <option>Photos available</option>
            <option>Video available</option>
            <option>Both available</option>
          </Select>
          <Field label="Your name" name="name" register={register} errors={errors} />
          <Field label="Phone number" name="phone" type="tel" register={register} errors={errors} />
          <Field label="Email" name="email" type="email" register={register} errors={errors} />
        </div>
      )}

      {type === 'equipment' && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Select label="I am a" name="side" register={register} errors={errors}>
              <option value="">Choose buyer or seller</option>
              <option>Buyer</option>
              <option>Seller</option>
            </Select>
            <Field label="Equipment category" name="category" register={register} errors={errors} />
            <Field label="Equipment name" name="equipmentName" register={register} errors={errors} />
            <Select label="Condition" name="condition" register={register} errors={errors}>
              <option value="">Choose</option>
              <option>New</option>
              <option>Refurbished</option>
            </Select>
            <Field
              label="Quantity"
              name="quantity"
              type="number"
              min="1"
              register={register}
              errors={errors}
            />
            <Field label="City" name="city" register={register} errors={errors} />
            <Field label="Price range" name="priceRange" register={register} errors={errors} />
            <Field label="Your name" name="name" register={register} errors={errors} />
            <Field label="Phone number" name="phone" type="tel" register={register} errors={errors} />
            <Field label="Email" name="email" type="email" register={register} errors={errors} />
          </div>
          <label className="block text-sm font-semibold text-ink">
            <span className="mb-2 block">Additional details</span>
            <textarea className="field min-h-28" {...register('details')} />
          </label>
        </>
      )}

      {status && !status.ok && !status.fallback && (
        <div
          role="alert"
          className="rounded-xl border-l-4 border-red-700 bg-red-50 p-4 text-sm text-red-800"
        >
          <p>{status.message}</p>
          {status.waUrl && (
            <a
              href={status.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-bold text-clinical underline"
            >
              Or send directly via WhatsApp →
            </a>
          )}
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="animate-spin" size={17} />
            Sending enquiry…
          </>
        ) : (
          'Send enquiry'
        )}
      </Button>

      <p className="flex items-center gap-2 text-xs leading-5 text-muted">
        <ShieldCheck size={14} className="shrink-0 text-medical-teal" />
        We use these details strictly to respond confidentially to your enquiry.
      </p>
    </form>
  )
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const initialTab = searchParams.get('tab')
  const prefillJob = searchParams.get('job')
  const [type, setType] = useState(
    tabs.some(([id]) => id === initialTab) ? initialTab : 'doctor'
  )

  useEffect(() => {
    if (initialTab && tabs.some(([id]) => id === initialTab)) {
      setType(initialTab)
    }
  }, [initialTab])

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-14 sm:py-20">
        <Container>
          <Badge variant="teal">Contact Medital Placement</Badge>
          <SectionHeading
            eyebrow="Direct Healthcare Advisory Desk"
            title="Start the right healthcare conversation."
            copy="Choose the category that fits your requirement—doctor career placement, hospital hiring, hospital lease/sale or medical equipment—or call our founders directly."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Card className="flex items-start gap-3.5 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-clinical">
                <PhoneCall size={18} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Jagvijay</p>
                <a
                  href="tel:+919166660755"
                  className="mt-1 block text-base font-bold text-clinical-dark hover:text-clinical"
                >
                  +91 91666 60755
                </a>
              </div>
            </Card>

            <Card className="flex items-start gap-3.5 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-clinical">
                <PhoneCall size={18} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Sahil Ahmad</p>
                <a
                  href="tel:+918423522325"
                  className="mt-1 block text-base font-bold text-clinical-dark hover:text-clinical"
                >
                  +91 84235 22325
                </a>
              </div>
            </Card>

            <Card className="flex items-start gap-3.5 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-clinical">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Email Desk</p>
                <a
                  href="mailto:meditalplacement@gmail.com"
                  className="mt-1 block break-all text-sm font-bold text-clinical-dark hover:text-clinical sm:text-base"
                >
                  meditalplacement@gmail.com
                </a>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.34fr_1fr]">
            <div
              role="tablist"
              aria-label="Enquiry types"
              className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2.5 lg:overflow-visible lg:pb-0"
            >
              {tabs.map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  id={`${id}-tab`}
                  aria-controls={`${id}-panel`}
                  aria-selected={type === id}
                  onClick={() => setType(id)}
                  className={`shrink-0 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition lg:block lg:w-full ${
                    type === id
                      ? 'border-clinical bg-clinical text-white shadow-sm'
                      : 'border-line bg-white text-clinical-dark hover:border-clinical/40 hover:bg-mist'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <Card className="overflow-hidden p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={type}
                  id={`${type}-panel`}
                  role="tabpanel"
                  aria-labelledby={`${type}-tab`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-2xl text-clinical-dark sm:text-3xl">
                    {tabs.find((x) => x[0] === type)[1]}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Share your details confidentially with the Medital Placement team.
                  </p>
                  <div className="mt-7">
                    <EnquiryForm type={type} prefillJob={prefillJob} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </Card>
          </div>
        </Container>
      </section>
    </>
  )
}
