'use client'
import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import { products } from '@/data/products'

export default function FeaturedProducts() {
  const { addItem } = useCart()
  const featured = products.slice(0, 4)

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4">

        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 border tracking-widest uppercase"
            style={{color: '#FF2D6B', borderColor: '#FF2D6B', backgroundColor: 'rgba(255,45,107,0.1)'}}>
            Destaques
          </span>
          <h2 className="font-bold text-5xl text-white mb-4">
            PRODUTOS EM <span style={{color: '#FF2D6B'}}>DESTAQUE</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Selecionamos os melhores modelos para o seu estilo e performance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((product) => (
            <a href={`/product/${product.id}`} key={product.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-pink-500 transition-all duration-300 hover:-translate-y-2 group cursor-pointer block">
              <div className="relative h-56 bg-gray-900 overflow-hidden">
                <Image src={product.image} alt={product.name} fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full text-white z-10"
                  style={{background: product.badge === 'NOVO' ? '#3B82F6' : product.badge === 'TOP' ? '#8B5CF6' : 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
                  {product.badge}
                </span>
              </div>
              <div className="p-4">
                <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="text-white font-semibold mb-2">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{product.price}</span>
                  {product.oldPrice && (
                    <span className="text-gray-600 text-sm line-through">{product.oldPrice}</span>
                  )}
                </div>
                <div className="mt-4 w-full py-2 rounded-xl text-sm font-semibold text-white text-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
                  Ver produto →
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="/product"
            className="border border-gray-700 text-gray-300 hover:border-pink-500 hover:text-white px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 inline-block">
            Ver todos os produtos →
          </a>
        </div>

      </div>
    </section>
  )
}