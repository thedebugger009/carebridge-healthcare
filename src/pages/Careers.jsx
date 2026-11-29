import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Stethoscope,
  UsersRound,
} from 'lucide-react'
import { jobs, locations, specialties } from '../data/jobs'
import { JobCard, JobFilters } from '../components/jobs'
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

const fresh = () => ({
  query: '',
  location: '',
  specialty: '',
  experience: '',
  salary: '',
  type: '',
})

function filtered(list, f) {
  return list.filter((j) => {
    const q = `${j.title} ${j.hospital} ${j.specialty} ${j.location}`.toLowerCase()
    const years = parseInt(j.experience, 10) || 0
    return (
      (!f.query || q.includes(f.query.toLowerCase())) &&
      (!f.location || j.location === f.location) &&
      (!f.specialty || j.specialty === f.specialty) &&
      (!f.type || j.type === f.type) &&
      (!f.salary || j.salaryBand === f.salary) &&
      (!f.experience || years >= Number(f.experience))
    )
  })
}

function Listings({ doctors = false }) {
  const [filters, setFilters] = useState(fresh)
  const list = useMemo(
    () => filtered(doctors ? jobs.filter((j) => !['Operations'].includes(j.specialty)) : jobs, filters),
    [filters, doctors]
  )

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-14 sm:py-20">
        <Container>
          <Badge variant="teal">{doctors ? 'For Doctors & Specialists' : 'Healthcare Opportunities'}</Badge>
          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={doctors ? 'Clinical Careers' : 'Active Sample Mandates'}
              title={
                doctors
                  ? 'Find the right clinical opportunity across India.'
                  : 'Search verified healthcare jobs.'
              }
              copy={
                doctors
                  ? 'Explore specialist, consultant and clinical roles by specialty, city and career stage. Speak directly with our desk for unadvertised hospital openings.'
                  : 'Browse sample openings across doctors, nursing leadership, diagnostics and hospital operations.'
              }
            />
            <Button to="/contact?tab=doctor" variant="outline" className="shrink-0 self-start sm:self-end">
              Register your CV / profile
              <ArrowRight size={15} />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <JobFilters
            filters={filters}
            setFilters={setFilters}
            specialties={specialties}
            locations={locations}
          />

          <p className="mt-7 text-sm font-medium text-muted">
            Showing <strong className="text-clinical-dark">{list.length}</strong>{' '}
            {list.length === 1 ? 'opportunity' : 'opportunities'}
          </p>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {list.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {!list.length && (
            <Card className="mt-6 p-10 text-center">
              <h3 className="text-xl text-clinical-dark">No opportunities match those filters.</h3>
              <p className="mt-2 text-sm text-muted">
                Reset your filters or share your specialty preferences with our recruitment desk.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button type="button" variant="outline" onClick={() => setFilters(fresh())}>
                  Reset filters
                </Button>
                <Button to="/contact?tab=doctor">Send your profile</Button>
              </div>
            </Card>
          )}

          <Card className="mt-12 bg-clinical-dark p-7 text-white sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow !text-[#F1BE7E]">Confidential Placements</p>
                <h2 className="mt-2 text-2xl text-white sm:text-3xl">
                  Don’t see your exact specialty or preferred city?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#D3E3ED]">
                  Many senior consultant and medical director roles are filled discreetly without
                  public listings. Connect with our team to explore confidential openings.
                </p>
              </div>
              <Button to="/contact?tab=doctor" variant="amber" className="shrink-0">
                Speak to a consultant
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </>
  )
}

export const Doctors = () => <Listings doctors />
export const Jobs = () => <Listings />

const schema = z
  .object({
    name: z.string().min(2, 'Please enter your name'),
    email: z.string().email('Enter a valid email'),
    phone: z.string().min(8, 'Enter a valid phone number'),
    message: z.string().min(10, 'Tell us a little more'),
  })
  .passthrough()

export function JobDetails() {
  const { jobId } = useParams()
  const job = jobs.find((x) => x.id === jobId)
  const [submitState, setSubmitState] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  if (!job) {
    return (
      <section className="py-24 text-center">
        <Container>
          <Badge>Listing not found</Badge>
          <h1 className="mt-4 text-4xl text-clinical-dark">Opportunity not found</h1>
          <Button to="/jobs" className="mt-6">
            Browse all jobs
          </Button>
        </Container>
      </section>
    )
  }

  const onSubmit = async (values) => {
    setSubmitState(null)
    const result = await submitEnquiry('doctor', {
      name: values.name,
      email: values.email,
      phone: values.phone,
      qualification: job.qualification || 'Doctor / Specialist',
      specialty: job.specialty,
      experience: job.experience,
      city: job.location,
      preferredLocation: job.location,
      noticePeriod: 'To discuss',
      cvAvailable: 'Yes',
      message: `[Role: ${job.title} - ${job.location}] ${values.message}`,
      website: values.website,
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
    <section className="py-12 sm:py-20">
      <Container>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-bold text-clinical hover:text-medical-teal"
        >
          <ArrowLeft size={15} />
          Back to healthcare jobs
        </Link>

        <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_0.78fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="teal">{job.specialty}</Badge>
              <Badge variant="amber">{job.type}</Badge>
            </div>
            <h1 className="mt-5 text-3xl text-clinical-dark sm:text-5xl">{job.title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-base font-medium text-clinical sm:text-lg">
              <span>{job.hospital}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={16} className="text-medical-teal" />
                {job.location}
              </span>
            </p>

            <div className="mt-8 rounded-2xl border border-line bg-mist/70 p-6">
              <h2 className="text-2xl text-clinical-dark">Role overview</h2>
              <p className="mt-3 text-base leading-7 text-muted">{job.summary}</p>
              <ul className="mt-6 grid gap-3 text-sm text-ink sm:grid-cols-2">
                {[
                  `Specialty: ${job.specialty}`,
                  `Qualification: ${job.qualification || 'Relevant clinical degree'}`,
                  `Experience: ${job.experience}`,
                  `Indicative package: ${job.salary}`,
                  `Employment: ${job.type}`,
                  `Location: ${job.location}`,
                ].map((x) => (
                  <li className="flex items-start gap-2.5" key={x}>
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-clinical" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl text-clinical-dark">Apply or enquire confidentially</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Send your interest directly to the Medital Placement clinical recruitment desk.
            </p>

            {submitState?.ok ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={38} className="mx-auto text-clinical" />
                <p className="mt-4 text-lg font-semibold text-clinical-dark">
                  Thank you — your enquiry has been sent.
                </p>
                <p className="mt-2 text-sm text-muted">
                  A Medital Placement specialist will connect with you shortly.
                </p>
              </div>
            ) : submitState?.fallback ? (
              <div className="mt-6 rounded-xl border border-warm-amber/40 bg-warm-sand p-6 text-center">
                <CheckCircle2 size={32} className="mx-auto text-clinical" />
                <h3 className="mt-3 text-xl text-clinical-dark">Ready to send directly</h3>
                <p className="mt-2 text-sm text-muted">
                  Complete your enquiry in one click via WhatsApp or email to connect immediately
                  with our recruitment team.
                </p>
                <div className="mt-5 grid gap-3">
                  <Button href={submitState.waUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} />
                    Send via WhatsApp
                  </Button>
                  <Button
                    href={`mailto:meditalplacement@gmail.com?subject=${encodeURIComponent(`Job Enquiry: ${job.title}`)}`}
                    variant="outline"
                  >
                    Email meditalplacement@gmail.com
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4" noValidate>
                <input
                  aria-hidden="true"
                  tabIndex="-1"
                  autoComplete="off"
                  className="absolute left-[-9999px]"
                  {...register('website')}
                />
                <FormField label="Full name" error={errors.name} {...register('name')} />
                <FormField label="Email" type="email" error={errors.email} {...register('email')} />
                <FormField label="Mobile number" type="tel" error={errors.phone} {...register('phone')} />
                <label className="block text-sm font-semibold text-ink">
                  <span className="mb-2 block">Message</span>
                  <textarea
                    className="field min-h-24"
                    defaultValue={`I am interested in the ${job.title} role in ${job.location}.`}
                    {...register('message')}
                  />
                  {errors.message && (
                    <span className="mt-1.5 block text-xs font-medium text-red-700">
                      {errors.message.message}
                    </span>
                  )}
                </label>
                {submitState?.error && (
                  <div role="alert" className="rounded-xl border-l-4 border-red-700 bg-red-50 p-3 text-xs text-red-800">
                    {submitState.error}
                  </div>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send enquiry'
                  )}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </Container>
    </section>
  )
}

export function Hospitals() {
  const [submitState, setSubmitState] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (values) => {
    setSubmitState(null)
    const result = await submitEnquiry('hospital', {
      name: values.name,
      email: values.email,
      phone: values.phone,
      hospitalName: 'Hospital Enquiry',
      city: 'India',
      specialty: values.need || 'Doctor recruitment',
      doctorCount: 1,
      role: values.need || 'Doctor recruitment',
      joiningDate: new Date().toISOString().slice(0, 10),
      salaryRange: 'To discuss',
      accommodation: 'To discuss',
      revenueShare: 'To discuss',
      food: 'To discuss',
      message: values.message,
      website: values.website,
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
            <Badge variant="teal">For Hospitals &amp; Healthcare Chains</Badge>
            <h1 className="mt-5 text-3xl leading-tight text-clinical-dark sm:text-5xl">
              Recruit with clarity. Build clinical teams that care well.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Medital Placement helps hospitals approach doctor, nursing and leadership hiring with
              specialist market knowledge, considered shortlists and practical support through
              every appointment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact?tab=hospital">
                Discuss your hiring needs
                <ArrowRight size={16} />
              </Button>
              <Button to="/consultancy" variant="outline">
                Hospital consultancy
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-mist shadow-elevated">
            <img
              className="h-72 w-full object-cover sm:h-96"
              src="https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1000&q=85"
              alt="Hospital clinicians collaborating on patient care"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Recruitment Services"
            title="Hiring support shaped around your hospital’s departments."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              [
                Building2,
                'Specialist Doctor Search',
                'Targeted headhunting for consultants, super-specialists, intensivists and medical officers.',
              ],
              [
                UsersRound,
                'Nursing & Workforce Hiring',
                'Nursing superintendents, ICU/OT staff, allied health professionals and hospital operations leaders.',
              ],
              [
                Stethoscope,
                'Role & Package Advisory',
                'Benchmarking fixed salary, revenue-share models and accommodation terms for faster closures.',
              ],
            ].map(([Icon, title, text]) => (
              <Card key={title} className="p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-clinical">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-2xl text-clinical-dark">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Process"
            title="A recruitment process you can track and trust."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['01', 'Clarify the clinical brief, OT/ICU setup and compensation structure.'],
              ['02', 'Map, verify and confidentially engage suitable doctors and leaders.'],
              ['03', 'Coordinate interviews, final terms and smooth onboarding.'],
            ].map(([num, text]) => (
              <Card key={num} className="border-t-4 border-t-warm-amber p-6">
                <p className="font-serif text-xl font-bold text-clinical">{num}</p>
                <p className="mt-3 text-base leading-7 text-ink">{text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-start">
          <SectionHeading
            eyebrow="Doctor Hiring Enquiry"
            title="Tell us who your hospital needs to hire."
            copy="Share your specialty requirement and city. Our hospital recruitment desk will follow up with relevant market context and next steps."
          />
          <Card className="p-6 sm:p-8">
            {submitState?.ok ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={36} className="mx-auto text-clinical" />
                <p className="mt-4 text-lg font-semibold text-clinical-dark">
                  Thank you. Your hospital hiring enquiry has been sent.
                </p>
              </div>
            ) : submitState?.fallback ? (
              <div className="rounded-xl border border-warm-amber/40 bg-warm-sand p-6 text-center">
                <CheckCircle2 size={32} className="mx-auto text-clinical" />
                <h3 className="mt-3 text-xl text-clinical-dark">Connect directly with our desk</h3>
                <p className="mt-2 text-sm text-muted">
                  Send your hiring brief immediately via WhatsApp or email.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button href={submitState.waUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} />
                    Send on WhatsApp
                  </Button>
                  <Button
                    href="mailto:meditalplacement@gmail.com?subject=Hospital%20Hiring%20Enquiry"
                    variant="outline"
                  >
                    Email our team
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
                <input
                  aria-hidden="true"
                  tabIndex="-1"
                  autoComplete="off"
                  className="absolute left-[-9999px]"
                  {...register('website')}
                />
                <FormField label="Your name" error={errors.name} {...register('name')} />
                <FormField label="Work email" type="email" error={errors.email} {...register('email')} />
                <FormField label="Phone number" type="tel" error={errors.phone} {...register('phone')} />
                <SelectField label="Hiring need" {...register('need')}>
                  <option>Doctor recruitment</option>
                  <option>Clinical team hiring</option>
                  <option>Nursing &amp; operations leadership</option>
                </SelectField>
                <label className="block text-sm font-semibold text-ink">
                  <span className="mb-2 block">Requirement details</span>
                  <textarea
                    className="field min-h-24"
                    placeholder="Specialty, city, bed capacity or timeline"
                    {...register('message')}
                  />
                  {errors.message && (
                    <span className="mt-1.5 block text-xs font-medium text-red-700">
                      {errors.message.message}
                    </span>
                  )}
                </label>
                {submitState?.error && (
                  <div role="alert" className="rounded-xl border-l-4 border-red-700 bg-red-50 p-3 text-xs text-red-800">
                    {submitState.error}
                  </div>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send hiring enquiry'}
                </Button>
              </form>
            )}
          </Card>
        </Container>
      </section>
    </>
  )
}
