import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { solutionsData, solutionSlugs } from '@/lib/solutions-data';

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = solutionsData[slug];
  const title = data?.title ?? slug.replace(/-/g, ' ');
  return pageMetadata({
    title: `${title} Property Solutions in 110065`,
    description: `Property solutions for ${title.toLowerCase()} in East of Kailash, Blocks A to G and Pincode 110065. Documentation, verification, mutation, MCD checks and more.`,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = solutionsData[slug];
  if (!data) notFound();

  const label = data.title;
  const bookHref = site.whatsapp(
    `Hello ${site.name}, I am a ${label} and want to book the ${data.package.name}.`
  );
  const consultHref = site.whatsapp(
    `Hello ${site.name}, I am a ${label} and need assistance.`
  );

  return (
    <div className="flex min-h-screen flex-col bg-page-bg">
      {/* Hero */}
      <section className="border-b-[6px] border-gold-accent bg-primary-navy px-4 pb-16 pt-24 text-center text-white md:pb-20">
        <div className="relative z-10">
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            I Am A <span className="text-gold-accent">{label}</span>
          </h1>
          <p className="mb-2 text-lg text-white/80 sm:text-xl md:text-2xl">
            Here&apos;s Everything You Need to secure your transaction.
          </p>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-accent sm:text-base">
            East of Kailash - Blocks A to G - Pincode 110065
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-16 lg:px-8">
          <div className="space-y-12">
            <div>
              <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-primary-navy sm:text-3xl">
                {data.helpHeading}
              </h2>
              <ul className="space-y-3">
                {data.helpWith.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-3 border-[3px] border-primary-navy bg-page-bg p-4 text-sm font-medium text-secondary-text sm:text-base"
                  >
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-gold-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-xl font-extrabold tracking-tight text-primary-navy sm:text-2xl">
                Relevant Services You&apos;ll Need
              </h2>
              <div className="flex flex-wrap gap-3">
                {data.documents.map((doc) => (
                  <Link
                    key={doc.name}
                    href={doc.link}
                    className="border-[3px] border-primary-navy bg-white px-4 py-2 text-sm font-bold uppercase tracking-wide text-primary-navy transition-colors hover:border-gold-accent hover:bg-gold-accent"
                  >
                    {doc.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="border-[3px] border-primary-navy bg-primary-navy p-6 text-white md:p-8">
              <h2 className="mb-4 border-b border-white/20 pb-4 text-xl font-extrabold text-gold-accent sm:text-2xl">
                Specialized Packages
              </h2>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border border-gold-accent/40 bg-white/10 p-4">
                <div>
                  <h3 className="text-lg font-bold">{data.package.name}</h3>
                  <p className="mt-1 text-sm text-white/70">{data.package.description}</p>
                </div>
                <a
                  href={bookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 bg-gold-accent px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:bg-white"
                >
                  Connect Now
                </a>
              </div>
            </div>

            <div className="relative border-[3px] border-primary-navy bg-page-bg p-6 md:p-8">
              <Quote className="absolute left-4 top-4 h-12 w-12 text-gold-accent/20" />
              <h3 className="relative z-10 mb-4 text-lg font-extrabold text-primary-navy sm:text-xl">
                Client Success Story
              </h3>
              <p className="relative z-10 text-sm italic leading-relaxed text-secondary-text sm:text-base">
                &quot;{data.testimonial.quote}&quot;
              </p>
              <span className="relative z-10 mt-4 block text-sm font-bold text-primary-navy">
                {data.testimonial.author}
              </span>
            </div>

            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-gold-accent px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:bg-primary-navy hover:text-white sm:text-base"
            >
              Get A Free Consultation <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
