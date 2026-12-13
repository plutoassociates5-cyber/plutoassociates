import { Link } from 'react-router-dom';
import { CORPORATE_SHOWCASE } from '../services/corporateShowcase';

function ServiceCard({ service, index, featured }) {
  const visual = CORPORATE_SHOWCASE[service.slug] || {};
  return (
    <CorporatePictureCard
      to={`/services/${service.slug}/`}
      name={service.name}
      image={visual.image}
      kicker={visual.kicker}
      blurb={visual.blurb}
      index={index}
      featured={featured}
    />
  );
}

export function CorporatePictureCard({
  to,
  name,
  image,
  kicker = 'Corporate',
  blurb,
  index = 0,
  featured = false,
  className = '',
}) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <Link
      to={to}
      className={`group relative overflow-hidden bg-navy border border-white/10 no-underline transition-all duration-500 hover:border-gold/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        featured ? 'md:col-span-2 md:row-span-2' : ''
      } ${className}`}
    >
      <img
        src={image || '/images/corporate-law-nepal.jpg'}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-65 saturate-[0.85] transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-45 group-hover:saturate-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/65 to-navy/10 transition-opacity duration-500 group-hover:from-navy/95 group-hover:via-navy/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(201,168,76,0.18),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="font-serif text-[0.7rem] tracking-[0.22em] text-gold/90">{number}</span>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/55 transition-colors duration-300 group-hover:text-gold">
            {kicker}
          </span>
        </div>

        <div>
          <h3
            className={`font-serif leading-tight text-white transition-colors duration-300 group-hover:text-gold ${
              featured ? 'text-[clamp(1.7rem,2.4vw,2.35rem)]' : 'text-lg sm:text-xl'
            }`}
          >
            {name}
          </h3>
          {blurb && (
            <p
              className={`mt-2.5 text-white/65 leading-relaxed ${
                featured ? 'text-sm sm:text-[0.95rem] max-w-md' : 'text-[0.82rem] line-clamp-2'
              }`}
            >
              {blurb}
            </p>
          )}
          <span className="mt-4 inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold">
            Explore service
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>

      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
    </Link>
  );
}

export default function CorporateServicesShowcase({ group }) {
  if (!group || !group.services.length) return null;

  return (
    <section
      id="group-business"
      className="relative scroll-mt-28 overflow-hidden bg-navy py-16 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #c9a84c 1px, transparent 0)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-0 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 lg:mb-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-8 bg-gold/70" />
              Corporate &amp; Business
            </span>
            <h2 className="mt-5 font-serif text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08] text-white">
              Corporate counsel for every <span className="italic text-gold">stage of growth</span>.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
              {group.intro} The nine services below cover the full company lifecycle, from the first
              registration filing to governance, transactions, contracts and tax.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 lg:flex-col lg:items-end">
            <span className="font-serif text-[0.7rem] uppercase tracking-[0.22em] text-white/40">
              {String(group.services.length).padStart(2, '0')} services
            </span>
            <Link
              to="/contact/"
              className="inline-flex items-center gap-3 border border-gold/40 px-6 py-3 text-sm font-semibold text-gold no-underline transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
            >
              Discuss a corporate matter
              <span>→</span>
            </Link>
          </div>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-3 sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4 lg:gap-4">
          {group.services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
