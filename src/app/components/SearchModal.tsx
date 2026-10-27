import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { POSTS } from '../content/posts';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = query.trim().length > 0
    ? POSTS.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  // ── Scroll lock ────────────────────────────────────────────────────────────
  // Without this the article keeps scrolling under the dialog: on a phone any
  // drag starting outside the input moves the page behind and the reader loses
  // their place.
  //
  // `overflow: hidden` on the body alone is NOT enough — it was tried first and
  // the page still scrolled. iOS Safari ignores it for touch scrolling, so the
  // body has to actually leave the scroll flow via position: fixed, with the
  // current offset held in `top` and restored on close.
  //
  // paddingRight compensates for the scrollbar the lock removes. Without it the
  // page jumps sideways by the scrollbar width every time search opens on a
  // desktop that draws classic scrollbars. It computes to 0 where scrollbars
  // are overlays, so it costs nothing on mobile or macOS.
  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const scrollY = window.scrollY;
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      paddingRight: body.style.paddingRight,
    };

    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;

    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.left = previous.left;
      body.style.right = previous.right;
      body.style.paddingRight = previous.paddingRight;
      // Restoring the offset has to be instant, or the page visibly rewinds.
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    };
  }, [open]);

  // Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose(); // toggle handled by parent
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleSelect = (slug: string) => {
    navigate(`/blog/${slug}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed top-[18vh] left-1/2 -translate-x-1/2 z-50
                       w-full max-w-xl mx-auto px-4"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Search input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
                <Search size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search posts, topics…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="flex-1 outline-none text-gray-900 placeholder-gray-400 bg-transparent"
                  style={{ fontSize: '1rem' }}
                />
                <button onClick={onClose} className="text-gray-400 hover:text-album-blue transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Results */}
              {results.length > 0 && (
                <ul className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                  {results.map(post => (
                    <li key={post.slug}>
                      <button
                        onClick={() => handleSelect(post.slug)}
                        className="w-full text-left px-5 py-4 hover:bg-gray-50
                                   flex items-start gap-4 transition-colors group"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-900 group-hover:text-album-blue truncate">
                            {post.title}
                          </p>
                          <p className="text-sm text-gray-500 truncate mt-0.5">
                            {post.date}
                          </p>
                        </div>
                        <ArrowRight
                          size={16}
                          className="text-gray-300 group-hover:text-album-blue flex-shrink-0 mt-1 transition-colors"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {query.trim().length > 0 && results.length === 0 && (
                <div className="px-5 py-8 text-center text-sm text-gray-400">
                  No results for "{query}"
                </div>
              )}

              {query.trim().length === 0 && (
                <div className="px-5 py-4 text-xs text-gray-400 flex items-center justify-between">
                  <span>Search across all posts</span>
                  {/* Touch devices have no ⌘, so the shortcut is a promise the
                      hardware cannot keep. Hidden below sm rather than removed —
                      it is still the fastest way in on a keyboard. */}
                  <span className="hidden sm:flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500">⌘</kbd>
                    <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500">K</kbd>
                    <span className="ml-1">to toggle</span>
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
