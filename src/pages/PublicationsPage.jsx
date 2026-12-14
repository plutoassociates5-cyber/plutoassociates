import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import PublicFooter from '../components/PublicFooter';
import { WhatsAppPopup } from '../components/PublicUtils';
import { getPublishedArticles } from '../seo';
import { readingTime } from '../utils/storage';
import hero1 from '../assets/hero-1.jpeg';

const CATEGORY_LABELS = {
  general: 'General', fdi: 'FDI & Investment', corporate: 'Corporate Law',
  labor: 'Labor & Employment', energy: 'Energy Law', tax: 'Taxation',
  ip: 'Intellectual Property', litigation: 'Litigation',
  family: 'Family Law', ngo: 'NGO / INGO', nrn: 'NRN & International',
  property: 'Property & Real Estate', realestate: 'Property & Real Estate',
  licensing: 'Licensing & Approvals', criminal: 'Criminal Law',
};

const CATEGORY_ORDER = [
  'fdi', 'corporate', 'licensing', 'property', 'energy', 'labor',
  'tax', 'ip', 'litigation', 'family', 'ngo', 'nrn', 'criminal', 'general',
];

function getCategoryLabel(cat) {
  return CATEGORY_LABELS[cat] || cat;
}

function normalizeCategory(cat) {
  return cat === 'realestate' ? 'property' : cat;
}

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function excerptOf(article) {
  if (article.excerpt) return article.excerpt;
  return article.content ? article.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 140) : '';
}

export default function PublicationsPage() {
  // Initialize synchronously so the prerendered static HTML includes the
  // article list (useEffect never runs during react-dom/server rendering,
  // which left crawlers with the empty "No Publications Yet" state).
  const [articles, setArticles] = useState(() => getPublishedArticles());
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setArticles(getPublishedArticles());
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal-anim').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [articles, filter, query, sort]);

  const categories = useMemo(() => {
    const present = new Set(articles.map((a) => normalizeCategory(a.category)));
    const ordered = CATEGORY_ORDER.filter((c) => present.has(c));
    const extra = [...present].filter((c) => !CATEGORY_ORDER.includes(c));
    return ['all', ...ordered, ...extra];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = articles.filter((a) => {
      if (filter !== 'all' && normalizeCategory(a.category) !== filter) return false;
      if (!q) return true;
      const haystack = [a.title, a.excerpt, getCategoryLabel(a.category), ...(a.tags || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const time = (x) => new Date(x.date || x.createdAt || 0).getTime();
    return list.slice().sort((a, b) => {
      if (sort === 'oldest') return time(a) - time(b);
      if (sort === 'title') return (a.title || '').localeCompare(b.title || '');
      return time(b) - time(a);
    });
  }, [articles, filter, query, sort]);

  return (
    <div>
      <PublicNavbar />

      <section className="relative h-[50vh] min-h-[320px] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: `url(${hero1})` }}>
        <div className="absolute inset-0 bg-gradient-to-br from-navy/88 to-navy/65" />
        <div className="relative z-10 pt-[70px] px-4">
          <div className="text-[0.75rem] font-semibold tracking-[3px] uppercase text-gold mb-3">Publications</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.4rem)] text-white font-bold">Nepal Corporate, FDI &amp; Legal Insights</h1>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[0.75rem] font-semibold tracking-[3px] uppercase text-gold mb-4 text-center justify-center reveal-anim">Our Insights</div>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] text-navy leading-tight mb-5 font-semibold text-center">Legal Updates &amp; Articles</h2>
          <p className="text-base text-text-light max-w-[640px] leading-relaxed mx-auto mb-8 text-center">
            Expert analysis on Nepal's evolving legal landscape. Looking for evergreen step-by-step handbooks instead?
            {' '}<Link to="/guides/" className="text-navy underline underline-offset-2 hover:text-gold">Browse our Guides →</Link>
          </p>

          <div className="max-w-2xl mx-auto mb-6 reveal-anim">
            <label htmlFor="pub-search" className="sr-only">Search publications</label>
            <input
              id="pub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by topic, law, or agency…"
              className="w-full px-4 py-3 border border-light-gray bg-white text-navy text-sm outline-none transition-colors focus:border-gold"
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-8 reveal-anim">
            <div className="flex gap-2 flex-wrap justify-center lg:justify-start" role="group" aria-label="Filter publications by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={filter === cat}
                  className={`px-4 py-2 text-sm border border-light-gray cursor-pointer transition-all duration-200 hover:bg-gold hover:text-navy ${filter === cat ? 'bg-gold text-navy' : 'bg-white text-navy'}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat === 'all' ? 'All' : getCategoryLabel(cat)}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center lg:justify-end gap-2 shrink-0">
              <label htmlFor="pub-sort" className="text-xs uppercase tracking-[1px] text-text-light">Sort</label>
              <select
                id="pub-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-3 py-2 text-sm border border-light-gray bg-white text-navy cursor-pointer outline-none focus:border-gold"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 px-8">
              <h3 className="font-serif text-2xl text-navy mb-2">No matching articles</h3>
              <p className="text-text-body">Try a different keyword or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((article) => (
                <Link
                  key={article.id}
                  to={`/publications/${article.slug}/`}
                  className="group bg-white border border-light-gray transition-all duration-400 hover:shadow-md hover:-translate-y-0.5 reveal-anim text-left w-full no-underline flex flex-col overflow-hidden"
                >
                  {article.featuredImage && (
                    <div className="aspect-[16/9] overflow-hidden bg-off-white">
                      <img
                        src={article.featuredImage}
                        alt={article.featuredImageAlt || article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[0.68rem] text-gold font-semibold uppercase tracking-[1px]">{getCategoryLabel(article.category)}</span>
                      <span className="text-[0.68rem] text-text-light whitespace-nowrap">{readingTime(article.content)} min read</span>
                    </div>
                    <h3 className="font-serif text-lg text-navy mb-2 leading-snug group-hover:text-gold">{article.title}</h3>
                    <p className="text-sm text-text-body leading-relaxed">{excerptOf(article)}…</p>
                    <div className="mt-auto pt-3 text-[0.72rem] text-text-light">
                      <time dateTime={article.date || ''}>{formatDate(article.date)}</time> · {article.authorName}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 lg:py-24 text-center relative overflow-hidden bg-gradient-to-br from-teal to-navy">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] text-white font-semibold mb-4 reveal-anim">Stay Informed</h2>
          <p className="text-white/70 text-base mb-8 max-w-2xl mx-auto reveal-anim">Get the latest legal insights delivered to your inbox.</p>
          <div className="flex justify-center gap-4 flex-wrap relative z-10 reveal-anim">
            <Link to="/contact/" className="inline-flex items-center gap-3 px-8 py-3.5 bg-gold text-navy font-sans text-sm font-semibold border-2 border-gold cursor-pointer transition-all duration-300 hover:bg-navy hover:text-gold no-underline">Subscribe →</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
      <WhatsAppPopup />
    </div>
  );
}
