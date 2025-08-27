"use client";

import { Button } from "@/components/ui/button";

export default function PassionCoffee() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
        {/* Left side - Content */}
        <div className="bg-amber-50 p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md">
            <h2 className="text-3xl lg:text-4xl font-bold text-amber-900 mb-6">
              Passion Made Coffee
            </h2>
            <p className="text-amber-800 leading-relaxed mb-8">
              We serve fresh and coffee shop are one of the best coffee shops in
              the world. Our coffee is made from the finest beans and roasted to
              perfection. We take pride in our craft and strive to deliver the
              perfect cup of coffee every time. From the perfect roast to the
              ideal grind, we pay attention to every detail of the process.
              Taste the perfect roast in our shop.
            </p>
            <Button
              variant="outline"
              className="mb-8 border-amber-700 text-amber-800 hover:bg-amber-100 bg-transparent"
            >
              Learn More
            </Button>

            {/* Coffee shop badge */}
            <div className="w-20 h-20 bg-amber-900 rounded-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-white text-xs font-bold">COFFEE</div>
                <div className="text-white text-xs">SHOP</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Coffee image */}
        <div className="relative overflow-hidden bg-gradient-to-br from-amber-900 to-amber-700">
          {/* Coffee beans background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-amber-800 bg-opacity-30" />
          </div>

          {/* Coffee cup with latte art */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white rounded-full shadow-2xl flex items-center justify-center">
                <div className="w-40 h-40 lg:w-56 lg:h-56 bg-amber-100 rounded-full flex items-center justify-center relative overflow-hidden">
                  {/* Latte art - leaf pattern */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      width="120"
                      height="120"
                      viewBox="0 0 120 120"
                      className="text-amber-700"
                    >
                      <path
                        d="M60 20 C40 30, 40 50, 60 60 C80 50, 80 30, 60 20 Z M60 60 C50 70, 50 90, 60 100 C70 90, 70 70, 60 60 Z"
                        fill="currentColor"
                        opacity="0.8"
                      />
                      <path
                        d="M60 20 L60 100"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.6"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Cup handle */}
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4">
                <div className="w-8 h-12 border-4 border-white rounded-r-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
