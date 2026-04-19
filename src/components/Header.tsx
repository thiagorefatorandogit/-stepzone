"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Header() {
  const { count, items, removeItem, total } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800"
        style={{
          backgroundColor: "rgba(10,10,15,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <span className="font-black text-2xl tracking-tighter">
              <span className="text-white">STEP</span>
              <span style={{ color: "#FF2D6B" }}>ZONE</span>
              <span style={{ color: "#FF2D6B" }}>·</span>
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-8">
            <Link
              href="/login"
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Login
            </Link>
            <Link
              href="/"
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/product"
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Produtos
            </Link>
          </nav>

          {/* Carrinho */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 border border-gray-700 rounded-full hover:border-pink-500 transition-all"
          >
            🛒
            {count > 0 && (
              <span
                className="absolute -top-1 -right-1 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #FF2D6B, #FF6B2B)",
                }}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Drawer do carrinho */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black opacity-60"
            onClick={() => setCartOpen(false)}
          />

          {/* Painel */}
          <div
            className="relative w-full max-w-md h-full flex flex-col border-l border-gray-800"
            style={{ backgroundColor: "#0A0A0F" }}
          >
            {/* Topo */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <h2 className="text-white font-bold text-xl">Carrinho 🛒</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="text-gray-400 hover:text-white text-2xl transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Itens */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                  <p className="text-5xl mb-4">🛒</p>
                  <p>Seu carrinho está vazio.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-gray-900 rounded-2xl p-4 border border-gray-800"
                  >
                    <span className="text-4xl">{item.emoji}</span>
                    <div className="flex-1">
                      <p className="text-white font-semibold">{item.name}</p>
                      <p className="text-gray-400 text-sm">
                        {item.price} × {item.quantity}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-600 hover:text-red-500 transition-colors text-lg"
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Rodapé */}
            {items.length > 0 && (
              <div className="p-6 border-t border-gray-800">
                <div className="flex justify-between mb-4">
                  <span className="text-gray-400">Total</span>
                  <span className="text-white font-black text-xl">
                    R$ {total.toFixed(2).replace(".", ",")}
                  </span>
                </div>
                <a
                  href="/checkout"
                  className="w-full text-white font-bold py-4 rounded-full transition-all hover:opacity-90 hover:scale-105 text-center block"
                  style={{
                    background: "linear-gradient(135deg, #FF2D6B, #FF6B2B)",
                  }}
                >
                  Finalizar compra
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
