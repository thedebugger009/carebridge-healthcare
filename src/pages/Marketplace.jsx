import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Building2,
  CheckCircle2,
  Circle,
  LoaderCircle,
  MessageCircle,
  MonitorCog,
  ShieldCheck,
  Upload,
} from 'lucide-react'
import { submitEnquiry } from '../lib/enquiry'
import {
  Badge,
  Button,
  Card,
  Container,
  FormField,
  SectionHeading,
  SelectField,
} from '../components/ui'

const hospitalSchema = z
  .object({
    intent: z.string().min(1, 'Choose lease or sale'),
    city: z.string().min(2, 'Enter a city'),
    name: z.string().min(2, 'Enter your name'),
    email: z.string().email('Enter a valid email'),
    phone: z.string().min(8, 'Enter a valid phone number'),
  })
  .passthrough()

const equipmentSchema = z
  .object({
    side: z.string().min(1, 'Choose buyer or seller'),
    category: z.string().min(1, 'Choose a category'),
    name: z.string().min(2, 'Enter equipment name'),
    condition: z.string().min(1, 'Choose condition'),
    city: z.string().min(2, 'Enter a city'),
    contact: z.string().min(2, 'Enter your name'),
    email: z.string().email('Enter a valid email'),
  })
  .passthrough()

const Section = ({ title, children, optional = true }) => (
  <fieldset className="border-t border-line pt-7">
    <legend className="pr-2 font-serif text-xl text-clinical-dark">
      {title}{' '}
      {optional && (
        <span className="ml-1 font-sans text-[11px] font-bold uppercase tracking-wider text-muted">
          Optional
        </span>
      )}
    </legend>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
  </fieldset>
)

export function HospitalLeaseSale() {
  const [submitState, setSubmitState] = useState(null)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(hospitalSchema),
    defaultValues: { intent: '', propertyType: 'Hospital building' },
  })

  const values = watch()
  const checks = [
    ['Property basics', values.propertyType && values.city],
    ['Capacity & layout', values.beds || values.builtArea || values.floors],
    ['Clinical facilities', values.ot || values.icu || values.wards || values.departments],
    ['Commercial details', values.patientLoad || values.value],
    ['Media & empanelments', values.media || values.empanelments],
    ['Contact details', values.name && values.email && values.phone],
  ]
  const complete = checks.filter(([, ok]) => ok).length

  const onSubmit = async (v) => {
    setSubmitState(null)
    const intentMap = {
      'Lease a hospital': 'Lease',
      'Sell a hospital': 'Sale',
      'Explore both options': 'Both',
    }
    const result = await submitEnquiry('property', {
      name: v.name,
      phone: v.phone,
      email: v.email,
      organisation: v.organisation || '',
      intent: intentMap[v.intent] || v.intent || 'Both',
      propertyType: v.propertyType || 'Hospital building',
      city: v.city,
      area: v.area || '',
      bedCapacity: v.beds || '',
      builtArea: v.builtArea || '',
      floors: v.floors || '',
      construction: v.construction || '',
      ot: v.ot || '',
      icu: v.icu || '',
      wards: v.wards || '',
      equipment: v.equipment || '',
      departments: v.departments || '',
      revenue: v.patientLoad || '',
      expectedValue: v.value || '',
      empanelments: v.empanelments || '',
      media: v.media || 'Not available',
      website: v.website,
    })
    if (result.status === 'ok') {
      setSubmitState({ ok: true })
    } else if (result.status === 'error') {
      setSubmitState({ error: result.message, waUrl: result.waUrl })
    } else {
      setSubmitState({ fallback: true, waUrl: result.waUrl, mailUrl: result.mailUrl })
    }
  }

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge variant="teal">Hospital Lease &amp; Sale</Badge>
            <h1 className="mt-5 text-3xl leading-tight text-clinical-dark sm:text-5xl">
              Confidential guidance for your healthcare property.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              For hospital owners, promoters, operators and healthcare investors considering a
              discreet lease, management partnership or sale. Share only what is comfortable; our
              advisory desk guides every step confidentially.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-clinical">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-medical-teal" />
                100% Confidential Introductions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 size={15} className="text-warm-amber" />
                Hospitals · Clinics · Diagnostic Centres
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-mist shadow-elevated">
            <img
              className="h-64 w-full object-cover sm:h-80"
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85"
              alt="Modern multispecialty hospital facility"
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.38fr]">
          <div>
            <SectionHeading
              eyebrow="Confidential Listing Enquiry"
              title="Describe the hospital opportunity at your pace."
              copy="Fields marked optional add helpful clinical context, though only the intention and contact details are required to start a conversation."
            />

            {submitState?.ok ? (
              <Card className="mt-8 p-10 text-center">
                <CheckCircle2 className="mx-auto text-clinical" size={38} />
                <h2 className="mt-4 text-2xl text-clinical-dark">
                  Your confidential enquiry has been sent.
                </h2>
                <p className="mt-3 text-sm text-muted">
                  A Medital Placement advisory partner will review the details and contact you
                  discreetly.
                </p>
              </Card>
            ) : submitState?.fallback ? (
              <Card className="mt-8 border-warm-amber/40 bg-warm-sand p-8 text-center">
                <CheckCircle2 className="mx-auto text-clinical" size={36} />
                <h2 className="mt-4 text-2xl text-clinical-dark">
                  Ready to share confidentially with our desk
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Click below to send your property enquiry directly via WhatsApp or email.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button href={submitState.waUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} />
                    Send via WhatsApp
                  </Button>
                  <Button
                    href={submitState.mailUrl || 'mailto:meditalplacement@gmail.com?subject=Confidential%20Hospital%20Lease%20%2F%20Sale%20Enquiry'}
                    variant="outline"
                  >
                    Email meditalplacement@gmail.com
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="mt-8 p-6 sm:p-8">
                <form className="grid gap-8" onSubmit={handleSubmit(onSubmit)} noValidate>
                  <input
                    aria-hidden="true"
                    tabIndex="-1"
                    autoComplete="off"
                    className="absolute left-[-9999px]"
                    {...register('website')}
                  />
                  <Section title="Your intention" optional={false}>
                    <SelectField label="I would like to" error={errors.intent} {...register('intent')}>
                      <option value="">Choose an option</option>
                      <option>Lease a hospital</option>
                      <option>Sell a hospital</option>
                      <option>Explore both options</option>
                    </SelectField>
                    <SelectField label="Property type" {...register('propertyType')}>
                      <option>Hospital building</option>
                      <option>Clinic / day-care centre</option>
                      <option>Diagnostic centre</option>
                      <option>Land for healthcare use</option>
                    </SelectField>
                    <FormField label="City" error={errors.city} {...register('city')} />
                    <FormField label="Area / locality" {...register('area')} />
                  </Section>

                  <Section title="Property & capacity">
                    <FormField
                      label="Hospital size / bed capacity"
                      type="number"
                      placeholder="e.g. 100 beds"
                      {...register('beds')}
                    />
                    <FormField
                      label="Built-up area"
                      placeholder="e.g. 60,000 sq ft"
                      {...register('builtArea')}
                    />
                    <FormField label="Number of floors" type="number" {...register('floors')} />
                    <FormField
                      label="Construction details"
                      placeholder="Year built / current stage"
                      {...register('construction')}
                    />
                  </Section>

                  <Section title="Clinical facilities">
                    <FormField
                      label="Operation theatres"
                      placeholder="e.g. 3 modular OTs"
                      {...register('ot')}
                    />
                    <FormField label="ICU beds" type="number" {...register('icu')} />
                    <FormField
                      label="Wards and rooms"
                      placeholder="e.g. 8 wards, 25 private rooms"
                      {...register('wards')}
                    />
                    <FormField
                      label="Departments, OPD & IPD"
                      placeholder="Key services and volumes"
                      {...register('departments')}
                    />
                    <label className="block text-sm font-semibold text-ink sm:col-span-2">
                      <span className="mb-2 block">Notable medical equipment</span>
                      <textarea className="field min-h-24" {...register('equipment')} />
                    </label>
                  </Section>

                  <Section title="Commercial & documentation">
                    <FormField
                      label="Patient load or monthly revenue"
                      placeholder="Optional indication"
                      {...register('patientLoad')}
                    />
                    <FormField
                      label="Expected lease or sale value"
                      placeholder="Optional indication"
                      {...register('value')}
                    />
                    <SelectField label="Photos or video available" {...register('media')}>
                      <option value="">Not specified</option>
                      <option>Photos available</option>
                      <option>Video available</option>
                      <option>Both available</option>
                    </SelectField>
                    <FormField
                      label="Empanelments"
                      placeholder="TPA, insurer, government schemes"
                      {...register('empanelments')}
                    />
                  </Section>

                  <Section title="Contact details" optional={false}>
                    <FormField label="Your name" error={errors.name} {...register('name')} />
                    <FormField label="Organisation" {...register('organisation')} />
                    <FormField label="Email" type="email" error={errors.email} {...register('email')} />
                    <FormField label="Phone" type="tel" error={errors.phone} {...register('phone')} />
                  </Section>

                  {submitState?.error && (
                    <div role="alert" className="rounded-xl border-l-4 border-red-700 bg-red-50 p-4 text-sm text-red-800">
                      {submitState.error}
                    </div>
                  )}

                  <Button type="submit" disabled={isSubmitting} className="justify-self-start">
                    {isSubmitting ? (
                      <>
                        <LoaderCircle size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send confidential enquiry'
                    )}
                  </Button>
                </form>
              </Card>
            )}
          </div>

          <aside className="lg:pt-20">
            <Card className="sticky top-28 bg-mist/70 p-6">
              <p className="text-sm font-bold text-clinical-dark">Listing completeness</p>
              <p className="mt-1 text-sm text-muted">
                {complete} of {checks.length} sections filled
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-warm-amber transition-all duration-300"
                  style={{ width: `${(complete / checks.length) * 100}%` }}
                />
              </div>
              <ul className="mt-6 space-y-3">
                {checks.map(([label, ok]) => (
                  <li key={label} className="flex items-center gap-2.5 text-sm text-ink">
                    <span className={ok ? 'text-clinical' : 'text-[#9BB0BE]'}>
                      {ok ? <CheckCircle2 size={17} /> : <Circle size={17} />}
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-5 text-xs leading-5 text-muted">
                You may submit with only intention and contact details. Additional context helps
                our advisory desk prepare relevant buyer or operator matches faster.
              </p>
            </Card>
          </aside>
        </Container>
      </section>
    </>
  )
}

export function MedicalEquipment() {
  const [submitState, setSubmitState] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(equipmentSchema) })

  const onSubmit = async (v) => {
    setSubmitState(null)
    const result = await submitEnquiry('equipment', {
      name: v.contact,
      phone: v.phone || 'Not provided',
      email: v.email,
      side: v.side,
      category: v.category,
      equipmentName: v.name,
      model: v.model || '',
      condition: v.condition,
      quantity: Number(v.quantity) || 1,
      city: v.city,
      priceRange: v.price || 'To discuss',
      details: v.notes || '',
      website: v.website,
    })
    if (result.status === 'ok') {
      setSubmitState({ ok: true })
    } else if (result.status === 'error') {
      setSubmitState({ error: result.message, waUrl: result.waUrl })
    } else {
      setSubmitState({ fallback: true, waUrl: result.waUrl, mailUrl: result.mailUrl })
    }
  }

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge variant="teal">Medical Equipment Desk</Badge>
            <h1 className="mt-5 text-3xl leading-tight text-clinical-dark sm:text-5xl">
              Buy or sell medical equipment with clinical clarity.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
              For hospitals, diagnostic centres and clinics looking to procure or divest imaging,
              ICU, operation theatre and laboratory equipment reliably.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-clinical">
              <span className="inline-flex items-center gap-1.5">
                <MonitorCog size={15} className="text-medical-teal" />
                Imaging · Modular OT · ICU · Lab
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-mist shadow-elevated">
            <img
              className="h-64 w-full object-cover sm:h-80"
              src="https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1000&q=85"
              alt="Modern medical equipment inside a clinical suite"
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Equipment Enquiry"
              title="Share your specification or surplus inventory."
              copy="Tell us whether you are buying or selling, the equipment category and city. Our team connects verified clinical buyers and sellers directly."
            />

            <Card className="mt-8 bg-mist/80 p-6">
              <p className="text-sm font-bold text-clinical-dark">Categories we cover</p>
              <ul className="mt-4 grid gap-2.5 text-sm text-ink sm:grid-cols-2">
                {[
                  'CT, MRI, X-Ray & Ultrasound',
                  'Modular OT & Anaesthesia',
                  'ICU Ventilators & Monitors',
                  'Pathology & Lab Analysers',
                  'Dialysis & Cath Lab Systems',
                  'Hospital Furniture & Beds',
                ].map((cat) => (
                  <li key={cat} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="shrink-0 text-clinical" />
                    <span>{cat}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="p-6 sm:p-8">
            {submitState?.ok ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto text-clinical" size={38} />
                <h2 className="mt-4 text-2xl text-clinical-dark">
                  Thank you for your equipment enquiry.
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Our Medital Placement equipment desk will review your specification and reach out.
                </p>
              </div>
            ) : submitState?.fallback ? (
              <div className="rounded-xl border border-warm-amber/40 bg-warm-sand p-7 text-center">
                <CheckCircle2 className="mx-auto text-clinical" size={34} />
                <h2 className="mt-3 text-2xl text-clinical-dark">
                  Send your equipment brief directly
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Connect immediately with our equipment desk via WhatsApp or email.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button href={submitState.waUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} />
                    Send via WhatsApp
                  </Button>
                  <Button
                    href={submitState.mailUrl || 'mailto:meditalplacement@gmail.com?subject=Medical%20Equipment%20Enquiry'}
                    variant="outline"
                  >
                    Email meditalplacement@gmail.com
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
                <input
                  aria-hidden="true"
                  tabIndex="-1"
                  autoComplete="off"
                  className="absolute left-[-9999px]"
                  {...register('website')}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <SelectField label="I am a" error={errors.side} {...register('side')}>
                    <option value="">Choose buyer or seller</option>
                    <option>Buyer</option>
                    <option>Seller</option>
                  </SelectField>
                  <SelectField
                    label="Equipment category"
                    error={errors.category}
                    {...register('category')}
                  >
                    <option value="">Choose a category</option>
                    <option>Imaging</option>
                    <option>Operation theatre</option>
                    <option>ICU &amp; critical care</option>
                    <option>Laboratory</option>
                    <option>Patient monitoring</option>
                    <option>Other</option>
                  </SelectField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Equipment name" error={errors.name} {...register('name')} />
                  <FormField label="Brand and model" {...register('model')} />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <SelectField label="Condition" error={errors.condition} {...register('condition')}>
                    <option value="">Choose condition</option>
                    <option>New</option>
                    <option>Refurbished</option>
                  </SelectField>
                  <FormField label="Quantity" type="number" min="1" {...register('quantity')} />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="City" error={errors.city} {...register('city')} />
                  <FormField
                    label="Budget or expected selling price"
                    {...register('price')}
                  />
                </div>

                <div className="rounded-xl border border-dashed border-clinical/30 bg-mist/60 p-4 text-xs leading-5 text-muted">
                  <Upload size={18} className="mb-1.5 text-clinical" />
                  Need to share photos or specification sheets? You can send them directly via
                  WhatsApp or email right after submitting.
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Your name" error={errors.contact} {...register('contact')} />
                  <FormField label="Phone number" type="tel" {...register('phone')} />
                  <div className="sm:col-span-2">
                    <FormField label="Email" type="email" error={errors.email} {...register('email')} />
                  </div>
                </div>

                <label className="block text-sm font-semibold text-ink">
                  <span className="mb-2 block">Additional notes</span>
                  <textarea className="field min-h-24" {...register('notes')} />
                </label>

                {submitState?.error && (
                  <div role="alert" className="rounded-xl border-l-4 border-red-700 bg-red-50 p-4 text-sm text-red-800">
                    {submitState.error}
                  </div>
                )}

                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send equipment enquiry'}
                </Button>
              </form>
            )}
          </Card>
        </Container>
      </section>
    </>
  )
}
