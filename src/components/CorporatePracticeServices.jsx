import { CorporatePictureCard } from './CorporateServicesShowcase';
import { CORPORATE_PRACTICE_VISUALS } from '../services/corporateShowcase';

export default function CorporatePracticeServices({ services, heading }) {
  if (!services || services.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-serif text-2xl text-navy">
          {heading || 'Our Corporate & Commercial Services'}
        </h2>
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold">
          {String(services.length).padStart(2, '0')} services
        </span>
      </div>

      <div className="grid auto-rows-[220px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {services.map((name, index) => {
          const visual = CORPORATE_PRACTICE_VISUALS[index] || CORPORATE_PRACTICE_VISUALS[0];
          return (
            <CorporatePictureCard
              key={name}
              to={visual.to}
              name={name}
              image={visual.image}
              kicker={visual.kicker}
              blurb={visual.blurb}
              index={index}
            />
          );
        })}
      </div>
    </div>
  );
}
