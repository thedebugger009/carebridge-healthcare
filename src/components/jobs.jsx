import { BriefcaseBusiness, IndianRupee, MapPin, Search, Stethoscope, X } from 'lucide-react'
import { Badge, Button, Card } from './ui'

export function JobCard({ job }) {
  return (
    <Card className="flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-0.5 hover:border-clinical/40 hover:shadow-elevated">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="teal">{job.specialty}</Badge>
          <span className="rounded-full bg-porcelain px-3 py-1 text-xs font-semibold text-muted border border-line">
            {job.type}
          </span>
        </div>

        <h3 className="mt-4 text-2xl text-clinical-dark">{job.title}</h3>
        <p className="mt-1 text-sm font-medium text-clinical">{job.hospital}</p>

        <div className="mt-5 grid gap-2.5 rounded-xl bg-porcelain p-4 text-sm text-muted border border-line/70 sm:grid-cols-2">
          <span className="flex items-center gap-2">
            <MapPin size={16} className="shrink-0 text-medical-teal" />
            {job.location}
          </span>
          <span className="flex items-center gap-2">
            <BriefcaseBusiness size={16} className="shrink-0 text-medical-teal" />
            {job.experience}
          </span>
          <span className="flex items-center gap-2">
            <IndianRupee size={16} className="shrink-0 text-warm-amber" />
            {job.salary}
          </span>
          <span className="flex items-center gap-2">
            <Stethoscope size={16} className="shrink-0 text-clinical" />
            {job.specialty}
          </span>
        </div>

        <p className="mt-4 text-sm leading-6 text-muted">{job.summary}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
        <Button to={`/jobs/${job.id}`} className="flex-1 sm:flex-none">
          View details
        </Button>
        <Button to={`/contact?tab=doctor&job=${job.id}`} variant="outline" className="flex-1 sm:flex-none">
          Enquire now
        </Button>
      </div>
    </Card>
  )
}

export function JobFilters({ filters, setFilters, specialties, locations, showSearch = true }) {
  const update = (key, value) => setFilters({ ...filters, [key]: value })
  const hasFilters = Object.values(filters).some(Boolean)

  return (
    <div className="rounded-2xl border border-line bg-mist/80 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {showSearch && (
          <label className="relative sm:col-span-2 lg:col-span-3">
            <span className="sr-only">Search jobs</span>
            <Search size={18} className="absolute left-3.5 top-3.5 text-medical-teal" />
            <input
              className="field pl-10"
              value={filters.query}
              onChange={(e) => update('query', e.target.value)}
              placeholder="Search roles, specialties, hospitals or keywords"
            />
          </label>
        )}

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-clinical">
            Location
          </span>
          <select
            className="field"
            value={filters.location}
            onChange={(e) => update('location', e.target.value)}
          >
            <option value="">All locations</option>
            {locations.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-clinical">
            Specialty
          </span>
          <select
            className="field"
            value={filters.specialty}
            onChange={(e) => update('specialty', e.target.value)}
          >
            <option value="">All specialties</option>
            {specialties.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-clinical">
            Experience
          </span>
          <select
            className="field"
            value={filters.experience}
            onChange={(e) => update('experience', e.target.value)}
          >
            <option value="">Any experience</option>
            <option value="2">2+ years</option>
            <option value="4">4+ years</option>
            <option value="5">5+ years</option>
            <option value="7">7+ years</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-clinical">
            Compensation
          </span>
          <select
            className="field"
            value={filters.salary}
            onChange={(e) => update('salary', e.target.value)}
          >
            <option value="">Any package</option>
            <option value="under-8">Up to ₹8 LPA</option>
            <option value="15-30">₹15–30 LPA</option>
            <option value="30+">₹30 LPA+</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-clinical">
            Engagement Type
          </span>
          <select
            className="field"
            value={filters.type}
            onChange={(e) => update('type', e.target.value)}
          >
            <option value="">All types</option>
            <option>Full time</option>
            <option>Contract</option>
            <option>Visiting consultant</option>
          </select>
        </label>

        <div className="flex items-end">
          <button
            type="button"
            disabled={!hasFilters}
            onClick={() =>
              setFilters({ query: '', location: '', specialty: '', experience: '', salary: '', type: '' })
            }
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-clinical/25 bg-white px-4 text-sm font-semibold text-clinical transition hover:bg-clinical hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={15} />
            Clear filters
          </button>
        </div>
      </div>
    </div>
  )
}
