import React from 'react';

export default function ShopSkeletonLanding() {
  return (
    <div className="animate-pulse w-full pb-14">
      {/* Header */}
      <div className="bg-gray-100 py-10 text-center">
        <div className="h-[44px] w-1/3 mx-auto bg-gray-300 rounded"></div>
      </div>

      <div className="container flex flex-col lg:flex-row mt-8 gap-4">
        {/* Sidebar skeleton */}
        <aside className="hidden lg:flex w-1/4 flex-col space-y-6">
          {/* Filters header */}
          <div className="flex items-center justify-between pb-8">
            <div className="h-4 w-20 bg-gray-300 rounded"></div>
            <div className="h-3 w-10 bg-gray-200 rounded"></div>
          </div>

          {/* Filter group */}
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-4 w-24 bg-gray-300 rounded"></div>
                <div className="h-4 w-4 bg-gray-200 rounded-full"></div>
              </div>
              <ul className="space-y-2">
                {Array.from({ length: 5 }).map((_, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    <div className="h-3 w-24 bg-gray-200 rounded"></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Main content skeleton */}
        <div className="w-full lg:w-3/4">
          {/* Top control bar */}
          <div className="flex items-center justify-between pb-8">
            <div className="h-3 w-32 bg-gray-300 rounded"></div>
            <div className="flex items-center gap-4">
              <div className="h-5 w-5 bg-gray-300 rounded"></div>
              <div className="h-5 w-5 bg-gray-300 rounded"></div>
            </div>
          </div>

          {/* Product grid skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center p-2">
                {/* image box */}
                <div className="w-full aspect-square bg-gray-200 rounded-lg mb-3"></div>
                {/* collection name */}
                <div className="h-3 w-16 bg-gray-200 rounded mb-2"></div>
                {/* product name */}
                <div className="h-4 w-24 bg-gray-300 rounded mb-2"></div>
                {/* price */}
                <div className="h-3 w-12 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
