// modules/landing/SkeletonLanding.tsx
import React from 'react';

const Block = ({ className = '' }) => (
  <div className={`bg-gray-200/70 dark:bg-gray-700/40 rounded-md ${className}`} />
);

export default function SkeletonLanding() {
  return (
    <div className="w-full">
      {/* Hero/Banner */}
      <section className="relative w-screen h-[360px] md:h-[600px]">
        <div className="absolute inset-0 animate-pulse">
          <Block className="w-full h-full" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 space-y-10">
        {/* Collections */}
        <section className="space-y-4 animate-pulse">
          <Block className="h-6 w-40" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Block className="h-40" />
            <Block className="h-40" />
            <Block className="h-40 hidden md:block" />
            <Block className="h-40 hidden md:block" />
          </div>
        </section>

        {/* Trending */}
        <section className="space-y-4 animate-pulse">
          <Block className="h-6 w-44" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Block className="h-40" />
                <Block className="h-4 w-3/4" />
                <Block className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        </section>

        {/* New arrivals */}
        <section className="space-y-4 animate-pulse">
          <Block className="h-6 w-52" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Block className="h-40" />
                <Block className="h-4 w-2/3" />
                <Block className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        </section>

        {/* Blog */}
        <section className="space-y-4 animate-pulse">
          <Block className="h-6 w-24" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Block className="h-32" />
                <Block className="h-4 w-5/6" />
                <Block className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
