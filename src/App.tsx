import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import './index.css'

const STUDIO_BG = '#f5f2ee'

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Studio', href: '#studio' },
  { label: 'About', href: '#about' },
  { label: 'Journal', href: '#journal' },
  { label: 'Reach Us', href: '#reach-us' },
]

const JOURNAL_BG = '#faf8f5'

const JOURNAL_POSTS = [
  {
    image: '/kelly-sikkema-HwU5H9Y6aL8-unsplash.webp',
    category: 'Process',
    title: 'On designing for silence',
    excerpt: 'Why restraint is the hardest — and most rewarding — skill in digital craft.',
    date: 'Mar 2026',
    read: '6 min read',
  },
  {
    image: '/norman-hermle-MMqbhMWpqg8-unsplash.webp',
    category: 'Design',
    title: 'The myth of the blank canvas',
    excerpt: 'How working within tight constraints consistently produces better creative outcomes.',
    date: 'Feb 2026',
    read: '4 min read',
  },
  {
    image: '/joey-nicotra-C9qBZ13m6aI-unsplash.webp',
    category: 'Culture',
    title: 'Working slowly in a fast world',
    excerpt: 'A meditation on pace, intention, and why the best studios refuse to rush.',
    date: 'Jan 2026',
    read: '5 min read',
  },
]

const STUDIO_STATS = [
  { value: 'Est. 2011', label: 'Founded' },
  { value: '200+', label: 'Projects Delivered' },
  { value: '#1', label: 'Rated in the City' },
]

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) })

    // Intercept all anchor clicks and hand them to Lenis
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (anchor) {
        e.preventDefault()
        lenis.scrollTo(anchor.getAttribute('href') as string, { offset: 0 })
      }
    }
    document.addEventListener('click', handleClick)

    let rafId: number
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      document.removeEventListener('click', handleClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  // Scroll-triggered entry animations
  useEffect(() => {
    const els = document.querySelectorAll('[data-animate]')
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="w-full overflow-x-hidden">

      {/* Mobile nav overlay — at root to avoid stacking-context clipping */}
      <div className={`mobile-nav-overlay${isMenuOpen ? ' open' : ''}`}>
        <button
          className="mobile-nav-close"
          aria-label="Close menu"
          onClick={() => setIsMenuOpen(false)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.5rem', color: 'hsl(var(--foreground))', marginBottom: '1rem' }}>
          Moonwave<sup style={{ fontSize: '0.6rem' }}>®</sup>
        </span>

        <ul style={{ listStyle: 'none', textAlign: 'center' }}>
          {NAV_LINKS.map((link) => (
            <li key={link.label} style={{ marginBottom: '1.75rem' }}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: '2.25rem',
                  color: link.active ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                  textDecoration: 'none',
                  letterSpacing: '-0.5px',
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="liquid-glass rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
          style={{
            color: 'hsl(var(--foreground))',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            padding: '0.875rem 2.5rem',
            background: 'rgba(255,255,255,0.01)',
            marginTop: '1rem',
          }}
        >
          Begin Journey
        </button>
      </div>

      {/* ════════════════════════════════════════════════
          HERO — dark, cinematic, centered
      ════════════════════════════════════════════════ */}
      <div
        id="home"
        className="relative min-h-screen w-full overflow-hidden"
        style={{ backgroundColor: 'hsl(var(--background))' }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>


        <div
          className="relative"
          style={{ zIndex: 10, paddingLeft: '2rem', paddingRight: '2rem' }}
        >
          {/* Nav */}
          <nav style={{ marginTop: '1.5rem' }}>
            <div
              className="grid items-center px-6 py-6 w-full sm:px-10 sm:py-8"
              style={{ gridTemplateColumns: '1fr auto 1fr' }}
            >
              <span
                className="text-2xl sm:text-3xl tracking-tight select-none"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  color: 'hsl(var(--foreground))',
                }}
              >
                Moonwave<sup className="text-xs">®</sup>
              </span>

              {/* Desktop nav links */}
              <ul className="nav-links-desktop flex items-center justify-center gap-8 list-none">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-200 cursor-pointer"
                      style={{
                        color: link.active
                          ? 'hsl(var(--foreground))'
                          : 'hsl(var(--muted-foreground))',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        'hsl(var(--foreground))')
                      }
                      onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color = link.active
                        ? 'hsl(var(--foreground))'
                        : 'hsl(var(--muted-foreground))')
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-end gap-3">
                {/* Desktop CTA */}
                <button
                  className="nav-cta-desktop liquid-glass rounded-full text-sm cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
                  style={{
                    color: 'hsl(var(--foreground))',
                    fontFamily: 'var(--font-body)',
                    padding: '0.625rem 1.5rem',
                    background: 'rgba(255,255,255,0.01)',
                  }}
                >
                  Begin Journey
                </button>

                {/* Mobile hamburger */}
                <button
                  className="nav-hamburger"
                  aria-label="Open menu"
                  onClick={() => setIsMenuOpen(true)}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </svg>
                </button>
              </div>
            </div>
          </nav>

          {/* Hero content — pinned to top ~20% of viewport */}
          <section
            className="relative flex flex-col items-center text-center px-10"
            style={{ zIndex: 10, paddingTop: '2.5rem', paddingBottom: '2rem' }}
          >
            <h1
              className="animate-fade-rise font-normal"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 'clamp(2.75rem, 8vw, 5.5rem)',
                lineHeight: 0.95,
                letterSpacing: '-2.46px',
                maxWidth: '80rem',
                color: 'hsl(var(--foreground))',
              }}
            >
              Craft that speaks{' '}
              <em className="not-italic" style={{ color: 'hsl(var(--muted-foreground))' }}>
                louder
              </em>{' '}
              than{' '}
              <em className="not-italic" style={{ color: 'hsl(var(--muted-foreground))' }}>
                the noise.
              </em>
            </h1>

            <p
              className="animate-fade-rise-delay leading-relaxed text-base sm:text-lg"
              style={{
                marginTop: '1rem',
                color: 'hsl(var(--muted-foreground))',
                maxWidth: '42rem',
                fontFamily: 'var(--font-body)',
              }}
            >
              A creative studio for founders, brands, and visionaries who build
              with intention. We craft brands and digital experiences where depth
              outlasts the moment — and the work shows it.
            </p>

          </section>
        </div>

        {/* Button pinned to bottom of hero */}
        <div
          className="absolute bottom-10 left-0 right-0 flex justify-center"
          style={{ zIndex: 10 }}
        >
          <button
            className="animate-fade-rise-delay-2 liquid-glass rounded-full text-base cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
            style={{
              color: 'hsl(var(--foreground))',
              fontFamily: 'var(--font-body)',
              padding: '1rem 2rem',
              background: 'rgba(255,255,255,0.01)',
            }}
          >
            Begin Journey
          </button>
        </div>
      </div>





      {/* ════════════════════════════════════════════════
          STUDIO — warm editorial split, same brand DNA
      ════════════════════════════════════════════════ */}
      <div
        id="studio"
        className="w-full overflow-hidden studio-section"
        style={{ backgroundColor: STUDIO_BG }}
      >
        {/* LEFT — editorial panel */}
        <div
          className="flex flex-col justify-between studio-left-panel"
          style={{ backgroundColor: STUDIO_BG }}
        >
          {/* Top: eyebrow — same tracking style as hero subtext */}
          <div data-animate="fade" className="flex items-start justify-between">
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#aaa',
              }}
            >
              Studio — 02
            </span>
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: '5rem',
                lineHeight: 1,
                color: '#e8e4df',
                userSelect: 'none',
              }}
            >
              02
            </span>
          </div>

          {/* Headline — same Instrument Serif, same muted-em pattern */}
          <div>
            <h2
              data-animate="rise"
              data-delay="1"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 'clamp(2.8rem, 4vw, 4.5rem)',
                lineHeight: 1.0,
                letterSpacing: '-1.5px',
                color: '#111',
                fontWeight: 400,
                marginBottom: '2rem',
              }}
            >
              The best studio
              <br />
              <em style={{ fontStyle: 'normal', color: '#aaa' }}>in the city.</em>
            </h2>

            <p
              data-animate="rise"
              data-delay="2"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
                lineHeight: 1.8,
                color: '#666',
                maxWidth: '26rem',
                marginBottom: '3rem',
              }}
            >
              Nestled in the creative quarter, Moonwave Studio is a sanctuary
              of precision tools, open light, and deliberate quiet. From concept
              to completion, every project is treated as a singular act of craft.
            </p>

            {/* Stats — Instrument Serif numerals matching hero's display tone */}
            <div
              data-animate="rise"
              data-delay="3"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                borderTop: '1px solid #d8d3cd',
                marginBottom: '3rem',
              }}
            >
              {STUDIO_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '1.5rem 0',
                    borderRight: i < STUDIO_STATS.length - 1 ? '1px solid #d8d3cd' : 'none',
                    paddingLeft: i > 0 ? '1.5rem' : '0',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontSize: '1.75rem',
                      color: '#111',
                      lineHeight: 1,
                      marginBottom: '0.3rem',
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#aaa',
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA — liquid-glass-dark mirrors the hero's glass button */}
          <div data-animate="rise" data-delay="4" className="flex items-center gap-6">
            <button
              className="liquid-glass-dark rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                letterSpacing: '0.03em',
                color: '#111',
                padding: '0.75rem 2rem',
                background: 'rgba(0,0,0,0.04)',
              }}
            >
              Tour the Studio
            </button>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: '#aaa',
                letterSpacing: '0.02em',
              }}
            >
              Open Mon – Sat, 9am – 7pm
            </span>
          </div>
        </div>

        {/* RIGHT — photo, no overlay */}
        <div className="relative overflow-hidden studio-img-col">
          <img
            src="/dylan-mcleod-VRdZBLqnoMU-unsplash.webp"
            alt="Moonwave Studio interior"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          ABOUT — dark, inverted split (photo left, text right)
      ════════════════════════════════════════════════ */}
      <div
        id="about"
        className="relative w-full overflow-hidden about-section"
        style={{ backgroundColor: 'hsl(var(--background))' }}
      >

        {/* LEFT — portrait photo with dark vignette */}
        <div className="relative overflow-hidden about-img-col">
          <img
            src="/albert-dera-ILip77SbmOE-unsplash.webp"
            alt="Moonwave — about"
            className="w-full h-full object-cover"
            style={{ zIndex: 0, objectPosition: 'top' }}
          />
          {/* subtle dark overlay to marry the photo to the dark theme */}
          <div
            className="absolute inset-0"
            style={{
              zIndex: 1,
              background:
                'linear-gradient(to right, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.45) 100%)',
            }}
          />
        </div>

        {/* RIGHT — dark text panel */}
        <div
          className="relative flex flex-col justify-center about-right-panel"
          style={{
            zIndex: 3,
            backgroundColor: 'hsl(var(--background))',
          }}
        >
          {/* Eyebrow */}
          <div data-animate="fade" className="flex items-start justify-between">
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              About — 03
            </span>
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: '5rem',
                lineHeight: 1,
                color: 'rgba(255,255,255,0.06)',
                userSelect: 'none',
              }}
            >
              03
            </span>
          </div>

          {/* Pull quote + body */}
          <div>
            <h2
              data-animate="rise"
              data-delay="1"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 'clamp(2.4rem, 3.5vw, 4rem)',
                lineHeight: 1.05,
                letterSpacing: '-1.5px',
                fontWeight: 400,
                color: 'hsl(var(--foreground))',
                marginBottom: '2rem',
                maxWidth: '28rem',
              }}
            >
              We believe great work
              <br />
              <em className="not-italic" style={{ color: 'hsl(var(--muted-foreground))' }}>
                is born in stillness.
              </em>
            </h2>

            <p
              data-animate="rise"
              data-delay="2"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
                lineHeight: 1.8,
                color: 'hsl(var(--muted-foreground))',
                maxWidth: '26rem',
                marginBottom: '1.5rem',
              }}
            >
              Moonwave was founded on a single conviction — that the best ideas
              don't come from noise, but from clarity. We are a small, deliberate
              team of designers, strategists, and builders who choose depth over
              volume, every time.
            </p>

            <p
              data-animate="rise"
              data-delay="3"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
                lineHeight: 1.8,
                color: 'hsl(var(--muted-foreground))',
                maxWidth: '26rem',
                marginBottom: '3rem',
              }}
            >
              Based in the city's creative quarter, we work with founders,
              brands, and visionaries who are building things that matter —
              and who want the craft to show.
            </p>

            {/* Divider detail */}
            <div
              data-animate="fade"
              data-delay="4"
              style={{
                width: '2.5rem',
                height: '1px',
                backgroundColor: 'hsl(var(--border))',
                marginBottom: '2rem',
              }}
            />

            {/* Small team note */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'hsl(var(--muted-foreground))',
                marginBottom: '2rem',
                opacity: 0.6,
              }}
            >
              A team of 12 · Design, technology & strategy
            </p>

            {/* CTA — tucked right after the content */}
            <button
              data-animate="rise"
              data-delay="5"
              className="liquid-glass rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                letterSpacing: '0.03em',
                color: 'hsl(var(--foreground))',
                padding: '0.75rem 2rem',
                background: 'rgba(255,255,255,0.01)',
              }}
            >
              Meet the Team
            </button>
          </div>
        </div>
      </div>



      {/* ════════════════════════════════════════════════
          JOURNAL — light, editorial card grid
      ════════════════════════════════════════════════ */}
      <div
        id="journal"
        className="relative w-full"
        style={{ backgroundColor: JOURNAL_BG }}
      >

        <div
          className="relative journal-section-pad"
          style={{ zIndex: 2 }}
        >
          {/* Section header */}
          <div
            className="flex items-end justify-between"
            style={{ marginBottom: '3.5rem' }}
          >
            <div>
              <p
                data-animate="rise"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#aaa',
                  marginBottom: '1rem',
                }}
              >
                Journal — 04
              </p>
              <h2
                data-animate="rise"
                data-delay="1"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 'clamp(2.4rem, 4vw, 3.5rem)',
                  lineHeight: 1.0,
                  letterSpacing: '-1.5px',
                  fontWeight: 400,
                  color: '#111',
                }}
              >
                Thoughts from{' '}
                <em style={{ fontStyle: 'normal', color: '#aaa' }}>the studio.</em>
              </h2>
            </div>

            <a
              data-animate="rise"
              data-delay="2"
              href="#"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#aaa',
                textDecoration: 'none',
                borderBottom: '1px solid #d8d3cd',
                paddingBottom: '2px',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = '#111')
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = '#aaa')
              }
            >
              View All
            </a>
          </div>

          {/* Card grid */}
          <div className="journal-grid-cols">
            {JOURNAL_POSTS.map((post, i) => (
              <article
                key={post.title}
                data-animate="rise"
                data-delay={String(i + 1)}
                className="journal-card"
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                }}
              >
                {/* Cover image */}
                <div style={{ height: '240px', overflow: 'hidden' }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                </div>

                {/* Content */}
                <div style={{ padding: '1.75rem 1.75rem 1.5rem' }}>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#bbb',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {post.category}
                  </p>

                  <h3
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontSize: '1.5rem',
                      lineHeight: 1.15,
                      letterSpacing: '-0.5px',
                      fontWeight: 400,
                      color: '#111',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {post.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      lineHeight: 1.7,
                      color: '#888',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <div
                    style={{
                      borderTop: '1px solid #eee',
                      paddingTop: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.72rem',
                        color: '#bbb',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {post.date}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.72rem',
                        color: '#bbb',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {post.read}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          REACH US — dark, split: headline left, form right
          + footer strip at bottom
      ════════════════════════════════════════════════ */}
      <div
        id="reach-us"
        className="relative w-full"
        style={{ backgroundColor: 'hsl(201, 100%, 13%)' }}
      >

        {/* Main content */}
        <div
          className="relative reach-section-content"
          style={{ zIndex: 2 }}
        >
          {/* LEFT — headline + contact details */}
          <div className="reach-left">
            <div>
              <p
                data-animate="rise"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'hsl(var(--muted-foreground))',
                  marginBottom: '1.5rem',
                }}
              >
                Reach Us — 05
              </p>

              <h2
                data-animate="rise"
                data-delay="1"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 'clamp(2.8rem, 4vw, 4.5rem)',
                  lineHeight: 1.0,
                  letterSpacing: '-1.5px',
                  fontWeight: 400,
                  color: 'hsl(var(--foreground))',
                  maxWidth: '22rem',
                  marginBottom: '2rem',
                }}
              >
                Let's build something{' '}
                <em className="not-italic" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  worth remembering.
                </em>
              </h2>

              <p
                data-animate="rise"
                data-delay="2"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9375rem',
                  lineHeight: 1.8,
                  color: 'hsl(var(--muted-foreground))',
                  maxWidth: '22rem',
                }}
              >
                Whether you have a project in mind, a question, or just want
                to say hello — we'd love to hear from you.
              </p>
            </div>

            {/* Contact details */}
            <div data-animate="rise" data-delay="3" style={{ marginTop: '4rem' }}>
              {[
                { label: 'Email', value: 'hello@moonwave.studio' },
                { label: 'Location', value: 'Creative Quarter, New York City' },
                { label: 'Phone', value: '+1 (212) 555 0190' },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    padding: '1rem 0',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'hsl(var(--muted-foreground))',
                      opacity: 0.6,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                      color: 'hsl(var(--foreground))',
                    }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — contact form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col reach-right"
            style={{ gap: '2.5rem' }}
          >
            {/* Form heading */}
            <div data-animate="rise" style={{ marginBottom: '0.5rem' }}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'hsl(var(--muted-foreground))',
                  opacity: 0.6,
                  marginBottom: '0.75rem',
                }}
              >
                Start a conversation
              </p>
              <h3
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.75px',
                  fontWeight: 400,
                  color: 'hsl(var(--foreground))',
                }}
              >
                Tell us what you're{' '}
                <em className="not-italic" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  working on.
                </em>
              </h3>
            </div>

            <div data-animate="rise" data-delay="1" className="form-two-cols">
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'hsl(var(--muted-foreground))',
                    marginBottom: '0.5rem',
                    opacity: 0.6,
                  }}
                >
                  Full Name
                </label>
                <input
                  className="reach-input"
                  type="text"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'hsl(var(--muted-foreground))',
                    marginBottom: '0.5rem',
                    opacity: 0.6,
                  }}
                >
                  Email
                </label>
                <input
                  className="reach-input"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div data-animate="rise" data-delay="2">
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'hsl(var(--muted-foreground))',
                  marginBottom: '0.5rem',
                  opacity: 0.6,
                }}
              >
                Subject
              </label>
              <input
                className="reach-input"
                type="text"
                placeholder="What's this about?"
              />
            </div>

            <div data-animate="rise" data-delay="3">
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'hsl(var(--muted-foreground))',
                  marginBottom: '0.5rem',
                  opacity: 0.6,
                }}
              >
                Message
              </label>
              <textarea
                className="reach-input"
                rows={5}
                placeholder="Tell us about your project..."
                style={{ resize: 'none' }}
              />
            </div>

            <div data-animate="rise" data-delay="4">
              <button
                type="submit"
                className="liquid-glass rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  letterSpacing: '0.03em',
                  color: 'hsl(var(--foreground))',
                  padding: '0.875rem 2.5rem',
                  background: 'rgba(255,255,255,0.01)',
                }}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Footer strip */}
        <div
          className="relative footer-bar"
          style={{
            zIndex: 2,
            borderTop: '1px solid hsl(var(--border))',
            backgroundColor: JOURNAL_BG,
          }}
        >
          <span
            data-animate="fade"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: '1.25rem',
              color: '#888',
              letterSpacing: '-0.5px',
            }}
          >
            Moonwave<sup style={{ fontSize: '0.6rem' }}>®</sup>
          </span>

          <ul data-animate="fade" data-delay="1" className="footer-links-list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'hsl(var(--muted-foreground))',
                    textDecoration: 'none',
                    letterSpacing: '0.02em',
                    opacity: 0.7,
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.7')
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem',
              color: '#888',
              opacity: 0.4,
              letterSpacing: '0.04em',
            }}
          >
            © 2026 Moonwave. All rights reserved.
          </span>
        </div>
      </div>

    </div>
  )
}
