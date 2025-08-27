import Image from "next/image";
import logo from "../Assets/logo-semfundo.png";
import product from "../Assets/hero-product.png";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 text-9xl">☕</div>
        <div className="absolute top-40 right-20 text-7xl">🌱</div>
        <div className="absolute bottom-32 left-24 text-8xl">✨</div>
      </div>

      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold text-destaque-canela mb-6">
            O melhor café para TODOS os momentos
          </h1>
          <p className="text-gray-400 text-sm ">
            Descubra o sabor único dos nossos cafés especiais, cultivados com
            cuidado e torrados artesanalmente para transformar seu momento em
            algo extraordinário.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 my-4">
            <button className="bg-secondary text-white px-8 py-4 rounded-xl cursor-pointer transition font-medium">
              Explorar Produtos
            </button>
            <button className="border-[0.2px] border-espresso-forte cursor-pointer text-secondary px-8 py-4 rounded-xl transition font-medium">
              Conheça Nossa História
            </button>
          </div>
          {/* <Image
            src={product}
            alt="Produto"
            className="w-64 h-64 border-black border-[0.2px] mx-auto rounded-full"
          /> */}
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="w-80 h-80 rounded-full bg-brown-800/70 border-2 border-brown-700/50 flex items-center justify-center shadow-2xl">
              <Image src={logo} alt="Logo" className="w-48 h-48" />
            </div>
            <div className="absolute -bottom-5 -left-5 w-32 h-32 rounded-full bg-brown-700/70 border border-brown-600/50 flex items-center justify-center">
              <span className="text-4xl text-brown-200">🌿</span>
            </div>
            <div className="absolute -top-5 -right-5 w-28 h-28 rounded-full bg-brown-700/70 border border-brown-600/50 flex items-center justify-center">
              <span className="text-4xl text-brown-200">✨</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
