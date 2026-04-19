'use client'

import Image from 'next/image'
import { CartItem as CartItemType } from '@/hooks/useCart'

type Props = {
  item: CartItemType
  onRemove: (id: number) => void
  onUpdateQuantity: (id: number, qty: number) => void
}

export default function CartItem({ item, onRemove, onUpdateQuantity }: Props) {
  const { product, quantity } = item

  const formatPrice = (price: number) =>
    price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <div className="flex gap-4 p-4 bg-gray-900 border border-gray-800 rounded-2xl items-center">

      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-800 flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <span className="text-xs font-medium" style={{color: '#FF2D6B'}}>{product.category}</span>
        <h3 className="text-white font-semibold text-sm truncate">{product.name}</h3>
        <p className="text-gray-400 text-sm mt-1">{formatPrice(product.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          className="w-7 h-7 rounded-full border border-gray-700 text-gray-400 hover:border-pink-500 hover:text-pink-500 transition-colors flex items-center justify-center"
        >
          −
        </button>
        <span className="text-white font-semibold w-5 text-center">{quantity}</span>
        <button
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          className="w-7 h-7 rounded-full border border-gray-700 text-gray-400 hover:border-pink-500 hover:text-pink-500 transition-colors flex items-center justify-center"
        >
          +
        </button>
      </div>

      <div className="text-right hidden sm:block">
        <p className="text-white font-bold">{formatPrice(product.price * quantity)}</p>
      </div>

      <button
        onClick={() => onRemove(product.id)}
        className="w-8 h-8 rounded-full border border-gray-700 text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors flex items-center justify-center flex-shrink-0"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

