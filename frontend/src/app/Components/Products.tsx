"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Espresso Intenso",
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.8,
    reviews: 124,
    image: "/espresso-coffee-cup-with-steam.png",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Cappuccino Cremoso",
    price: 8.99,
    originalPrice: 11.99,
    rating: 4.6,
    reviews: 89,
    image: "/cappuccino-with-foam-art.png",
    badge: "Popular",
  },
  {
    id: 3,
    name: "Latte Vanilla",
    price: 9.99,
    originalPrice: 12.99,
    rating: 4.7,
    reviews: 156,
    image: "/vanilla-latte-with-latte-art.png",
    badge: "New",
  },
  {
    id: 4,
    name: "Mocha Chocolate",
    price: 10.99,
    originalPrice: 13.99,
    rating: 4.9,
    reviews: 203,
    image: "/chocolate-mocha-coffee-with-whipped-cream.png",
    badge: "Premium",
  },
  {
    id: 5,
    name: "Cold Brew Original",
    price: 7.99,
    originalPrice: 9.99,
    rating: 4.5,
    reviews: 78,
    image: "/cold-brew-coffee-with-ice.png",
    badge: "Refreshing",
  },
  {
    id: 6,
    name: "Americano Forte",
    price: 6.99,
    originalPrice: 8.99,
    rating: 4.4,
    reviews: 92,
    image: "/americano-black-coffee-in-white-cup.png",
    badge: "Classic",
  },
];

export default function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.max(0, products.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nossos Produtos em Destaque
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubra nossa seleção premium de cafés artesanais, preparados com
            os melhores grãos do mundo
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg border-amber-200 hover:border-amber-300"
            onClick={prevSlide}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg border-amber-200 hover:border-amber-300"
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="overflow-hidden mx-12">
            <div
              className="flex transition-transform duration-300 ease-in-out gap-6"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerView)
                }%)`,
              }}
            >
              {products.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-1/3">
                  <div className="group hover:shadow-xl transition-all duration-300 border-amber-100 hover:border-amber-200 bg-white">
                    <div className="p-0">
                      {/* Product Image */}
                      <div className="relative overflow-hidden rounded-t-lg">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={300}
                          height={300}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Badge */}
                        <div className="absolute top-3 left-3">
                          <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {product.badge}
                          </span>
                        </div>
                        {/* Add to Cart Button */}
                        <button className="absolute top-3 right-3 bg-white/90 hover:bg-white text-amber-600 hover:text-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ShoppingCart className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Product Info */}
                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {product.name}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(product.rating)
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">
                            {product.rating} ({product.reviews} avaliações)
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl font-bold text-amber-600">
                            R$ {product.price.toFixed(2)}
                          </span>
                          <span className="text-lg text-gray-400 line-through">
                            R$ {product.originalPrice.toFixed(2)}
                          </span>
                        </div>

                        {/* Add to Cart Button */}
                        <button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                          Adicionar ao Carrinho
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex
                    ? "bg-amber-600"
                    : "bg-amber-200 hover:bg-amber-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
