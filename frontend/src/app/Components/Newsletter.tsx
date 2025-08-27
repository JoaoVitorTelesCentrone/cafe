export default function Newsletter() {
  return (
    <section className="py-16 px-6 bg-brown-800">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-brown-100 mb-4">
          Fique por dentro
        </h2>
        <p className="text-brown-200 mb-8 max-w-2xl mx-auto">
          Inscreva-se em nossa newsletter para receber novidades, promoções
          especiais e dicas sobre o mundo do café.
        </p>

        <form className="flex flex-col sm:flex-row max-w-2xl mx-auto gap-4">
          <input
            type="email"
            placeholder="Seu e-mail"
            className="flex-grow px-6 py-4 rounded-full bg-brown-700 border border-brown-600 text-brown-100 placeholder-brown-400 focus:outline-none focus:ring-2 focus:ring-brown-400"
            required
          />
          <button
            type="submit"
            className="bg-brown-600 hover:bg-brown-500 text-brown-100 px-8 py-4 rounded-full transition font-medium whitespace-nowrap"
          >
            Inscrever-se
          </button>
        </form>

        <p className="text-brown-400 text-sm mt-4">
          Respeitamos sua privacidade. Você pode cancelar a inscrição a qualquer
          momento.
        </p>
      </div>
    </section>
  );
}
