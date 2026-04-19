import Image from "next/image";
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Fundo com gradiente */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0A0A0F 0%, #1a0a1f 50%, #0A0A0F 100%)",
        }}
      />

      {/* Círculos decorativos */}
      <div
        className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF2D6B, transparent)" }}
      />
      <div
        className="absolute bottom-20 left-10 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF6B2B, transparent)" }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #FF2D6B, transparent)",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <div>
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-6 border tracking-widest uppercase"
            style={{
              color: "#FF2D6B",
              borderColor: "#FF2D6B",
              backgroundColor: "rgba(255,45,107,0.1)",
            }}
          >
            Nova Coleção 2026
          </span>

          <h1 className="font-black text-6xl md:text-7xl text-white leading-none mb-6">
            SEU ESTILO
            <br />
            COMEÇA
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #FF2D6B, #FF6B2B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              PELOS PÉS
            </span>
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-md">
            Os melhores tênis, acessórios e eletrônicos esportivos. Performance
            e estilo em cada passo.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              className="text-white font-bold px-8 py-4 rounded-full text-lg hover:opacity-90 transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #FF2D6B, #FF6B2B)",
              }}
            >
              Comprar agora
            </button>
            <button className="text-white font-semibold px-8 py-4 rounded-full text-lg border border-gray-700 hover:border-pink-500 transition-all">
              Ver coleção →
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12">
            <div>
              <p className="text-white font-black text-3xl">500+</p>
              <p className="text-gray-500 text-sm">Produtos</p>
            </div>
            <div className="w-px bg-gray-800" />
            <div>
              <p className="text-white font-black text-3xl">50k+</p>
              <p className="text-gray-500 text-sm">Clientes</p>
            </div>
            <div className="w-px bg-gray-800" />
            <div>
              <p className="text-white font-black text-3xl">4.9★</p>
              <p className="text-gray-500 text-sm">Avaliação</p>
            </div>
          </div>
        </div>

        {/* Visual lado direito */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            {/* Anel externo */}
            <div
              className="absolute inset-0 rounded-full border border-pink-500 opacity-20 animate-spin"
              style={{ animationDuration: "20s" }}
            />
            <div
              className="absolute inset-4 rounded-full border border-pink-500 opacity-10 animate-spin"
              style={{
                animationDuration: "15s",
                animationDirection: "reverse",
              }}
            />

            {/* Círculo central */}
            <div
              className="absolute inset-8 rounded-full flex items-center justify-center overflow-hidden"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,45,107,0.2), rgba(255,45,107,0.05))",
                borderRadius: "50%",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&crop=center"
                alt="Tênis em destaque"
                fill
                className="object-cover"
                style={{ borderRadius: "50%" }}
              />
            </div>

            {/* Badges flutuantes */}
            <div className="absolute -top-4 -right-4 bg-gray-900 border border-gray-700 rounded-2xl px-4 py-3 text-center shadow-xl">
              <p className="text-white font-black text-xl">-30%</p>
              <p className="text-gray-400 text-xs">Desconto</p>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-gray-900 border border-gray-700 rounded-2xl px-4 py-3 shadow-xl">
              <p className="text-xs text-gray-400 mb-1">⭐ Mais vendido</p>
              <p className="text-white font-semibold text-sm">Air Boost Pro</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <p className="text-gray-400 text-xs tracking-widest uppercase">
          Scroll
        </p>
        <div className="w-px h-8 bg-gray-600" />
      </div>
    </section>
  );
}
