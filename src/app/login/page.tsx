'use client'
import { useState } from 'react'

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({
    nome: '', email: '', senha: '', confirmar: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4" style={{backgroundColor: '#0A0A0F'}}>

      {/* Fundo decorativo */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{background: 'radial-gradient(circle, #FF2D6B, transparent)'}} />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{background: 'radial-gradient(circle, #FF6B2B, transparent)'}} />

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <a href="/">
            <span className="font-black text-3xl tracking-tighter">
              <span className="text-white">STEP</span>
              <span style={{color: '#FF2D6B'}}>ZONE</span>
              <span style={{color: '#FF2D6B'}}>·</span>
            </span>
          </a>
          <p className="text-gray-500 text-sm mt-2">
            {mode === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta grátis'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">

          {/* Tabs */}
          <div className="flex bg-gray-800 rounded-2xl p-1 mb-8">
            <button
              onClick={() => setMode('login')}
              className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
              style={mode === 'login'
                ? {background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)', color: '#fff'}
                : {color: '#9ca3af'}
              }>
              Entrar
            </button>
            <button
              onClick={() => setMode('register')}
              className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
              style={mode === 'register'
                ? {background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)', color: '#fff'}
                : {color: '#9ca3af'}
              }>
              Criar conta
            </button>
          </div>

          {/* Formulário */}
          <div className="flex flex-col gap-4">
            {mode === 'register' && (
              <input
                name="nome"
                placeholder="Nome completo"
                value={form.nome}
                onChange={handleChange}
                className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all"
              />
            )}

            <input
              name="email"
              type="email"
              placeholder="E-mail"
              value={form.email}
              onChange={handleChange}
              className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all"
            />

            <input
              name="senha"
              type="password"
              placeholder="Senha"
              value={form.senha}
              onChange={handleChange}
              className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all"
            />

            {mode === 'register' && (
              <input
                name="confirmar"
                type="password"
                placeholder="Confirmar senha"
                value={form.confirmar}
                onChange={handleChange}
                className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500 transition-all"
              />
            )}

            {mode === 'login' && (
              <div className="text-right">
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">
                  Esqueci minha senha
                </a>
              </div>
            )}

            <button
              className="w-full py-4 rounded-full font-bold text-white mt-2 hover:opacity-90 hover:scale-105 transition-all"
              style={{background: 'linear-gradient(135deg, #FF2D6B, #FF6B2B)'}}>
              {mode === 'login' ? 'Entrar' : 'Criar conta'}
            </button>
          </div>

          {/* Divisor */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-800" />
            <span className="text-gray-600 text-xs">ou continue com</span>
            <div className="flex-1 h-px bg-gray-800" />
          </div>

          {/* Social login */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-700 hover:border-pink-500 transition-all">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-gray-400 text-sm">Google</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-700 hover:border-pink-500 transition-all">
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="text-gray-400 text-sm">Facebook</span>
            </button>
          </div>

        </div>

        {/* Rodapé */}
        <p className="text-center text-gray-600 text-sm mt-6">
          {mode === 'login' ? 'Não tem conta? ' : 'Já tem conta? '}
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="hover:text-white transition-colors"
            style={{color: '#FF2D6B'}}>
            {mode === 'login' ? 'Criar agora' : 'Entrar'}
          </button>
        </p>

      </div>
    </div>
  )
}