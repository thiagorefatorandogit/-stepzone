export default function Footer() {
  const socials = [
    {
      name: 'Instagram',
      href: '#',
      svg: <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path fill="#E1306C" d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.609.073-3.031.44-4.166 1.574C1.753 2.78 1.386 4.203 1.313 5.811 1.255 7.091 1.24 7.5 1.24 12c0 4.5.014 4.909.072 6.189.073 1.608.44 3.031 1.574 4.166 1.135 1.134 2.557 1.501 4.166 1.574C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.608-.073 3.031-.44 4.166-1.574 1.134-1.135 1.501-2.558 1.574-4.166.058-1.28.072-1.689.072-6.189 0-4.5-.014-4.909-.072-6.189-.073-1.608-.44-3.031-1.574-4.166C19.979.513 18.556.146 16.948.073 15.668.014 15.259 0 12 0z"/><path fill="#E1306C" d="M12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
    },
    {
      name: 'TikTok',
      href: '#',
      svg: <svg width="18" height="18" fill="white" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>
    },
    {
      name: 'YouTube',
      href: '#',
      svg: <svg width="18" height="18" fill="#FF0000" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    },
    {
      name: 'Facebook',
      href: '#',
      svg: <svg width="18" height="18" fill="#1877F2" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
    },
  ]

  return (
    <footer className="border-t border-gray-800 pt-16 pb-8" style={{backgroundColor: '#0A0A0F'}}>
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Marca */}
          <div className="md:col-span-1">
            <span className="font-black text-2xl tracking-tighter">
              <span className="text-white">STEP</span>
              <span style={{color: '#FF2D6B'}}>ZONE</span>
              <span style={{color: '#FF2D6B'}}>·</span>
            </span>
            <p className="text-gray-500 text-sm mt-4 leading-relaxed">
              Os melhores tênis, acessórios e eletrônicos esportivos. Performance e estilo em cada passo.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a key={s.name} href={s.href} title={s.name}
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-pink-500 transition-all">
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Links Loja */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Loja</h4>
            <ul className="flex flex-col gap-3">
              {['Todos os Produtos', 'Lançamentos', 'Ofertas', 'Mais Vendidos'].map((l) => (
                <li key={l}><a href="/product" className="text-gray-500 hover:text-white text-sm transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Links Suporte */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Suporte</h4>
            <ul className="flex flex-col gap-3">
              {['Central de Ajuda', 'Trocas e Devoluções', 'Rastrear Pedido', 'Fale Conosco'].map((l) => (
                <li key={l}><a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Receba ofertas exclusivas no seu email.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="seu@email.com"
                className="flex-1 bg-gray-900 border border-gray-700 text-white placeholder-gray-600 rounded-full px-4 py-2 text-sm outline-none focus:border-pink-500 transition-all" />
              <button className="text-white font-bold px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>→</button>
            </div>
          </div>

        </div>

        {/* Rodapé inferior */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© 2026 StepZone. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            {['Privacidade', 'Termos de Uso', 'Cookies'].map((l) => (
              <a key={l} href="#" className="text-gray-600 hover:text-white text-sm transition-colors">{l}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}