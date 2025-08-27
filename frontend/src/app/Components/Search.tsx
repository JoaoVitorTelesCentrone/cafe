import { Search } from "lucide-react";

export default function SearchComponent() {
  return (
    <section className="bg-gray-50 py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {/* Top left coffee beans */}
        <div className="absolute top-8 left-8 text-amber-200 text-6xl opacity-30 rotate-12">
          ☕
        </div>
        <div className="absolute top-20 left-32 text-amber-300 text-4xl opacity-20 -rotate-45">
          🫘
        </div>

        {/* Top right coffee elements */}
        <div className="absolute top-12 right-16 text-amber-200 text-5xl opacity-25 -rotate-12">
          🍵
        </div>
        <div className="absolute top-32 right-8 text-amber-300 text-3xl opacity-30 rotate-45">
          ☕
        </div>

        {/* Bottom left coffee elements */}
        <div className="absolute bottom-16 left-12 text-amber-200 text-4xl opacity-20 rotate-30">
          🥤
        </div>
        <div className="absolute bottom-32 left-40 text-amber-300 text-5xl opacity-25 -rotate-15">
          ☕
        </div>

        {/* Bottom right coffee elements */}
        <div className="absolute bottom-20 right-20 text-amber-200 text-6xl opacity-30 rotate-45">
          🫘
        </div>
        <div className="absolute bottom-8 right-48 text-amber-300 text-4xl opacity-20 -rotate-30">
          🍵
        </div>

        {/* Center scattered elements */}
        <div className="absolute top-1/3 left-1/4 text-amber-200 text-3xl opacity-15 rotate-60">
          ☕
        </div>
        <div className="absolute top-2/3 right-1/3 text-amber-300 text-4xl opacity-20 -rotate-60">
          🫘
        </div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main headline */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
          We deliver nothing but
          <br />
          the finest coffee
          <br />
          experience
        </h1>

        {/* Promotional badge */}
        <div className="inline-flex items-center bg-amber-700 text-white px-4 py-2 rounded-full text-sm font-medium mb-12">
          <span className="mr-2">🏷️</span>
          50% off on several items
        </div>

        {/* Search bar */}
        <div className="max-w-md mx-auto mb-16">
          <div className="relative flex items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search here"
                className="pl-10 pr-4 py-3 w-full border-gray-300 rounded-l-full focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <button className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-r-full border-l-0">
              Search
            </button>
          </div>
        </div>

        {/* Category icons */}
        <div className="flex justify-center items-center gap-8 md:gap-12">
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-2">
              <span className="text-2xl">☕</span>
            </div>
            <span className="text-sm text-gray-700 font-medium">
              Hot Coffee
            </span>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-2">
              <span className="text-2xl">🥤</span>
            </div>
            <span className="text-sm text-gray-700 font-medium">
              Cup Coffee
            </span>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-2">
              <span className="text-2xl">🧊</span>
            </div>
            <span className="text-sm text-gray-700 font-medium">
              Cold Coffee
            </span>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-2">
              <span className="text-2xl">🍵</span>
            </div>
            <span className="text-sm text-gray-700 font-medium">Tea</span>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-2">
              <span className="text-2xl">🍰</span>
            </div>
            <span className="text-sm text-gray-700 font-medium">Dessert</span>
          </div>
        </div>
      </div>
    </section>
  );
}
