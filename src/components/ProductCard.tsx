'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/data/products'
import { useCart } from '@/hooks/useCart'

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart()

  const formatPrice = (price: number) =>
    price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300">

      <Link href={`/product/${product.id}`} className="block relative">
        <div className="relative h-56 bg-gray-800 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>

        {product.badge && (
          <span className="absolute top-3 left-3 px-2 py-1 text-white text-xs font-bold rounded-md" style={{backgroundColor: '#FF2D6B'}}>
            {product.badge}
          </span>
        )}

        {discount && (
          <span className="absolute top-3 right-3 px-2 py-1 bg-yellow-400 text-black text-xs font-bold rounded-md">
            -{discount}%
          </span>
        )}
      </Link>

      <div className="p-4">
        <span className="text-xs font-medium tracking-widest uppercase" style={{color: '#FF2D6B'}}>
          {product.category}
        </span>

        <Link href={`/product/${product.id}`}>
          <h3 className="text-white font-semibold mt-1 mb-2 hover:text-pink-400 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-3">
          {[1,2,3,4,5].map(star => (
            <svg key={star} className={`w-3.5 h-3.5 ${star <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-gray-500 text-xs">({product.reviews})</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            {product.originalPrice && (
              <span className="text-gray-500 text-xs line-through block">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-white font-bold text-lg">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={() => addItem(product)}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            style={{backgroundColor: '#FF2D6B'}}
            title="Adicionar ao carrinho"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}