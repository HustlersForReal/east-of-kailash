'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircle, X } from 'lucide-react';
import { site } from '@/lib/site';

const OTHER_PORTAL = 'https://110024.com';

export function FinalCTA() {
  const [leaveOpen, setLeaveOpen] = useState(false);

  return (
    <section className="py-16 sm:py-20 md:py-28 bg-primary-navy text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight tracking-tight">
          Looking For A Property Or Property Services In East of Kailash?
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-light-navy/60 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
          Whether you&apos;re buying, selling, renting or need a property service; Reach us for our dedicated and undisputed hyper-local expertise.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Link
            href="/#live-demand"
            className="inline-flex items-center justify-center gap-2 bg-gold-accent text-primary-navy hover:bg-white px-8 sm:px-10 py-3.5 sm:py-4 text-sm font-semibold uppercase tracking-wider transition-all duration-300"
          >
            Explore Properties
          </Link>
          <a
            href={site.whatsapp('Hello EastOfKailash.com, I Need To Consult An Expert.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/20 text-white hover:border-white/40 hover:bg-white/5 px-8 sm:px-10 py-3.5 sm:py-4 text-sm font-semibold uppercase tracking-wider transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            Talk To An Expert
          </a>
        </div>

        <div className="mt-10 border-t border-white/20 pt-8">
          <p className="text-base font-bold text-white sm:text-lg">
            Looking For A Property Or Property Services In 110024?
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-light-navy/60 sm:text-base">
            Whether you&apos;re buying, selling, renting or need a property service; Reach us for our dedicated and undisputed hyper-local expertise.
          </p>
          <button
            type="button"
            onClick={() => setLeaveOpen(true)}
            className="mt-5 border-2 border-[#14213D] bg-[#14213D] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-transparent hover:text-[#14213D]"
          >
            Explore 110024
          </button>
        </div>
      </div>

      {leaveOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={() => setLeaveOpen(false)} />
          <div className="relative w-full max-w-md border-[3px] border-primary-navy bg-white p-6 text-center sm:p-8">
            <button
              type="button"
              onClick={() => setLeaveOpen(false)}
              className="absolute right-3 top-3 text-secondary-text hover:text-primary-navy"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-extrabold text-primary-navy sm:text-xl">
              You are about to leave {site.name}
            </h3>
            <p className="mt-3 text-sm text-secondary-text">You will be visiting 110024.com.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setLeaveOpen(false)}
                className="flex-1 border-[3px] border-primary-navy px-4 py-3 text-sm font-bold uppercase tracking-wider text-primary-navy transition-colors hover:bg-page-bg"
              >
                Stay Here
              </button>
              <a
                href={OTHER_PORTAL}
                className="flex-1 border-[3px] border-[#14213D] bg-[#14213D] px-4 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-transparent hover:text-[#14213D]"
              >
                Continue
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
