import { Link } from 'react-router-dom';
import {
  CORPORATE_SHOWCASE,
  groupCorporateServicesByPhase,
  orderCorporateServices,
} from '../services/corporateShowcase';

function ServiceCard({ service, index }) {
  const visual = CORPORATE_SHOWCASE[service.slug] || {};
  return (
    <CorporatePictureCard
      to={`/services/${service.slug}/`}
      name={service.name}
      image={visual.image}
      kicker={visual.kicker}
      blurb={visual.blurb}
      index={index}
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
  className = '',
}) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <Link
      to={to}
      className={`group flex h-full flex-col overflow-hidden border border-[#dfe3e8] bg-white no-underline transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_18px_40px_rgba(15,30,55,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#e9edf1]">
        <img
          src={image || '/images/corporate-law-team-meeting.jpg'}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover saturate-[0.88] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:saturate-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 border border-white/20 bg-white/95 px-2.5 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy">
          {kicker}
        </span>
      </div>

      <div className="flex flex-1 flex-col border-t-2 border-transparent p-5 transition-colors duration-300 group-hover:border-gold sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold">
            Service {number}
          </span>
          <span className="h-px w-8 bg-navy/15 transition-colors duration-300 group-hover:bg-gold/60" />
        </div>

        <h3 className="mt-3 font-serif text-[1.08rem] leading-snug text-navy sm:text-[1.18rem]">
          {name}
        </h3>
        {blurb && (
          <p className="mt-2.5 line-clamp-2 text-[0.82rem] leading-relaxed text-text-body">
            {blurb}
          </p>
        )}

        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-navy/60 transition-colors duration-300 group-hover:text-gold">
          Read more
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function CorporateServicesShowcase({ group }) {
  if (!group || !group.services.length) return null;

  const ordered = orderCorporateServices(group.services);
  const phases = groupCorporateServicesByPhase(group.services);

  return (
    <section id="group-business" className="scroll-mt-28 bg-[#f6f7f8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-navy/10 pb-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16 lg:pb-12">
          <div>
            <span className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-8 bg-gold/70" />
              Corporate &amp; Business
            </span>
            <h2 className="mt-5 max-w-[680px] font-serif text-[clamp(2rem,4vw,3.15rem)] leading-[1.08] text-navy">
              Corporate and commercial <span className="italic text-gold">legal services</span>
            </h2>
            <p className="mt-4 max-w-[620px] text-sm leading-relaxed text-text-light sm:text-base">
              Clear, partner-led advice for companies, investors, founders and directors at every
              stage of the business lifecycle in Nepal.
            </p>
          </div>

          <div className="lg:pb-1">
            <p className="text-sm leading-relaxed text-text-body sm:text-[0.95rem]">
              {group.intro} The nine services below are arranged in the order a company usually
              needs them: establish the entity, govern it properly, then test and close transactions.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <span className="font-serif text-3xl leading-none text-navy">
                {String(group.services.length).padStart(2, '0')}
              </span>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-text-light">
                Services
              </span>
              <span className="hidden h-8 w-px bg-navy/10 sm:block" />
              <Link
                to="/contact/"
                className="inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-sm font-semibold text-navy no-underline transition-colors duration-300 hover:text-gold"
              >
                Speak with the team
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-4 lg:mt-6">
          {phases.map((phase) => (
            <section key={phase.id} className="mt-8 lg:mt-10">
              <div className="grid gap-4 border-t border-navy/15 pt-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:items-end sm:gap-10">
                <div className="flex items-start gap-4">
                  <span className="font-serif text-[2rem] leading-none text-gold/80">
                    {phase.number}
                  </span>
                  <div>
                    <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
                      {phase.label}
                    </span>
                    <h3 className="mt-1 font-serif text-[1.25rem] leading-tight text-navy">
                      {phase.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-text-light sm:text-right">
                  {phase.blurb}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {phase.services.map((service) => {
                  const index = ordered.findIndex((item) => item.id === service.id);
                  return <ServiceCard key={service.id} service={service} index={index} />;
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-navy/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-text-body">
            Not sure which service fits? Describe the matter and we will tell you what is required,
            what it costs and how long it should take.
          </p>
          <Link
            to="/contact/"
            className="inline-flex items-center gap-2 self-start border border-navy px-6 py-3 text-sm font-semibold text-navy no-underline transition-colors duration-300 hover:border-gold hover:bg-gold sm:self-auto"
          >
            Request a consultation
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
