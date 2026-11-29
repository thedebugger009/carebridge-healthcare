import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Compass,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from 'lucide-react'
import { Badge, Button, Card, Container, SectionHeading } from '../components/ui'

const pageContent = {
  About: {
    eyebrow: 'About Medital Placement',
    title: 'Built on trusted healthcare connections across India.',
    copy: 'Medital Placement was founded on a simple clinical truth: the strength of any hospital or healthcare venture rests on the people leading and delivering care. We provide discreet doctor recruitment, hospital workforce advisory, property introductions and medical equipment coordination.',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Medical team collaborating in a bright modern hospital',
    ctaLabel: 'Speak with our founders',
    ctaTo: '/contact',
    highlights: [
      'Direct access to Jagvijay & Sahil Ahmad’s recruitment and hospital advisory desks',
      'Specialised focus across doctors, nursing leadership, operations and healthcare assets',
      'Confidential, human-first guidance tailored to metros and emerging Tier-2/3 cities',
    ],
    pillars: [
      {
        icon: Stethoscope,
        title: 'Clinician-First Perspective',
        text: 'We evaluate hospital infrastructure, ICU/OT support and department stability before presenting any role.',
      },
      {
        icon: Building2,
        title: 'Hospital Promoter Alignment',
        text: 'We partner closely with promoters and medical directors to fill critical clinical and leadership mandates.',
      },
      {
        icon: ShieldCheck,
        title: 'Discretion & Integrity',
        text: 'Whether handling a senior consultant move or a hospital lease/sale, confidentiality is non-negotiable.',
      },
    ],
  },
  Employers: {
    eyebrow: 'For Healthcare Employers',
    title: 'Recruitment with clinical context and speed.',
    copy: 'We work as an extension of your hospital leadership team—mapping specialist doctors, nursing superintendents, RMOs and operations managers aligned with your patient-care standards.',
    image:
      'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Hospital clinical leadership team discussing patient outcomes',
    ctaLabel: 'Submit a hiring requirement',
    ctaTo: '/contact?tab=hospital',
    highlights: [
      'Targeted outreach for DM, MCh, MD, MS and DNB consultants',
      'Nursing, ICU/OT, diagnostics and hospital administration hiring',
      'Clear compensation, accommodation and revenue-share benchmarking',
    ],
    pillars: [
      {
        icon: UsersRound,
        title: 'Super-Specialty Mapping',
        text: 'Proactive headhunting across Cardiology, Orthopaedics, Critical Care, Paediatrics, Radiology and more.',
      },
      {
        icon: ClipboardList,
        title: 'Pre-Vetted Shortlists',
        text: 'Every clinician is briefed on your bed capacity, OT setup, city context and commercial structure upfront.',
      },
      {
        icon: HeartHandshake,
        title: 'Retention Advisory',
        text: 'We help structure transparent visiting, retainer and full-time terms that sustain long-term practice.',
      },
    ],
  },
  Candidates: {
    eyebrow: 'For Doctors & Candidates',
    title: 'Your next clinical career move, thoughtfully guided.',
    copy: 'Whether you are a super-specialist evaluating department-head autonomy or a nursing leader seeking a stronger hospital culture, we share verified ground context—not vague promises.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Specialist doctor smiling in clinical attire',
    ctaLabel: 'Register your profile',
    ctaTo: '/contact?tab=doctor',
    highlights: [
      'Confidential profile sharing—never circulated without your explicit consent',
      'Verified hospital briefs covering OT, ICU, diagnostic backup and team strength',
      'Support on relocation, accommodation and transparent remuneration terms',
    ],
    pillars: [
      {
        icon: Compass,
        title: 'Pan-India Opportunities',
        text: 'Access established metro hospitals and high-growth multispecialty centres in Tier-2 and Tier-3 cities.',
      },
      {
        icon: ShieldCheck,
        title: 'Transparent Compensation',
        text: 'Clear discussions around fixed pay, revenue-share models, minimum guarantees and call duties.',
      },
      {
        icon: PhoneCall,
        title: 'Dedicated Career Advisor',
        text: 'Speak one-on-one with our recruitment desk to shortlist roles aligned with your family and practice goals.',
      },
    ],
  },
  Consultancy: {
    eyebrow: 'Hospital Consultancy',
    title: 'Practical advisory for stronger hospital operations & expansion.',
    copy: 'From commissioning new clinical departments and planning workforce ratios to facilitating hospital leases, acquisitions and medical equipment sourcing, our consultancy delivers actionable support.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Healthcare consultant reviewing hospital operational plans',
    ctaLabel: 'Discuss hospital consultancy',
    ctaTo: '/contact?tab=property',
    highlights: [
      'Department launch staffing and clinical revenue-model structuring',
      'Confidential hospital lease, sale and operator matchmaking',
      'ICU, OT and diagnostic medical equipment sourcing guidance',
    ],
    pillars: [
      {
        icon: Building2,
        title: 'Asset & Lease Advisory',
        text: 'Structured evaluation and discreet introductions for ready hospitals, clinics and healthcare properties.',
      },
      {
        icon: ClipboardList,
        title: 'Workforce & NABH Readiness',
        text: 'Align medical officers, nursing leadership and operations managers with accreditation and patient safety goals.',
      },
      {
        icon: HeartHandshake,
        title: 'Equipment & Vendor Desk',
        text: 'Practical guidance for acquiring or divesting new and certified refurbished medical equipment.',
      },
    ],
  },
}

function StandardPage({ name }) {
  const data = pageContent[name]

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <Badge variant="teal">{data.eyebrow}</Badge>
            <h1 className="mt-5 text-3xl leading-tight text-clinical-dark sm:text-5xl">
              {data.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg">{data.copy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={data.ctaTo}>
                {data.ctaLabel}
                <ArrowRight size={16} />
              </Button>
              <Button to="/jobs" variant="outline">
                Browse opportunities
              </Button>
            </div>
          </motion.div>

          <div className="overflow-hidden rounded-2xl border border-line bg-mist shadow-elevated">
            <img
              src={data.image}
              alt={data.imageAlt}
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="How we help"
                title="Focused pillars that move healthcare decisions forward."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
                {data.pillars.map(({ icon: Icon, title, text }) => (
                  <Card key={title} className="flex gap-4 p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-clinical">
                      <Icon size={21} />
                    </div>
                    <div>
                      <h3 className="text-xl text-clinical-dark">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="bg-mist/80 p-7 sm:p-9">
              <Badge variant="amber">Our Commitment</Badge>
              <h3 className="mt-4 text-2xl text-clinical-dark">What you can expect</h3>
              <ul className="mt-6 space-y-4">
                {data.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-ink">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-clinical" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-clinical">
                  Direct Advisory Desk
                </p>
                <p className="mt-2 text-sm text-muted">
                  Jagvijay: <a className="font-semibold text-clinical" href="tel:+919166660755">+91 91666 60755</a>
                  <br />
                  Sahil Ahmad: <a className="font-semibold text-clinical" href="tel:+918423522325">+91 84235 22325</a>
                </p>
                <Button to={data.ctaTo} className="mt-6 w-full">
                  Speak with our team
                  <ArrowRight size={15} />
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </>
  )
}

export const About = () => <StandardPage name="About" />
export const Employers = () => <StandardPage name="Employers" />
export const Candidates = () => <StandardPage name="Candidates" />
export const Consultancy = () => <StandardPage name="Consultancy" />

export function NotFound() {
  return (
    <section className="py-24 text-center sm:py-32">
      <Container>
        <Badge variant="amber">404 · Page not found</Badge>
        <h1 className="mt-4 text-4xl text-clinical-dark sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-muted">
          The page you requested may have moved. Explore our healthcare opportunities, blog guides
          or speak directly with our team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Return home</Button>
          <Button to="/jobs" variant="outline">
            Browse jobs
          </Button>
          <Button to="/blog" variant="outline">
            Read healthcare blog
          </Button>
        </div>
      </Container>
    </section>
  )
}
