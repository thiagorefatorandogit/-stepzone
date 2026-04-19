'use client'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { useState, use } from 'react'
import { products } from '@/data/products'

const sizes = [36, 37, 38, 39, 40, 41, 42, 43]

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find((p) => p.id === Number(id))
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [added, setAdded] = useState(false)

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center text-gray-500">
      Produto não encontrado.
    </div>
  )

  const handleAdd = () => {
    if (!selectedSize) return
    addItem({ ...product, emoji: '👟' })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen py-20" style={{backgroundColor: '#0A0A0F'}}>
      <div className="container mx-auto px-4">

        <div className="flex items-center gap-2 text-gray-500 text-sm mb-10">
          <a href="/" className="hover:text-white transition-colors">Home</a>
          <span>/</span>
          <a href="/product" className="hover:text-white transition-colors">Produtos</a>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden bg-gray-900">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
            <span className="absolute top-4 left-4 text-sm font-bold px-3 py-1 rounded-full text-white"
              style={{background: product.badge === 'NOVO' ? '#3B82F6' : product.badge === 'TOP' ? '#8B5CF6' : 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
              {product.badge}
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-gray-500 text-sm uppercase tracking-widest mb-2">{product.category}</span>
            <h1 className="text-white font-black text-4xl mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-white font-black text-3xl">{product.price}</span>
              {product.oldPrice && (
                <span className="text-gray-600 text-xl line-through">{product.oldPrice}</span>
              )}
            </div>

            <p className="text-gray-400 leading-relaxed mb-8">{product.description}</p>

            <div className="mb-8">
              <p className="text-white font-semibold mb-3">
                Tamanho {selectedSize && <span style={{color: '#FF2D6B'}}>— {selectedSize}</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button key={size} onClick={() => setSelectedSize(size)}
                    className="w-12 h-12 rounded-xl text-sm font-semibold transition-all duration-200"
                    style={selectedSize === size
                      ? {background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)', color: '#fff'}
                      : {backgroundColor: '#1a1a2e', color: '#9ca3af', border: '1px solid #374151'}
                    }>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleAdd} disabled={!selectedSize}
              className="w-full py-4 rounded-full font-bold text-white transition-all hover:opacity-90 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100"
              style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
              {added ? '✅ Adicionado!' : selectedSize ? 'Adicionar ao carrinho' : 'Selecione um tamanho'}
            </button>

            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { icon: '🚚', text: 'Frete Grátis' },
                { icon: '🔄', text: 'Troca em 30 dias' },
                { icon: '🔒', text: 'Compra Segura' },
              ].map((b) => (
                <div key={b.text} className="bg-gray-900 border border-gray-800 rounded-2xl p-3 text-center">
                  <p className="text-2xl mb-1">{b.icon}</p>
                  <p className="text-gray-400 text-xs">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}