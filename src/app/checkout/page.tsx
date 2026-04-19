'use client'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'
import Image from 'next/image'

export default function CheckoutPage() {
  const { items, total, removeItem } = useCart()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    nome: '', email: '', cpf: '', telefone: '',
    cep: '', rua: '', numero: '', bairro: '', cidade: '', estado: '',
    cartao: '', validade: '', cvv: '', nomeCartao: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const frete = total >= 199 ? 0 : 19.90
  const totalFinal = total + frete

  if (items.length === 0 && step !== 3) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{backgroundColor: '#0A0A0F'}}>
      <p className="text-5xl">🛒</p>
      <p className="text-white text-xl font-semibold">Seu carrinho está vazio!</p>
      <a href="/product" className="text-white font-bold px-8 py-3 rounded-full transition-all hover:opacity-90"
        style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
        Ver produtos
      </a>
    </div>
  )

  return (
    <div className="min-h-screen py-20" style={{backgroundColor: '#0A0A0F'}}>
      <div className="container mx-auto px-4 max-w-5xl">

        <h1 className="text-white font-black text-4xl mb-10 text-center">
          FINALIZAR <span style={{color: '#FF2D6B'}}>COMPRA</span>
        </h1>

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { n: 1, label: 'Dados' },
            { n: 2, label: 'Pagamento' },
            { n: 3, label: 'Confirmação' },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{background: step >= s.n ? 'linear-gradient(135deg, #FF2D6B, #FF6B2B)' : '#1a1a2e',
                    border: step >= s.n ? 'none' : '1px solid #374151'}}>
                  {step > s.n ? '✓' : s.n}
                </div>
                <span className={`text-sm font-medium ${step >= s.n ? 'text-white' : 'text-gray-600'}`}>{s.label}</span>
              </div>
              {i < 2 && <div className="w-12 h-px" style={{backgroundColor: step > s.n ? '#FF2D6B' : '#374151'}} />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Formulário */}
          <div className="md:col-span-2">

            {/* Step 1 - Dados pessoais e endereço */}
            {step === 1 && (
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 flex flex-col gap-6">
                <h2 className="text-white font-bold text-xl">Dados Pessoais</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'nome', placeholder: 'Nome completo', col: 2 },
                    { name: 'email', placeholder: 'E-mail', col: 2 },
                    { name: 'cpf', placeholder: 'CPF', col: 1 },
                    { name: 'telefone', placeholder: 'Telefone', col: 1 },
                  ].map((f) => (
                    <input key={f.name} name={f.name} placeholder={f.placeholder}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      className={`bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all ${f.col === 2 ? 'col-span-2' : ''}`}
                    />
                  ))}
                </div>

                <h2 className="text-white font-bold text-xl mt-2">Endereço de Entrega</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'cep', placeholder: 'CEP', col: 1 },
                    { name: 'bairro', placeholder: 'Bairro', col: 1 },
                    { name: 'rua', placeholder: 'Rua', col: 2 },
                    { name: 'numero', placeholder: 'Número', col: 1 },
                    { name: 'cidade', placeholder: 'Cidade', col: 1 },
                    { name: 'estado', placeholder: 'Estado', col: 1 },
                  ].map((f) => (
                    <input key={f.name} name={f.name} placeholder={f.placeholder}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      className={`bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all ${f.col === 2 ? 'col-span-2' : ''}`}
                    />
                  ))}
                </div>

                <button onClick={() => setStep(2)}
                  className="w-full py-4 rounded-full font-bold text-white mt-2 hover:opacity-90 transition-all"
                  style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
                  Continuar para pagamento →
                </button>
              </div>
            )}

            {/* Step 2 - Pagamento */}
            {step === 2 && (
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 flex flex-col gap-6">
                <h2 className="text-white font-bold text-xl">Dados do Cartão</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'nomeCartao', placeholder: 'Nome no cartão', col: 2 },
                    { name: 'cartao', placeholder: 'Número do cartão', col: 2 },
                    { name: 'validade', placeholder: 'Validade (MM/AA)', col: 1 },
                    { name: 'cvv', placeholder: 'CVV', col: 1 },
                  ].map((f) => (
                    <input key={f.name} name={f.name} placeholder={f.placeholder}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      className={`bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all ${f.col === 2 ? 'col-span-2' : ''}`}
                    />
                  ))}
                </div>

                <div className="flex gap-4 mt-2">
                  <button onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-full font-bold text-gray-400 border border-gray-700 hover:border-pink-500 hover:text-white transition-all">
                    ← Voltar
                  </button>
                  <button onClick={() => setStep(3)}
                    className="flex-1 py-4 rounded-full font-bold text-white hover:opacity-90 transition-all"
                    style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
                    Confirmar pedido →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 - Confirmação */}
            {step === 3 && (
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 text-center flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                  style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
                  ✅
                </div>
                <h2 className="text-white font-black text-3xl">Pedido Confirmado!</h2>
                <p className="text-gray-400">Obrigado pela sua compra! Você receberá um e-mail com os detalhes do pedido.</p>
                <p className="text-gray-500 text-sm">Prazo de entrega: <span className="text-white font-semibold">3 a 7 dias úteis</span></p>
                <a href="/"
                  className="text-white font-bold px-10 py-4 rounded-full hover:opacity-90 transition-all"
                  style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
                  Voltar para a loja
                </a>
              </div>
            )}
          </div>

          {/* Resumo do pedido */}
          {step !== 3 && (
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 h-fit">
              <h2 className="text-white font-bold text-lg mb-6">Resumo do Pedido</h2>

              <div className="flex flex-col gap-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <div className="flex-1">
                      <p className="text-white text-sm font-semibold">{item.name}</p>
                      <p className="text-gray-500 text-xs">Qtd: {item.quantity}</p>
                    </div>
                    <p className="text-white text-sm font-bold">{item.price}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-800 pt-4 flex flex-col gap-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">R$ {total.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Frete</span>
                  <span className={frete === 0 ? 'text-green-400 font-semibold' : 'text-white'}>
                    {frete === 0 ? 'Grátis 🎉' : `R$ ${frete.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-gray-800 pt-3">
                  <span className="text-white">Total</span>
                  <span style={{color: '#FF2D6B'}}>R$ {totalFinal.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}