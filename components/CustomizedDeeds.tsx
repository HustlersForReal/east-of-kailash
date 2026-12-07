import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsAppLink } from './WhatsAppLink';

export function CustomizedDeeds() {
  return (
    <section className="bg-page-bg py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-primary-navy sm:text-4xl">
          Customized Deeds By Experts
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-secondary-text sm:text-base">
          Get your deed drafted and registered by experts of building bye-laws and government regulations. We ensure your deed is never challenged by the government.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppLink
            message="Hello EastOfKailash.com, I Want To Get My Deed Registered."
            className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-primary-navy bg-gold-accent px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-primary-navy hover:text-white sm:w-auto"
          >
            Register My Deed <ArrowRight className="h-4 w-4" />
          </WhatsAppLink>
          <Link
            href="/deeds"
            className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-primary-navy bg-white px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-gold-accent sm:w-auto"
          >
            Explore Deeds <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6">
          <WhatsAppLink
            message="Hello EastOfKailash.com, I Want To Consult An Expert For Property Deed/Document."
            className="inline-flex items-center justify-center border-b-2 border-gold-accent pb-1 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:text-gold-accent"
          >
            Connect With An Expert
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
