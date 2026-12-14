import { ArrowRight } from 'lucide-react';
import { WhatsAppLink } from './WhatsAppLink';

export function ExpertGuideCTA() {
  return (
    <section className="border-y-[3px] border-primary-navy bg-page-bg py-14 text-center sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-accent sm:text-sm">Not Sure?</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-primary-navy sm:text-4xl md:text-5xl">
          Let Our Expert Guide You
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-secondary-text sm:text-base">
          Tell us your property need. Our hyper-local experts will guide you from the first question to the final document.
        </p>
        <WhatsAppLink
          message="Hello EastOfKailash.com, I Need To Consult An Expert."
          className="mt-7 inline-flex items-center gap-2 border-[3px] border-primary-navy bg-gold-accent px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-primary-navy hover:text-white"
        >
          Consult An Expert <ArrowRight className="h-4 w-4" />
        </WhatsAppLink>
      </div>
    </section>
  );
}
