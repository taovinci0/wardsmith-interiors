import { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { VideoModal } from '../components/common/VideoModal.jsx'
import { ScrollToTopOnRouteChange } from '../components/common/ScrollToTopOnRouteChange.jsx'
import { useCms } from '../context/useCms.js'
import { useSanityData } from '../hooks/useSanityData.js'
import { featuredProjectQuery, projectsListQuery } from '../sanity/queries.js'
import { homeV5 } from '../data/homeV5Content.js'
import { processIntro as processIntroFallback } from '../data/homePageContent.js'
import '../styles/home-v5.css'

/**
 * Homepage v5 at /home-v2 — Seb's rebrand (Ward-Smith Kitchens & Home),
 * built 1:1 from the client-approved prototype (Dec 2026). Renders outside
 * SiteLayout: the rebrand brings its own teal nav and graphite footer.
 * noindex until the swap to / at launch. FreightBig Pro/Gotham load once the
 * Adobe Fonts kit ID arrives; Playfair/Montserrat stand in, as approved.
 */

/**
 * Gentle 500ms fade-up as sections enter view. Reveals via inline style, not
 * a class: React re-renders (e.g. when CMS data arrives) reset className and
 * were wiping the revealed state, leaving sections at opacity 0. The effect
 * re-runs on data changes to pick up any re-created nodes.
 */
function useReveal(rootRef, deps) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const show = (el, animate) => {
      el.dataset.wsRevealed = '1'
      el.style.opacity = '1'
      if (animate) el.style.animation = 'wsv5-fade-up 0.5s ease-out both'
    }
    const els = [...root.querySelectorAll('.reveal')].filter((el) => !el.dataset.wsRevealed)
    if (!els.length) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => show(el, false))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target, true)
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Sticky mobile CTA: appears after the hero, hides over the closing section. */
function useMobileCta(heroRef, tellusRef) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = heroRef.current
    const tellus = tellusRef.current
    if (!hero || !tellus) return undefined
    let pastHero = false
    let overTellus = false
    const apply = () => setShow(pastHero && !overTellus)
    const ioHero = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.bottom < 0
      apply()
    })
    const ioTellus = new IntersectionObserver(([e]) => {
      overTellus = e.isIntersecting
      apply()
    })
    ioHero.observe(hero)
    ioTellus.observe(tellus)
    return () => {
      ioHero.disconnect()
      ioTellus.disconnect()
    }
  }, [heroRef, tellusRef])
  return show
}

function SettingOutMark({ style }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" className="mark" style={style}>
      <path d="M12 0V24M0 12H24" stroke="#2B2D2F" strokeOpacity="0.4" strokeWidth="1" />
    </svg>
  )
}

function PlayIcon({ fill = '#2B2D2F' }) {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 1 L11 6 L2 11 Z" fill={fill} />
    </svg>
  )
}

const ROOM_LABELS = {
  kitchen: 'Kitchen',
  bedroom: 'Bedroom',
  'boot-room': 'Boot room',
  'home-office': 'Home office',
  'media-wall': 'Media wall',
}
const roomLabel = (room) => ROOM_LABELS[room] || (room ? room.charAt(0).toUpperCase() + room.slice(1) : 'Project')

export function HomePageV5() {
  const c = homeV5
  const { home } = useCms()
  const { data: featured } = useSanityData(featuredProjectQuery)
  const { data: allProjects } = useSanityData(projectsListQuery)
  const film = home?.processIntro?.videoUrl ? home.processIntro : processIntroFallback

  const rootRef = useRef(null)
  const heroRef = useRef(null)
  const tellusRef = useRef(null)
  useReveal(rootRef, [home, featured, allProjects])
  const showMobileCta = useMobileCta(heroRef, tellusRef)

  const [menuOpen, setMenuOpen] = useState(false)
  const [modalVideo, setModalVideo] = useState(null)

  const hasRealFeatured = Boolean(featured?.imageUrl)
  const featuredImg = hasRealFeatured ? featured.imageUrl : c.portfolio.featuredFallback.imageUrl
  const featuredAlt = hasRealFeatured
    ? `${featured.title} — featured project`
    : c.portfolio.featuredFallback.imageAlt
  const featuredCaption = hasRealFeatured
    ? `Featured ${featured.room === 'kitchen' ? 'kitchen' : 'project'} · ${featured.location || 'Essex'}`
    : c.portfolio.featuredFallback.caption
  const featuredTitle = hasRealFeatured ? featured.title : c.portfolio.featuredFallback.title
  const featuredTo = hasRealFeatured ? `/projects/${featured.slug}` : '/projects'

  // Trio: real projects after the featured one. While fewer than three exist,
  // the last slot is a photo-backed "See all our work" tile and the grid
  // tightens to two columns, so no empty boxes appear.
  const trioProjects = (allProjects || []).filter((p) => p.slug !== featured?.slug).slice(0, 3)
  const trioSlots = trioProjects.length < 3 ? [...trioProjects, null] : trioProjects
  const trioCols = Math.min(Math.max(trioSlots.length, 2), 3)

  return (
    <div className="wsv5" ref={rootRef}>
      <Helmet>
        <title>Homepage preview | Ward-Smith Kitchens &amp; Home</title>
        <meta name="robots" content="noindex, nofollow" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400&family=Montserrat:wght@400;500&display=swap"
        />
      </Helmet>
      <ScrollToTopOnRouteChange />

      <header className="nav">
        <div className="container nav-inner">
        <Link to="/home-v2" className="nav-logo" aria-label="Ward-Smith Kitchens & Home, home">
          <img src={c.nav.wordmarkUrl} alt="Ward-Smith Kitchens & Home" />
        </Link>
        <nav aria-label="Main" className="nav-links">
          {c.nav.links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="nav-cta">
            Start a conversation
          </Link>
        </nav>
        <button type="button" className="nav-burger" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        </div>
        <nav aria-label="Main, mobile" className={`nav-drawer${menuOpen ? ' open' : ''}`}>
          {c.nav.links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Start a conversation
          </Link>
        </nav>
      </header>

      <main>
        {/* 1 · Hero: one static photo, Linen title block overlapping its foot */}
        <section ref={heroRef}>
          <div className="hero-media">
            <img src={c.hero.imageUrl} alt={c.hero.imageAlt} fetchPriority="high" />
          </div>
          <div className="container hero-foot">
            <div className="hero-block">
              <p className="label">{c.hero.eyebrow}</p>
              <h1 className="h1">{c.hero.heading}</h1>
              <p className="hero-body">{c.hero.body}</p>
              <div className="hero-ctas">
                <Link to="/contact" className="btn btn-teal">
                  Start a conversation
                </Link>
                <Link to="/kitchens" className="btn btn-outline">
                  See our kitchens
                </Link>
              </div>
              <ul aria-label="Why homeowners choose us" className="trust">
                {c.hero.trust.map((t, i) => (
                  <li key={i}>
                    {t.strong ? <strong>{t.strong}</strong> : null}
                    {t.text}
                  </li>
                ))}
              </ul>
            </div>
            {c.hero.plateCaption ? (
              <p className="caption hero-plate">
                {c.hero.plateCaption[0]}
                <br />
                {c.hero.plateCaption[1]}
              </p>
            ) : null}
          </div>
        </section>

        {/* 2 · What we make: priced tiles, the right one drops */}
        <section id="make" className="make">
          <div className="container">
            <div className="make-head reveal">
              <div>
                <p className="label">{c.whatWeMake.label}</p>
                <h2 className="h2">{c.whatWeMake.heading}</h2>
              </div>
              <p>{c.whatWeMake.intro}</p>
            </div>
            <div className="make-grid">
              {c.whatWeMake.tiles.map((t, i) => (
                <Link key={t.to} to={t.to} className={`tile make-tile reveal${i === 1 ? ' drop' : ''}`}>
                  <div className="ph">
                    <img src={t.imageUrl} alt={t.imageAlt} loading="lazy" />
                  </div>
                  <div className="make-row">
                    <h3 className="h3 tt">{t.title}</h3>
                    <p className="make-price">
                      Typically <span className="fig">{t.price}</span> inc. VAT
                    </p>
                  </div>
                  <p className="body">{t.body}</p>
                  <span className="arrow-link">
                    {t.linkLabel} <span className="ar" aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3 · Our story: full-width film, plate caption, 3:2 text */}
        <section>
          <div className="film">
            <img src={c.story.posterUrl} alt={c.story.posterAlt} loading="lazy" />
            <div className="film-cta">
              <div className="container">
                <button type="button" className="btn btn-linen" onClick={() => setModalVideo(film?.videoUrl)}>
                  <PlayIcon />
                  Watch the film
                </button>
              </div>
            </div>
          </div>
          <div className="container film-caps caption">
            <p>{c.story.captionLeft}</p>
            {c.story.captionRight ? <p>{c.story.captionRight}</p> : null}
          </div>
          <div className="container story-grid reveal">
            <div>
              <p className="label">{c.story.label}</p>
              <h2 className="h2">{c.story.heading}</h2>
            </div>
            <div className="story-copy">
              {c.story.paragraphs.map((p) => (
                <p key={p.slice(0, 16)}>{p}</p>
              ))}
              <Link to={c.story.linkTo} className="arrow-link">
                {c.story.linkLabel} <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 4 · Portfolio (Sand): featured kitchen with setting-out marks + hairline trio */}
        <section id="work" className="portfolio">
          <div className="container">
            <div className="portfolio-head reveal">
              <div>
                <p className="label">{c.portfolio.label}</p>
                <h2 className="h2">{c.portfolio.heading}</h2>
              </div>
              <Link to="/projects" className="arrow-link">
                View all projects <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>

            <Link to={featuredTo} className={`tile featured reveal${trioCols === 2 ? ' split-50' : ''}`}>
              <div className="featured-media">
                <div className="ph">
                  <img src={featuredImg} alt={featuredAlt} loading="lazy" />
                </div>
                <SettingOutMark style={{ top: -18, left: -18 }} />
                <SettingOutMark style={{ top: -18, right: -18 }} />
                <SettingOutMark style={{ bottom: -18, left: -18 }} />
                <SettingOutMark style={{ bottom: -18, right: -18 }} />
              </div>
              <div>
                <p className="caption featured-cap">{featuredCaption}</p>
                <h3 className="h3 tt">{featuredTitle}</h3>
                {hasRealFeatured && featured.projectOverview ? (
                  <div className="featured-row last">
                    <h4 className="h4">What we made</h4>
                    <p>{featured.projectOverview}</p>
                  </div>
                ) : null}
                <span className="arrow-link">
                  See the full project <span className="ar" aria-hidden="true">→</span>
                </span>
              </div>
            </Link>

            <div className={`trio reveal${trioCols === 2 ? ' cols-2' : ''}`}>
              {trioSlots.map((p, i) =>
                p ? (
                  <Link key={p.slug} to={`/projects/${p.slug}`} className="tile">
                    <div className="ph">
                      <img src={p.imageUrl} alt={`${p.title} — ${roomLabel(p.room)}`} loading="lazy" />
                    </div>
                    <p className="caption">
                      {roomLabel(p.room)} · {p.location || 'Essex'}
                    </p>
                    <h3 className="h3 tt">
                      {p.title} <span className="ar" aria-hidden="true">→</span>
                    </h3>
                  </Link>
                ) : (
                  <Link key={`more-${i}`} to="/projects" className="tile">
                    <div className="ph">
                      <img src={c.portfolio.trioEmpty.imageUrl} alt={c.portfolio.trioEmpty.imageAlt} loading="lazy" />
                    </div>
                    <p className="caption">{c.portfolio.trioEmpty.caption}</p>
                    <h3 className="h3 tt">
                      {c.portfolio.trioEmpty.title} <span className="ar" aria-hidden="true">→</span>
                    </h3>
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>

        {/* 5 · Why Ward-Smith (Graphite): tone-on-tone monogram, hairline grid */}
        <section className="standard">
          <img src={c.standard.monogramUrl} alt="" aria-hidden="true" className="standard-mark" />
          <div className="container">
            <div className="reveal">
              <p className="label" style={{ color: '#F7F3EC' }}>
                {c.standard.label}
              </p>
              <h2 className="h2">{c.standard.heading}</h2>
              <p className="standard-intro">{c.standard.body}</p>
              <h3 className="h3">{c.standard.subheading}</h3>
            </div>
            <ol className="commitments reveal">
              {c.standard.commitments.map((item, i) => (
                <li key={item.title}>
                  <p aria-hidden="true" className="num">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h4 className="h4">{item.title}</h4>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
            <Link to="/contact" className="btn btn-on-graphite">
              Start a conversation
            </Link>
          </div>
        </section>

        {/* 6 · Guarantee (Sand): 240px figure, dimension line */}
        <section className="guarantee">
          <div className="container guarantee-grid reveal">
            <div className="guarantee-fig">
              <p aria-hidden="true" className="fig">
                3
              </p>
              <h4 className="h4">Years, in writing</h4>
            </div>
            <div aria-hidden="true" className="dim-line">
              <div className="tick" />
              <div className="rule" />
              <div className="tick" />
            </div>
            <div className="guarantee-copy">
              <p className="label">{c.guarantee.label}</p>
              <h2 className="h2">
                <span className="sr">{c.guarantee.srPrefix}</span>
                {c.guarantee.heading}
              </h2>
              <p className="body">{c.guarantee.body}</p>
              <p className="caption">{c.guarantee.covers}</p>
              <p className="caption last">{c.guarantee.materials}</p>
              <Link to={c.guarantee.linkTo} className="arrow-link">
                {c.guarantee.linkLabel} <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 7 · In their words: tone-on-tone quote mark, bleeding snap row */}
        <section className="stories">
          <div className="container stories-head-wrap">
            <p aria-hidden="true" className="stories-quote">
              “
            </p>
            <div className="stories-head reveal">
              <div>
                <p className="label">{c.stories.label}</p>
                <h2 className="h2">{c.stories.heading}</h2>
              </div>
              <div>
                <p className="intro">{c.stories.intro}</p>
              </div>
            </div>
          </div>
          <div className="container">
          <div className="rail" aria-label="Client stories">
            {c.stories.cards.map((s) => (
              <figure key={s.id} className="story-card">
                <div className="media">
                  <img src={s.posterUrl} alt={s.posterAlt} loading="lazy" />
                  <button type="button" className="btn play" onClick={() => setModalVideo(s.videoUrl)}>
                    <PlayIcon />
                    Play · {s.name}&rsquo;s story
                  </button>
                </div>
                {s.quote ? <blockquote>“{s.quote}”</blockquote> : null}
                <figcaption style={s.quote ? undefined : { marginTop: 18 }}>
                  {s.name}, {s.town}
                  {s.made ? ` · ${s.made}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
          </div>
          <div className="container google-row">
            <p className="score">
              <span className="fig">5.0</span>
              <span>{c.stories.googleLine}</span>
            </p>
            <a href={c.stories.reviewsUrl} target="_blank" rel="noreferrer" className="arrow-link">
              Read our reviews <span className="ar" aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* 8 · Tell us (Sand): the page's one plus-field, around the "20" */}
        <section id="tellus" className="tellus" ref={tellusRef}>
          <div className="container tellus-grid reveal">
            <div className="tellus-copy">
              <h2 className="h2">{c.tellUs.heading}</h2>
              <p className="body">{c.tellUs.body}</p>
              <Link to="/contact" className="btn btn-teal">
                Start a conversation
              </Link>
              <div className="tellus-after">
                <p>
                  {c.tellUs.approachLine} <Link to="/our-approach">{c.tellUs.approachLabel}</Link>
                </p>
                <p className="caption">{c.tellUs.replyLine}</p>
              </div>
            </div>
            <div className="tellus-fig">
              <svg aria-hidden="true" width="480" height="400" viewBox="0 0 480 400">
                <defs>
                  <pattern id="wsv5plus" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M20 14 V26 M14 20 H26" stroke="#2B2D2F" strokeOpacity="0.22" strokeWidth="1" fill="none" />
                  </pattern>
                  <radialGradient id="wsv5fade" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                    <stop offset="38%" stopColor="#fff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#fff" stopOpacity="1" />
                  </radialGradient>
                  <mask id="wsv5mask">
                    <rect width="480" height="400" fill="url(#wsv5fade)" />
                  </mask>
                </defs>
                <rect width="480" height="400" fill="url(#wsv5plus)" mask="url(#wsv5mask)" />
              </svg>
              <p aria-hidden="true" className="fig">
                {c.tellUs.figure}
              </p>
              <h4 className="h4">{c.tellUs.figureTitle}</h4>
              <p className="caption">{c.tellUs.figureCaption}</p>
            </div>
          </div>
        </section>

        {/* 9 · Trade & partners */}
        <section className="trade">
          <div className="container trade-grid reveal">
            <div>
              <p className="label">{c.trade.label}</p>
              <h2 className="h2">{c.trade.heading}</h2>
              <p>{c.trade.body}</p>
            </div>
            <a href={`mailto:${c.trade.email}`} className="btn btn-outline">
              Email us
            </a>
          </div>
        </section>
      </main>

      {/* 10 · Footer (Graphite) */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <img src={c.footer.wordmarkUrl} alt="Ward-Smith Kitchens & Home" />
              <p className="slogan">{c.footer.slogan}</p>
              <p className="desc">{c.footer.description}</p>
              <Link to="/contact" className="btn btn-on-graphite">
                Start a conversation
              </Link>
            </div>
            <nav aria-label="Explore">
              <p className="col-label">Explore</p>
              {c.nav.links.map((l) => (
                <p key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </p>
              ))}
            </nav>
            <div className="contact">
              <p className="col-label">Visit &amp; contact</p>
              <p>
                {c.footer.address[0]}
                <br />
                {c.footer.address[1]}
              </p>
              <p>
                <a href={`tel:${c.footer.phone.replace(/\s/g, '')}`}>{c.footer.phone}</a>
              </p>
              <p>
                <a href={`mailto:${c.footer.email}`} className="underlined">
                  {c.footer.email}
                </a>
              </p>
            </div>
          </div>
          <div className="footer-legal">
            <p>{c.footer.towns}</p>
            <p>{c.footer.legal}</p>
          </div>
        </div>
      </footer>

      <div className={`mobile-cta${showMobileCta ? ' show' : ''}`}>
        <Link to="/contact" className="btn btn-teal">
          Start a conversation
        </Link>
      </div>

      <VideoModal open={Boolean(modalVideo)} onClose={() => setModalVideo(null)} videoUrl={modalVideo} />
    </div>
  )
}
