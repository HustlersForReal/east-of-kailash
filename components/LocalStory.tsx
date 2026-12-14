import { WhatsAppLink } from './WhatsAppLink';

export function LocalStory() {
  return (
    <section className="bg-page-bg py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-[3px] border-gold-accent bg-primary-navy p-6 text-center sm:p-10">
          <h2 className="mb-8 text-2xl font-extrabold leading-tight text-gold-accent sm:text-4xl">
            अंदर की बात – EastOfKailash.com के साथ
          </h2>

          <div className="space-y-2 text-xl font-bold leading-tight text-white sm:space-y-3 sm:text-3xl">
            <p>Every locality.</p>
            <p>Every block.</p>
            <p>Every lane.</p>
            <p>Every property.</p>
          </div>

          <p className="mt-8 text-2xl font-extrabold text-gold-accent sm:text-4xl">
            Has a story&hellip;
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-white sm:text-lg">
            Know the insights before you invest.
          </p>

          <div className="mt-8">
            <WhatsAppLink
              message="Hello EastOfKailash.com, I Want To Connect With A Local Expert."
              className="inline-flex items-center justify-center border-2 border-gold-accent px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-gold-accent transition-colors hover:bg-gold-accent hover:text-primary-navy sm:text-base"
            >
              Connect with a local expert
            </WhatsAppLink>
          </div>

          <div className="my-8 border-t border-white/20" />

          <h3 className="text-lg font-bold leading-snug text-white sm:text-2xl">
            Already searched and shortlisted a property?
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            Whether you found it through your own dealer, another broker or directly from the owner, know the local story before you commit.
          </p>
        </div>
      </div>
    </section>
  );
}
