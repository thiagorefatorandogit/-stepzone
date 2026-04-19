export default function CTA() {
  const benefits = [
    { icon: '🚚', title: 'Frete Grátis', description: 'Em compras acima de R$ 199.' },
    { icon: '🔄', title: 'Troca Fácil', description: '30 dias para trocar sem burocracia.' },
    { icon: '🔒', title: 'Compra Segura', description: 'Dados protegidos com criptografia.' },
    { icon: '⭐', title: 'Programa de Pontos', description: 'Acumule pontos e troque por descontos.' },
  ]

  return (
    <section id="cta" className="py-20">
      <div className="container mx-auto px-4">

        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 border tracking-widest uppercase"
            style={{color: '#FF2D6B', borderColor: '#FF2D6B', backgroundColor: 'rgba(255,45,107,0.1)'}}>
            StepZone+
          </span>
          <h2 className="font-bold text-5xl text-white mb-4">
            VANTAGENS <span style={{color: '#FF2D6B'}}>EXCLUSIVAS</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Faça parte da nossa comunidade e aproveite benefícios exclusivos.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center hover:border-pink-500 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-500 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-white font-bold px-10 py-4 rounded-full text-lg hover:opacity-90 transition-all hover:scale-105"
            style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
            Criar conta grátis
          </button>
          <p className="text-gray-500 text-sm mt-3">Sem taxa de adesão. Cancele quando quiser.</p>
        </div>
      </div>
    </section>
  )
}