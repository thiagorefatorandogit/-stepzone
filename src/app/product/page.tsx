'use client'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import { products, categories } from '@/data/products'

export default function ProdutosPage() {
  const [active, setActive] = useState('Todos')
  const [search, setSearch] = useState('')
  const { addItem } = useCart()

  const filtered = products.filter((p) => {
    const matchCat = active === 'Todos' || p.category === active
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="min-h-screen py-20" style={{backgroundColor: '#0A0A0F'}}>
      <div className="container mx-auto px-4">

        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 border tracking-widest uppercase"
            style={{color: '#FF2D6B', borderColor: '#FF2D6B', backgroundColor: 'rgba(255,45,107,0.1)'}}>
            Catálogo
          </span>
          <h1 className="font-black text-5xl text-white mb-4">
            TODOS OS <span style={{color: '#FF2D6B'}}>PRODUTOS</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Encontre o tênis perfeito para cada ocasião.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300"
                style={active === cat
                  ? {background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)', color: '#fff'}
                  : {backgroundColor: '#1a1a2e', color: '#9ca3af', border: '1px solid #374151'}
                }>
                {cat}
              </button>
            ))}
          </div>
          <input type="text" placeholder="Buscar produto..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-900 border border-gray-700 text-white placeholder-gray-500 rounded-full px-5 py-2 text-sm outline-none focus:border-pink-500 transition-all w-full md:w-64" />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-500">Nenhum produto encontrado.</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filtered.map((product) => (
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
        )}

      </div>
    </div>
  )
}