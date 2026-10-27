import { useSearchParams, useNavigate } from 'react-router';
import { POSTS, type Post } from '../content/posts';
import { buildMeta } from '../components/SEO';

export const meta = () =>
  buildMeta({
    title: 'Blog',
    description:
      "A man who hasn't figured out how to live his life yet, but is trying to make it as colorful and diverse as possible.",
    path: '/blog',
  });

const ALL_TAGS = ['Startup', 'Technology', 'Product', 'Design', 'Life', 'Korea', 'Identity', 'Travel'];

// "April 15, 2026" → "Apr 15, 2026"
function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTags = searchParams.getAll('tag');
  const navigate = useNavigate();
  const allPosts = POSTS;

  const toggleTag = (tag: string) => {
    const nextTags = selectedTags.includes(tag)
      ? selectedTags.filter(selected => selected !== tag)
      : [...selectedTags, tag];

    const nextParams = new URLSearchParams();
    nextTags.forEach(selected => nextParams.append('tag', selected));
    setSearchParams(nextParams);
  };

  const filtered = selectedTags.length > 0
    ? allPosts.filter(p => selectedTags.every(tag => p.tags.includes(tag)))
    : allPosts;

  return (
    <section className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <h1 className="font-serif text-ink mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 400, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
        Blog
      </h1>
      <div className="text-gray-500 mb-10 space-y-4" style={{ fontSize: '0.95rem' }}>
        <p>
          A man who hasn't figured out how to live his life yet, but is trying to make it as colorful and diverse as possible.
        </p>
        <p>
          My Personas: Writer, Ex-founder, Dokdo security police, Product manager, Software engineer, Multilingual learner (Korean, English, Español, and Français), Triathlete, Pianist, Composer, Gardener, Cook, Son, and Brother
        </p>
      </div>

      {/* Tag filter */}
      <div className="mb-12 flex flex-wrap gap-2">
        <button
          onClick={() => setSearchParams({})}
          className={`inline-flex items-center min-h-11 sm:min-h-0 px-4 py-1.5 rounded-full text-sm transition-colors border ${
            selectedTags.length === 0
              ? 'bg-navy text-white border-navy hover:bg-album-blue hover:border-album-blue'
              : 'bg-white text-gray-600 border-gray-200 hover:border-album-blue hover:text-album-blue'
          }`}
        >
          All
        </button>
        {ALL_TAGS.map(tag => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`inline-flex items-center min-h-11 sm:min-h-0 px-4 py-1.5 rounded-full text-sm transition-colors border ${
              selectedTags.includes(tag)
                ? 'bg-navy text-white border-navy hover:bg-album-blue hover:border-album-blue'
                : 'bg-white text-gray-600 border-gray-200 hover:border-album-blue hover:text-album-blue'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Post list */}
      <div className="divide-y divide-gray-100">
        {filtered.map((post: Post) => {
          // No `initial={{ opacity: 0 }}` reveal here. This route is
          // prerendered, so the initial state shipped as inline
          // style="opacity:0" in blog/index.html and the post list was blank
          // with JS off or slow. Same reason Home.tsx carries no motion at all.
          return (
            <article key={post.slug}>
              <div
                className="group block py-8 cursor-pointer"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  navigate(`/blog/${post.slug}`);
                }}
              >
                <h2
                  className="font-serif text-gray-900 group-hover:text-album-blue mb-2 transition-colors"
                  style={{ fontSize: '1.1rem', fontWeight: 400 }}
                >
                  {post.title}
                </h2>
                <p className="text-gray-500 mb-4 leading-relaxed" style={{ fontSize: '0.9rem' }}>
                  {post.excerpt}
                </p>

                {/* Meta row: date · tags                     magazine → */}
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3 flex-wrap">
                    <time className="text-xs text-gray-500">{formatDate(post.date)}</time>
                    <span className="text-gray-200 text-xs">·</span>
                    <div className="flex gap-3">
                      {post.tags.slice(0, 3).map(tag => (
                        <button
                          key={tag}
                          onClick={e => { e.stopPropagation(); toggleTag(tag); }}
                          // 16px tall as written — under WCAG 2.2's 24px floor,
                          // and these are real controls (they toggle the filter)
                          // sitting on top of a clickable card, so a miss doesn't
                          // do nothing, it opens the post. py-3.5 -my-3.5 buys the
                          // hit area back without moving the meta row.
                          className="inline-flex items-center py-3.5 -my-3.5 text-xs text-gray-500 hover:text-album-blue transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
