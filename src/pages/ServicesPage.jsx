import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import PublicFooter from '../components/PublicFooter';
import CorporateServicesShowcase from '../components/CorporateServicesShowcase';
import { WhatsAppPopup } from '../components/PublicUtils';
import hero1 from '../assets/hero-1.jpeg';
import { getServiceGroups } from '../services/store';

export default function ServicesPage() {
  const corporateGroup = getServiceGroups().find((g) => g.id === 'business');
  const total = corporateGroup?.services.length || 0;

  return (
    <div>
      <PublicNavbar />

      <section className="relative flex items-center justify-center text-center bg-cover bg-center py-24 min-h-[360px]" style={{ backgroundImage: `url(${hero1})` }}>
        <div className="absolute inset-0 bg-gradient-to-br from-navy/92 via-navy/80 to-navy/60" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-[3px] bg-gold" />
        <div className="relative z-10 pt-[60px] px-4 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[3px] uppercase text-gold mb-5 px-4 py-1.5 border border-gold/30 rounded-full bg-gold/5">Corporate &amp; Business</span>
          <h1 className="font-serif text-[clamp(2.2rem,5vw,3.6rem)] text-white font-bold mb-5 leading-tight">Corporate and commercial legal services</h1>
          <p className="text-white/75 max-w-xl mx-auto leading-relaxed">
            {total} focused services for companies, investors and founders in Nepal, from incorporation and FDI approvals to governance, contracts and tax.
          </p>
        </div>
      </section>

      <CorporateServicesShowcase group={corporateGroup} />

      <section className="py-14 lg:py-20 bg-navy">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">Corporate counsel</span>
            <h2 className="mt-3 font-serif text-[clamp(1.6rem,3vw,2.3rem)] leading-tight text-white">Speak directly with a corporate lawyer.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">Tell us what you are trying to achieve and we will set out the options, timeline and fee basis before work begins.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link to="/contact/" className="inline-flex items-center gap-2 bg-gold px-6 py-3 font-sans text-sm font-semibold text-navy no-underline transition-colors duration-300 hover:bg-white">Request a consultation</Link>
            <a href="tel:+977-9802356987" className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 font-sans text-sm font-semibold text-white no-underline transition-colors duration-300 hover:border-gold hover:text-gold">Call the office</a>
          </div>
        </div>
      </section>

      <PublicFooter />
      <WhatsAppPopup />
    </div>
  );
}
