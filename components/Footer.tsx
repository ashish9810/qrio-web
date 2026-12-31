import Link from 'next/link'
import { CONTACT_EMAIL, FOOTER, LEGAL_LINKS, SOCIAL_LINKS } from '@/lib/content'
import { hasPublishedPosts } from '@/lib/blog'

export default function Footer() {
  const social = [
    { label: 'Instagram', href: SOCIAL_LINKS.instagram },
    { label: 'YouTube', href: SOCIAL_LINKS.youtube },
    { label: 'X', href: SOCIAL_LINKS.x },
  ].filter((link) => link.href)

  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <div className="mx-auto flex max-w-[1100px] flex-wrap justify-between gap-5 px-5">
        <div>
          <strong className="text-ink">Qrio.</strong> {FOOTER.tagline}
        </div>
        <ul className="flex flex-wrap gap-5">
          {social.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/watch" className="hover:text-ink">
              Watch
            </Link>
          </li>
          <li>
            <Link href="/explainers" className="hover:text-ink">
              Stories
            </Link>
          </li>
          <li>
            <Link href="/learn/book/psychology-of-money" className="hover:text-ink">
              Book summary
            </Link>
          </li>
          <li>
            <Link href="/learn/case/netflix" className="hover:text-ink">
              Case study
            </Link>
          </li>
          <li>
            <Link href="/press" className="hover:text-ink">
              Press
            </Link>
          </li>
          {hasPublishedPosts() && (
            <li>
              <Link href="/blog" className="hover:text-ink">
                Blog
              </Link>
            </li>
          )}
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ink">
              Contact
            </a>
          </li>
          <li>
            <a href={LEGAL_LINKS.privacy} className="hover:text-ink">
              Privacy
            </a>
          </li>
          <li>
            <a href={LEGAL_LINKS.terms} className="hover:text-ink">
              Terms
            </a>
          </li>
        </ul>
      </div>
      {/* Launch directory badges (Launch Orbit, Newly Startup, SaaSCity). Kept small and last so they never compete with the app links. */}
      <div className="mx-auto mt-6 flex max-w-[1100px] flex-wrap items-center gap-4 px-5">
        <a href="https://launchorbit.co" target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://launchorbit.co/api/badge?theme=light&v=10"
            alt="View this product on Launch Orbit"
            width={240}
            height={64}
            loading="lazy"
          />
        </a>
        <a
          href="https://newlystartup.com/"
          data-ld="457ed842bca4efba79c99996c799bd1f"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Featured on Newly Startup"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 13, boxSizing: 'border-box', width: 280, maxWidth: '100%', minHeight: 76, padding: '11px 16px 11px 12px', border: '1px solid #E8E1F5', borderRadius: 14, background: 'linear-gradient(135deg,#FFFFFF 0%,#F8F6FF 100%)', textDecoration: 'none', fontFamily: 'Arial,Helvetica,sans-serif', boxShadow: '0 3px 12px rgba(77,49,130,.07)' }}
        >
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, flex: '0 0 48px', borderRadius: 11, background: '#FFFFFF', border: '1px solid #EEE8FA', overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://newlystartup.com/wp-content/uploads/2026/11/newly-startup-rocket-mark.svg"
              alt="Newly Startup logo"
              width={42}
              height={42}
              loading="lazy"
              style={{ display: 'block', width: 42, height: 42, objectFit: 'contain', border: 0 }}
            />
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 5, minWidth: 0, lineHeight: 1.15 }}>
            <span style={{ fontSize: 9, letterSpacing: '1.5px', fontWeight: 700, color: '#9186A8', whiteSpace: 'nowrap' }}>FEATURED ON</span>
            <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-.4px', whiteSpace: 'nowrap' }}>
              <span style={{ color: '#30234F' }}>Newly</span>
              <span style={{ color: '#7650D8' }}>Startup</span>
            </span>
          </span>
        </a>
        <a href="https://saascity.io" target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://saascity.io/badges/featured-dark.svg" alt="Featured on SaaSCity" width="150" height="54" />
        </a>
      </div>
    </footer>
  )
}
