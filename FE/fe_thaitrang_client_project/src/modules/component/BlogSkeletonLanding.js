import React from 'react';

export default function BlogSkeletonLanding() {
  return (
    <div className="animate-pulse mx-auto pb-14">
      {/* Header */}
      <div className="bg-gray-100 py-10 text-center">
        <div className="h-[44px] w-1/3 mx-auto bg-gray-300 rounded"></div>
      </div>

      {/* Tabs */}
      <div className="mx-auto flex justify-center gap-4 mt-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-6 w-20 bg-gray-200 rounded border-b-2 border-transparent"></div>
        ))}
      </div>

      {/* Blog list */}
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:pt-14 pt-8 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center justify-center gap-4">
            {/* Image box */}
            <div className="w-full h-[220px] md:h-[300px] bg-gray-200 rounded-lg"></div>

            {/* Text placeholders */}
            <div className="flex flex-col items-center justify-center gap-3 w-full">
              <div className="h-3 w-24 bg-gray-200 rounded"></div>
              <div className="h-5 w-3/4 bg-gray-300 rounded"></div>
              <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
              <div className="h-3 w-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
