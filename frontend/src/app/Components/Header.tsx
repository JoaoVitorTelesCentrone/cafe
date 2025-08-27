"use client";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full bg-espresso-forte backdrop-blur-sm z-50 py-4 px-6 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-brown-800 flex items-center justify-center mr-3">
            <span className="text-brown-200 text-2xl">☕</span>
          </div>
          <span className="text-xl font-bold text-secondary font-xl">Café</span>
        </div>

        <nav className="hidden md:flex space-x-8">
          <h1 className="text-secondary hover:text-brown-300 transition">
            Início
          </h1>
          <a
            href="#products"
            className="text-secondary hover:text-brown-300 transition"
          >
            Produtos
          </a>
          <a
            href="#values"
            className="text-secondary hover:text-brown-300 transition"
          >
            Valores
          </a>
          <a
            href="#about"
            className="text-secondary hover:text-brown-300 transition"
          >
            Sobre
          </a>
        </nav>

        <button className="hidden md:block bg-brown-700 hover:bg-brown-600 text-secondary px-6 py-2 rounded-full transition">
          Fazer Pedido
        </button>

        <button
          className="md:hidden text-secondary"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-brown-900 mt-4 p-4 rounded-lg">
          <div className="flex flex-col space-y-3">
            <a
              href="#"
              className="text-secondary hover:text-brown-300 transition"
            >
              Início
            </a>
            <a
              href="#products"
              className="text-secondary hover:text-brown-300 transition"
            >
              Produtos
            </a>
            <a
              href="#values"
              className="text-secondary hover:text-brown-300 transition"
            >
              Valores
            </a>
            <a
              href="#about"
              className="text-secondary hover:text-brown-300 transition"
            >
              Sobre
            </a>
            <button className="bg-brown-700 hover:bg-brown-600 text-secondary px-6 py-2 rounded-full transition mt-2">
              Fazer Pedido
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
