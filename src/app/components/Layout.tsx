import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { Menu, X, Search, Link2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { SearchModal } from './SearchModal';
import { AnchorNav } from './AnchorNav';

const NAV_LINKS = [
  { to: '/',         label: 'Home',     exact: true },
  { to: '/about',    label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog',     label: 'Blog' },
];

const FOOTER_PAGES = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog',     label: 'Blog' },
];

const FOOTER_CONNECT = [
  { href: 'https://www.linkedin.com/in/seungjohan/', label: 'LinkedIn', external: true },
  { href: 'mailto:seungjohan.kr@gmail.com',          label: 'Email',    external: false },
  { href: 'https://github.com/seungjohan',            label: 'GitHub',   external: true },
  { href: 'https://seungjohan.github.io/resume/', label: 'Resume',   external: true },
];

export default function Layout() {
  const location  = useLocation();
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [scrolled,    setScrolled]    = useState(false);

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  // ── Scroll on navigation ───────────────────────────────────────────────────
  // A hash has to win over scroll-to-top. This effect used to scroll to 0
  // unconditionally, including on first mount, so opening a copied heading link
  // (/blog/post#some-heading) undid the browser's own jump and landed at the top
  // of the article instead.
  //
  // Scrolling once is not enough either: the article grows by ~900px after first
  // paint as motion reveals run and images load, which moves the target several
  // hundred pixels down. So re-align each frame until the target's position holds
  // still, then stop. Offset comes from the heading's own scroll-margin-top, so
  // the sticky 64px header never covers it.
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const id = decodeURIComponent(location.hash.slice(1));
    let raf = 0;
    let frames = 0;
    let lastTop = -1;
    let stable = 0;

    const align = () => {
      const el = document.getElementById(id);
      if (el) {
        const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
        if (top === lastTop) {
          stable += 1;
        } else {
          stable = 0;
          lastTop = top;
          const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
          window.scrollTo({ top: Math.max(0, top - offset), behavior: 'instant' });
        }
      }
      frames += 1;
      // Give up after ~3s so a bad id can never spin forever.
      if (stable < 8 && frames < 180) raf = requestAnimationFrame(align);
    };

    raf = requestAnimationFrame(align);
    return () => cancelAnimationFrame(raf);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    } catch {
      toast.error('Could not copy link');
    }
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Toaster position="top-center" richColors />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <AnchorNav />

      {/* ── HEADER ───────────────────────────────────────────────────────── */}
      {/* Both states draw their divider with box-shadow, never border-b.
          A border occupies layout: the header measured 65px with it and 64px
          without, so the whole document changed height by 1px every time the
          scroll threshold was crossed. That shifted content under the reader,
          and it compounded against the search dialog's scroll lock — locking
          the body reset scrollY to 0, the border came back, and each open/close
          lost a pixel of scroll position. A shadow paints in the same place
          without taking up space, so the rule stays put and only its colour
          changes. Do not put border-b back on this element. */}
      <header
        className={`sticky top-0 z-40 bg-paper transition-shadow duration-300
          ${scrolled ? 'shadow-[0_1px_0_rgba(0,0,0,0.08)]' : 'shadow-[0_1px_0_var(--rule)]'}`}
      >
        <div className="max-w-5xl mx-auto px-8 h-16 flex items-center justify-between gap-6">

          {/* Left: Name */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
            className="font-serif text-ink hover:opacity-60 transition-opacity flex-shrink-0 inline-flex items-center min-h-11"
            style={{ fontSize: '1rem', letterSpacing: '-0.01em' }}
          >
            Seungjo Han
          </Link>

          {/* Right: Desktop nav + actions */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ to, label, exact }) => (
              <Link
                key={to}
                to={to}
                onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                className={`transition-colors text-sm ${
                  isActive(to, exact)
                    ? 'text-ink'
                    : 'text-ink-2 hover:text-album-blue'
                }`}
              >
                {label}
              </Link>
            ))}

            <span className="w-px h-4 bg-rule" />

            {/* The icon buttons sit in their own group at gap-0 so each can be a
                full 44px target without the nav's gap-6 pushing them apart. The
                glyph stays 17px; only the hit area grows. */}
            <div className="flex items-center -mr-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="text-ink-2 hover:text-album-blue transition-colors flex items-center justify-center w-11 h-11"
                aria-label="Search"
                title="Search (⌘K)"
              >
                <Search size={17} />
              </button>

              <button
                onClick={copyLink}
                className="text-ink-2 hover:text-album-blue transition-colors flex items-center justify-center w-11 h-11"
                aria-label="Copy link"
                title="Copy link"
              >
                <Link2 size={17} />
              </button>
            </div>
          </nav>

          {/* Mobile: search + hamburger */}
          {/* gap-0 on purpose: at 44px each the buttons already carry their own
              visual separation, and any gap here would push three targets past
              the edge on a 375px screen. */}
          <div className="flex md:hidden items-center -mr-3">
            {/* Closing the menu is not optional: both overlays render at once
                otherwise, and dismissing search drops the reader back into a
                nav they did not leave open. */}
            <button
              onClick={() => { setMobileOpen(false); setSearchOpen(true); }}
              className="text-ink-2 hover:text-album-blue transition-colors flex items-center justify-center w-11 h-11"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <button
              onClick={copyLink}
              className="text-ink-2 hover:text-album-blue transition-colors flex items-center justify-center w-11 h-11"
              aria-label="Copy link"
            >
              <Link2 size={18} />
            </button>
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="text-ink-2 hover:text-album-blue transition-colors flex items-center justify-center w-11 h-11"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="md:hidden border-t border-rule bg-paper overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* This is the site's ONLY navigation on a phone, and each link
                  used to render 20px tall — under half the 44px standard, on
                  the one control a mobile visitor has to have. The height now
                  comes from min-h-11 on a flex row rather than from the text
                  box, so the type stays text-sm and only the hit area grows.
                  gap-4 is gone for the same reason: the padding supplies the
                  rhythm now, and keeping both made the drawer 100px taller. */}
              <div className="max-w-5xl mx-auto px-8 py-2 flex flex-col">
                {NAV_LINKS.map(({ to, label, exact }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                    className={`flex items-center min-h-11 text-sm transition-colors ${
                      isActive(to, exact) ? 'text-ink' : 'text-ink-2'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── MAIN ─────────────────────────────────────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-rule mt-20">
        <div className="max-w-5xl mx-auto px-8 pt-12 pb-8">

          {/* Top row: identity left · page+connect right */}
          <div className="flex flex-col sm:flex-row sm:justify-between gap-10 mb-12">

            {/* Left — identity */}
            <div>
              <p
                className="font-serif text-ink mb-1"
                style={{ fontSize: '0.95rem', fontWeight: 400, letterSpacing: '-0.01em' }}
              >
                Seungjo Han
              </p>
              <p className="text-ink-2" style={{ fontSize: '0.875rem' }}>
                Product Manager
              </p>
              <div className="flex flex-col mt-1" style={{ gap: '0.2rem' }}>
                {['Writer', 'Composer', 'Triathlete', 'Multilingual learner'].map(t => (
                  <p key={t} className="text-ink-2" style={{ fontSize: '0.875rem' }}>{t}</p>
                ))}
              </div>
            </div>

            {/* Right — two link columns */}
            <div className="flex gap-12 sm:gap-16">

              {/* Pages column */}
              <div>
                <p
                  className="text-ink-2 uppercase mb-4"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}
                >
                  Pages
                </p>
                {/* 44px rows on a phone, the old 21px + gap-2.5 on a pointer.
                    Footer links measured 21px tall on every page — fine for a
                    mouse, half the standard for a thumb. The height is scoped
                    below sm: so the desktop footer's rhythm is unchanged. */}
                <nav className="flex flex-col gap-0 sm:gap-2.5">
                  {FOOTER_PAGES.map(({ to, label }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                      className="flex items-center min-h-11 sm:min-h-0 text-ink-2 hover:text-album-blue transition-colors"
                      style={{ fontSize: '0.875rem' }}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Connect column */}
              <div>
                <p
                  className="text-ink-2 uppercase mb-4"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}
                >
                  Connect
                </p>
                <nav className="flex flex-col gap-0 sm:gap-2.5">
                  {FOOTER_CONNECT.map(({ href, label, external }) => (
                    <a
                      key={label}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="flex items-center min-h-11 sm:min-h-0 text-ink-2 hover:text-album-blue transition-colors"
                      style={{ fontSize: '0.875rem' }}
                    >
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Bottom — copyright centered */}
          <div className="border-t border-rule pt-6 flex justify-center">
            <p className="text-xs text-ink-2">
              © 2026 Seungjo Han. All rights reserved.
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
