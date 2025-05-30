'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, UserCircle } from '@phosphor-icons/react';

export default function CadastroPage() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMensagem(`Usuário ${nome} cadastrado com sucesso!`);
    setNome('');
    setEmail('');
    setSenha('');
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <header className="w-full bg-[#FF7043] h-24 flex items-center px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 bg-white hover:bg-gray-100 text-[#FF7043] px-3 py-2 rounded-lg shadow-md transition-all">
          <ArrowLeft size={20} weight="bold" />
          <span className="font-medium hidden sm:inline">Voltar</span>
        </Link>

        <h1 className="flex-grow text-center text-2xl sm:text-3xl font-bold text-white truncate px-4">
          📝 Cadastro
        </h1>

        <Link href="/login" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-full transition-all">
          <UserCircle size={24} weight="fill" />
          <span className="font-bold hidden sm:inline">Login</span>
        </Link>
      </header>

      <main className="flex-grow flex justify-center items-start p-4 sm:p-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white border border-[#FF7043]/50 rounded-xl shadow-lg p-6 sm:p-8 space-y-6"
        >
          <div>
            <label htmlFor="nome" className="block mb-1 font-semibold text-gray-700">
              Nome
            </label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
              placeholder="Seu nome completo"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
              placeholder="email@exemplo.com"
            />
          </div>

          <div>
            <label htmlFor="senha" className="block mb-1 font-semibold text-gray-700">
              Senha
            </label>
            <input
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF7043] text-white py-3 rounded-xl font-semibold hover:bg-orange-500 transition-colors"
          >
            Cadastrar
          </button>

          {mensagem && (
            <p className="text-center text-green-600 font-semibold mt-4 break-words">{mensagem}</p>
          )}
        </form>
      </main>
    </div>
  );
}
