import React from 'react';
import { Compass, Search } from 'lucide-react';
import { NavLink } from 'react-router';

export default function Explore() {
  return (
    <div className="p-4 sm:p-6 lg:p-10 space-y-8 lg:space-y-12">
      <section className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Discovery</p>
        <h1 className="text-3xl sm:text-4xl font-headline font-extrabold text-on-surface">Explore repositories</h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-body">Search GitHub and add repositories to your benchmark.</p>
      </section>
      <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-8 sm:p-12 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center">
          <Compass size={26} />
        </div>
        <h2 className="mt-5 font-headline text-xl font-bold text-on-surface">Find a repository</h2>
        <p className="mt-2 text-sm text-on-surface-variant max-w-md mx-auto">Use the search in the top bar to discover projects, then select them for comparison.</p>
        <NavLink to="/" className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary">
          <Search size={16} />
          Go to compare
        </NavLink>
      </div>
    </div>
  );
}
