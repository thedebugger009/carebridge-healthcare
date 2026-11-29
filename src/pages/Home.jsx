import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  ClipboardCheck,
  Clock,
  HeartHandshake,
  Landmark,
  MapPin,
  MonitorCog,
  PhoneCall,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRoundCheck,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, Container, SectionHeading } from '../components/ui'
import { jobs as allJobs } from '../data/jobs'
import { blogs } from '../data/blogs'

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45 },
}

const services = [
  {
    icon: Stethoscope,
    title: 'Doctor Recruitment',
    text: 'Targeted permanent, full-time and visiting-consultant search across clinical and super-specialty departments.',
    to: '/doctors',
    cta: 'Explore doctor roles',
  },
  {
    icon: UsersRound,
    title: 'Hospital Workforce Hiring',
    text: 'Build dependable clinical teams across nursing leadership, RMOs, allied health and hospital operations.',
    to: '/hospitals',
    cta: 'Explore hospital hiring',
  },
  {
    icon: Landmark,
    title: 'Hospital Lease & Sale',
    text: 'Discreet, structured introductions for hospital owners, healthcare operators and institutional investors.',
    to: '/hospital-lease-sale',
    cta: 'View property desk',
  },
  {
    icon: MonitorCog,
    title: 'Medical Equipment',
    text: 'Reliable buyer-seller matching for imaging suites, modular OTs, ICU setups and hospital expansion.',
    to: '/medical-equipment',
    cta: 'Enquire on equipment',
  },
]

const trustPillars = [
  { icon: ShieldCheck, label: 'Confidential & Verified Search', detail: 'Discreet outreach for senior clinicians & hospital assets' },
  { icon: Building2, label: 'Multi-City Hospital Network', detail: 'Supporting metros, Tier-2 & Tier-3 healthcare hubs' },
  { icon: HeartHandshake, label: 'Human-First Advisory', detail: 'Direct guidance from specialists, not automated portals' },
  { icon: Award, label: 'Clinical & Ops Alignment', detail: 'Matched for ICU readiness, culture and long-term growth' },
]

const reasons = [
  [
    'Healthcare-led expertise',
    'A dedicated focus on hospitals and clinicians gives us a sharper view of clinical governance, OT/ICU realities and departmental fit.',
  ],
  [
    'A considered search',
    'We verify clinical credentials, compensation expectations and hospital infrastructure upfront so every conversation respects your time.',
  ],
  [
    'Partnership beyond placement',
    'From initial shortlisting to joining, licensing and equipment coordination, our team stays closely connected to your outcome.',
  ],
]

const testimonials = [
  {
    quote:
      'Medital Placement understood our ICU staffing and cardiology launch timeline clearly. Every consultant profile shared was relevant and ready for serious discussion.',
    name: 'Medical Director',
    org: '150-Bed Multispecialty Hospital · North India',
  },
  {
    quote:
      'Transitioning to a regional hospital as Head of Department required transparent facts about OT backup and case mix. Their team handled every detail professionally.',
    name: 'Senior Consultant',
    org: 'DM Cardiology · Placed via Medital',
  },
  {
    quote:
      'When exploring a confidential hospital lease, discretion was our highest priority. Medital facilitated structured introductions without disrupting daily patient care.',
    name: 'Hospital Promoter',
    org: 'Healthcare Facility · Western India',
  },
]

export default function Home() {
  const featuredJobs = allJobs.slice(0, 4)
  const latestBlogs = blogs.slice(0, 3)

  return (
    <>
      <section className="relative border-b border-line bg-gradient-to-br from-porcelain via-mist/70 to-porcelain">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:py-20">
          <motion.div {...reveal} className="flex flex-col justify-center">
            <Badge variant="teal">Pan-India Healthcare Recruitment &amp; Consultancy</Badge>
            <h1 className="mt-5 max-w-2xl text-4xl leading-[1.12] text-clinical-dark sm:text-5xl lg:text-[3.5rem]">
              Connecting Healthcare Talent with Better Hospitals.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Medital Placement helps doctors and clinical leaders find meaningful roles, enables
              hospitals to hire with confidence, and advises healthcare businesses on hospital
              lease, sale and medical equipment.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to="/jobs" className="w-full sm:w-auto">
                Find a Doctor Job
                <ArrowRight size={16} />
              </Button>
              <Button to="/hospitals" variant="outline" className="w-full sm:w-auto">
                Hire Doctors &amp; Staff
              </Button>
              <Button to="/hospital-lease-sale" variant="amber" className="w-full sm:w-auto">
                Hospital Lease &amp; Sale
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-muted">
              <span className="inline-flex items-center gap-2 font-medium text-clinical">
                <PhoneCall size={15} className="text-medical-teal" />
                Direct Desk: +91 91666 60755
              </span>
              <span className="hidden text-line sm:inline">|</span>
              <span>Doctors · Nursing · Hospital Operations · Healthcare Investors</span>
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative"
          >
            <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-line bg-mist shadow-elevated sm:min-h-[470px]">
              <img
                className="absolute inset-0 h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85"
                alt="Doctor walking through a bright modern hospital corridor"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-clinical-dark/75 via-clinical-dark/15 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xs rounded-xl border-l-4 border-warm-amber bg-white/95 p-4 shadow-card backdrop-blur-sm">
                  <p className="font-serif text-base leading-6 text-clinical-dark sm:text-lg">
                    Better care teams begin with honest, well-prepared conversations.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 self-start rounded-xl bg-clinical-dark/90 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm sm:self-end">
                  <Stethoscope size={16} className="text-warm-amber" />
                  <span>Specialist Clinical Network</span>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="border-b border-line bg-white py-8">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-clinical">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-clinical-dark">{label}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Core Services"
            title="Specialist support across every stage of healthcare."
            copy="A connected advisory ecosystem built for clinicians, hospital leadership teams and healthcare promoters across India."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text, to, cta }) => (
              <motion.div key={title} {...reveal}>
                <Card className="group flex h-full flex-col justify-between p-6 transition duration-300 hover:-translate-y-1 hover:border-clinical/40 hover:shadow-elevated">
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-clinical transition group-hover:bg-clinical group-hover:text-white">
                      <Icon size={24} />
                    </div>
                    <h3 className="mt-6 text-xl text-clinical-dark">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
                  </div>
                  <Link
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-clinical transition group-hover:text-medical-teal"
                    to={to}
                  >
                    <span>{cta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <SectionHeading
              eyebrow="How Medital Placement Works"
              title="Clear process. Considered clinical outcomes."
              copy="Whether you are recruiting a super-specialist, transitioning to a new hospital or evaluating a healthcare property, our structured workflow keeps every step transparent."
            />

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [
                  '01',
                  Search,
                  'Understand Context',
                  'We look beyond job titles—reviewing hospital infrastructure, case mix, location and long-term clinical goals.',
                ],
                [
                  '02',
                  UserRoundCheck,
                  'Curated Introductions',
                  'We connect verified doctors, nursing leaders, operators or equipment partners from our focused network.',
                ],
                [
                  '03',
                  ClipboardCheck,
                  'Confident Closure',
                  'We support interviews, compensation clarity, onboarding and ongoing post-placement alignment.',
                ],
              ].map(([step, Icon, title, text]) => (
                <Card key={title} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-clinical">
                      <Icon size={20} />
                    </div>
                    <span className="font-serif text-lg font-bold text-warm-amber">{step}</span>
                  </div>
                  <h3 className="mt-5 text-xl text-clinical-dark">{title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted">{text}</p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured Opportunities"
              title="Roles where your clinical work matters."
              copy="Explore active sample opportunities across specialties. Reach out directly for confidential roles not listed publicly."
            />
            <Button to="/jobs" variant="outline" className="shrink-0 self-start sm:self-end">
              View all opportunities
              <ArrowRight size={15} />
            </Button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {featuredJobs.map((job) => (
              <motion.div key={job.id} {...reveal}>
                <Card className="flex h-full flex-col justify-between p-6 transition hover:border-clinical/40 hover:shadow-elevated">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="teal">{job.specialty}</Badge>
                      <span className="text-xs font-semibold text-muted">{job.type}</span>
                    </div>
                    <h3 className="mt-4 text-2xl text-clinical-dark">{job.title}</h3>
                    <p className="mt-1 text-sm font-medium text-clinical">{job.hospital}</p>
                    <p className="mt-3 text-sm leading-6 text-muted">{job.summary}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} className="text-medical-teal" />
                        {job.location}
                      </span>
                      <span>{job.salary}</span>
                    </div>
                    <Link
                      to={`/jobs/${job.id}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-clinical hover:text-medical-teal"
                    >
                      View details <ArrowRight size={14} />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-clinical-dark py-16 text-white sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="eyebrow !text-[#F1BE7E]">Why Medital Placement</p>
            <h2 className="mt-3 max-w-md text-3xl leading-tight text-white sm:text-4xl">
              Built for decisions that elevate patient care.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#D3E3ED]">
              Healthcare recruitment is never only about filling a slot on a roster. It shapes
              clinical standards, hospital reputation and community trust.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about" variant="amber">
                Meet Medital Placement
              </Button>
              <Button to="/consultancy" variant="white">
                Hospital Consultancy
              </Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {reasons.map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="h-1 w-10 rounded-full bg-warm-amber" />
                <h3 className="mt-5 font-serif text-xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#D3E3ED]">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-porcelain py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Healthcare Blog & Insights"
              title="Guides on doctor hiring, hospital ops & growth."
              copy="Read practical briefings written for hospital promoters, medical directors and specialist doctors across India."
            />
            <Button to="/blog" variant="outline" className="shrink-0 self-start sm:self-end">
              <BookOpen size={15} />
              Read all articles
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((post) => (
              <motion.div key={post.slug} {...reveal}>
                <Card className="flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-clinical/40 hover:shadow-elevated">
                  <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-mist">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="teal">{post.category}</Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-muted">
                          <Clock size={13} className="text-warm-amber" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl leading-snug text-clinical-dark">
                        <Link to={`/blog/${post.slug}`} className="hover:text-clinical">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-muted">{post.excerpt}</p>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-clinical hover:text-medical-teal"
                    >
                      Read article <ArrowRight size={14} />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist/70 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Trusted Perspectives"
            title="What hospital leaders and clinicians value."
            center
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name + item.org} className="flex flex-col justify-between p-6 sm:p-7">
                <p className="font-serif text-base leading-7 text-ink">“{item.quote}”</p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-bold text-clinical-dark">{item.name}</p>
                  <p className="text-xs text-muted">{item.org}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Card className="overflow-hidden border-line">
            <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
              <div className="p-8 sm:p-12">
                <Badge variant="amber">Let’s Begin</Badge>
                <h2 className="mt-4 max-w-xl text-3xl leading-tight text-clinical-dark sm:text-4xl">
                  Have a healthcare hiring, property or equipment requirement?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                  Share your next career goal, hard-to-fill consultant mandate, hospital lease/sale
                  discussion or equipment need. Our advisory desk responds promptly and
                  confidentially.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to="/contact">
                    Make an enquiry
                    <ArrowRight size={16} />
                  </Button>
                  <Button href="tel:+919166660755" variant="outline">
                    <PhoneCall size={15} />
                    Call +91 91666 60755
                  </Button>
                </div>
              </div>
              <div className="relative min-h-[260px] bg-mist">
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1000&q=85"
                  alt="Healthcare specialist consulting warmly with a patient"
                  loading="lazy"
                />
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </>
  )
}
