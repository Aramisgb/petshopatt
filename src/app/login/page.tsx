'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, UserCircle } from '@phosphor-icons/react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [usuarioLogado, setUsuarioLogado] = useState<string | null>(null);
  const [erro, setErro] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !senha) {
      setErro('Preencha todos os campos');
      return;
    }

    // Simulação simples de login, aqui você pode colocar autenticação real
    setUsuarioLogado(email.split('@')[0]); // extrai nome antes do @
    setErro('');
    setEmail('');
    setSenha('');

    setTimeout(() => {
      router.push('/mercadorias');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <header className="w-full bg-[#FF7043] h-24 flex items-center px-4 sm:px-8 justify-between">
        <Link href="/" className="flex items-center gap-2 bg-white hover:bg-gray-100 text-[#FF7043] px-3 py-2 rounded-lg shadow-md transition-all">
          <ArrowLeft size={20} weight="bold" />
          <span className="font-medium hidden sm:inline">Voltar</span>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold text-white truncate px-4 text-center flex-grow">
          🔐 Login
        </h1>

        <div className="flex items-center gap-4">
          {usuarioLogado ? (
            <div className="flex items-center gap-2 text-white font-semibold truncate max-w-xs">
              <UserCircle size={24} weight="fill" />
              <span className="truncate">{usuarioLogado}</span>
            </div>
          ) : (
            <Link href="/cadastro" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-full transition-all">
              <UserCircle size={24} weight="fill" />
              <span className="font-bold hidden sm:inline">Cadastro</span>
            </Link>
          )}
        </div>
      </header>

      <main className="flex-grow flex justify-center items-start p-4 sm:p-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white border border-[#FF7043]/50 rounded-xl shadow-lg p-6 sm:p-8 space-y-6"
        >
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
            Entrar
          </button>

          {erro && (
            <p className="text-center text-red-600 font-semibold mt-4 break-words">{erro}</p>
          )}
        </form>
      </main>
    </div>
  );
}
