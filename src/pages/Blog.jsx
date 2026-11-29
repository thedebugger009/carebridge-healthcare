import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Search, User } from 'lucide-react'
import { blogs, blogCategories } from '../data/blogs'
import { Badge, Button, Card, Container, SectionHeading } from '../components/ui'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function BlogList() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return blogs.filter((post) => {
      const matchCat = category === 'All' || post.category === category
      const matchQuery =
        !q ||
        `${post.title} ${post.excerpt} ${post.category} ${post.keywords.join(' ')}`
          .toLowerCase()
          .includes(q)
      return matchCat && matchQuery
    })
  }, [category, query])

  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <Badge variant="teal">Medital Healthcare Insights</Badge>
            <h1 className="mt-5 text-4xl leading-tight text-clinical-dark sm:text-5xl">
              Practical guides for doctors, hospital leaders &amp; healthcare investors.
            </h1>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
              Field-tested perspectives on specialist doctor hiring, hospital lease and acquisition
              evaluations, NABH-ready nursing teams, and medical equipment planning across India.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-clinical text-white shadow-sm'
                      : 'border border-line bg-white text-muted hover:border-clinical/40 hover:text-clinical'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="relative w-full lg:w-72">
              <span className="sr-only">Search articles</span>
              <Search size={16} className="absolute left-3.5 top-3.5 text-medical-teal" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search insights..."
                className="field py-2.5 pl-10 text-sm"
              />
            </label>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          {!filtered.length ? (
            <Card className="p-10 text-center">
              <h2 className="text-2xl text-clinical-dark">No articles match that search.</h2>
              <p className="mt-2 text-sm text-muted">
                Try clearing your search or selecting another healthcare topic.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-5"
                onClick={() => {
                  setCategory('All')
                  setQuery('')
                }}
              >
                Reset filters
              </Button>
            </Card>
          ) : (
            <div className="space-y-10">
              {featured && (
                <Card className="overflow-hidden transition hover:border-clinical/40 hover:shadow-elevated">
                  <div className="grid lg:grid-cols-[1.05fr_1fr]">
                    <Link to={`/blog/${featured.slug}`} className="relative min-h-[250px] overflow-hidden bg-mist">
                      <img
                        src={featured.image}
                        alt={featured.imageAlt}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-col justify-between p-6 sm:p-9">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <Badge variant="amber">Featured guide</Badge>
                          <Badge variant="teal">{featured.category}</Badge>
                        </div>
                        <h2 className="mt-4 text-2xl leading-snug text-clinical-dark sm:text-3xl">
                          <Link to={`/blog/${featured.slug}`} className="hover:text-clinical">
                            {featured.title}
                          </Link>
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                          {featured.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                        <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-medical-teal" />
                            {featured.author}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-medical-teal" />
                            {formatDate(featured.publishedAt)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-warm-amber" />
                            {featured.readTime}
                          </span>
                        </div>
                        <Button to={`/blog/${featured.slug}`}>
                          Read article
                          <ArrowRight size={15} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {rest.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <Card
                      key={post.slug}
                      className="flex flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-clinical/40 hover:shadow-elevated"
                    >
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
                          <div className="flex items-center justify-between gap-2 text-xs text-muted">
                            <Badge variant="teal">{post.category}</Badge>
                            <span className="inline-flex items-center gap-1">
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

                        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                          <span>{formatDate(post.publishedAt)}</span>
                          <Link
                            to={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1 font-bold text-clinical hover:text-medical-teal"
                          >
                            Read guide <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </section>

      <section className="border-t border-line bg-mist py-14 sm:py-20">
        <Container>
          <Card className="bg-clinical-dark p-8 text-white sm:p-12">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow !text-[#F1BE7E]">Need tailored advice?</p>
                <h2 className="mt-2 text-3xl text-white">
                  Planning a clinical hire, hospital expansion or asset transition?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#D6E5EE] sm:text-base">
                  Speak directly with our healthcare recruitment and advisory desk for confidential
                  guidance tailored to your city and specialty mix.
                </p>
              </div>
              <Button to="/contact" variant="amber" className="shrink-0">
                Talk to Medital Placement
                <ArrowRight size={15} />
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </>
  )
}

export function BlogDetail() {
  const { slug } = useParams()
  const post = blogs.find((b) => b.slug === slug)

  if (!post) {
    return (
      <section className="py-24 text-center">
        <Container>
          <Badge>Article not found</Badge>
          <h1 className="mt-4 text-4xl text-clinical-dark">We could not find that guide.</h1>
          <Button to="/blog" className="mt-7">
            Back to all articles
          </Button>
        </Container>
      </section>
    )
  }

  const related = blogs.filter((b) => b.slug !== post.slug).slice(0, 3)

  return (
    <>
      <article>
        <section className="border-b border-line bg-gradient-to-b from-mist to-porcelain py-12 sm:py-16">
          <Container className="max-w-4xl">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <Link to="/" className="hover:text-clinical">
                Home
              </Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-clinical">
                Blog
              </Link>
              <span>/</span>
              <span className="font-semibold text-clinical">{post.category}</span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Badge variant="teal">{post.category}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Clock size={14} className="text-warm-amber" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Calendar size={14} className="text-medical-teal" />
                {formatDate(post.publishedAt)}
              </span>
            </div>

            <h1 className="mt-4 text-3xl leading-tight text-clinical-dark sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{post.excerpt}</p>

            <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-clinical text-sm font-bold text-white">
                {post.author[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{post.author}</p>
                <p className="text-xs text-muted">{post.authorRole}</p>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container className="max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-line bg-mist shadow-card">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="max-h-[440px] w-full object-cover"
              />
            </div>

            <Card className="mt-8 border-l-4 border-l-warm-amber bg-warm-sand/60 p-6 sm:p-8">
              <p className="eyebrow">Key takeaways</p>
              <ul className="mt-4 space-y-3">
                {post.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-6 text-ink">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-clinical" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <div className="mt-10 space-y-9">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl text-clinical-dark sm:text-3xl">{section.heading}</h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-base leading-8 text-ink/90">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <Card className="mt-12 bg-clinical p-7 text-white sm:p-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow !text-[#F1BE7E]">Medital Advisory Desk</p>
                  <h2 className="mt-2 text-2xl text-white">
                    Want to discuss this for your hospital or career?
                  </h2>
                </div>
                <Button to={post.cta.to} variant="amber" className="shrink-0">
                  {post.cta.label}
                  <ArrowRight size={15} />
                </Button>
              </div>
            </Card>

            <div className="mt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-clinical hover:text-medical-teal"
              >
                <ArrowLeft size={16} />
                Back to all healthcare insights
              </Link>
            </div>
          </Container>
        </section>
      </article>

      <section className="border-t border-line bg-mist py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Keep reading"
            title="More insights from Medital Placement"
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Card key={item.slug} className="flex flex-col justify-between p-6">
                <div>
                  <Badge variant="teal">{item.category}</Badge>
                  <h3 className="mt-4 text-xl leading-snug text-clinical-dark">
                    <Link to={`/blog/${item.slug}`} className="hover:text-clinical">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.excerpt}</p>
                </div>
                <Link
                  to={`/blog/${item.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-clinical hover:text-medical-teal"
                >
                  Read article <ArrowRight size={14} />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
