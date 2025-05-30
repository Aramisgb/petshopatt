'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Storefront, Trash, UserCircle } from '@phosphor-icons/react';
import Image from 'next/image';
import catdog from '../../../public/catdog.png';

interface ProdutoNoCarrinho {
  nome: string;
  quantidade: number;
  preco: number;
}

const STORAGE_KEY = 'carrinho';

export default function CarrinhoPage() {
  const searchParams = useSearchParams();
  const [carrinho, setCarrinho] = useState<ProdutoNoCarrinho[]>([]);
  const [adicionadoDaURL, setAdicionadoDaURL] = useState(false);

  useEffect(() => {
    // Carrega carrinho do localStorage no carregamento da página
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      setCarrinho(JSON.parse(salvo));
    }
  }, []);

  useEffect(() => {
    // Atualiza localStorage sempre que carrinho mudar
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho));
  }, [carrinho]);

  useEffect(() => {
    // Só adiciona o produto da URL uma vez
    if (adicionadoDaURL) return;

    const nome = searchParams.get('produto');
    const quantidade = Number(searchParams.get('quantidade')) || 1;

    const precos: { [key: string]: number } = {
      'Ração Premium para Cães': 89.9,
      'Areia Higiênica para Gatos': 25.9,
      'Brinquedo Mordedor': 19.9,
      'Coleira Iluminada': 34.9,
      'Arranhador para Gatos': 129.9,
      'Osso para Cães': 22.5,
      'Novo Produto Teste': 55.0,
    };

    if (nome && precos[nome]) {
      const novoProduto = { nome, quantidade, preco: precos[nome] };
      setCarrinho((prev) => {
        const existente = prev.find((item) => item.nome === nome);
        if (existente) {
          // Atualiza quantidade somando
          return prev.map((item) =>
            item.nome === nome
              ? { ...item, quantidade: item.quantidade + quantidade }
              : item
          );
        }
        return [...prev, novoProduto];
      });
      setAdicionadoDaURL(true);
    }
  }, [searchParams, adicionadoDaURL]);

  const total = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  const removerItem = (nome: string) => {
    const atualizado = carrinho.filter((item) => item.nome !== nome);
    setCarrinho(atualizado);
  };

  const finalizarCompra = () => {
    alert('Compra finalizada com sucesso!');
    setCarrinho([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="w-full bg-[#FF7043] h-32 flex items-center justify-between px-8 relative">
        <Link href="/mercadorias" className="flex items-center gap-2 bg-white hover:bg-gray-100 text-[#FF7043] px-4 py-2 rounded-lg shadow-md transition-all">
          <ArrowLeft size={20} weight="bold" />
          <span className="font-medium">Voltar</span>
        </Link>

        <h1 className="text-3xl font-bold text-white">🛒 Meu Carrinho</h1>

        <div className="flex flex-col items-end gap-2">
          <Link href="/login" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-full transition-all" title="Login">
            <UserCircle size={24} weight="fill" />
            <span className="font-bold hidden sm:inline">Login</span>
          </Link>

          <Link href="/mercadorias" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-full transition-all" title="Voltar para mercadorias">
            <Storefront size={20} weight="fill" />
            <span className="font-bold hidden sm:inline">Mercadorias</span>
          </Link>
        </div>
      </div>

      <div className="px-4 py-10 max-w-4xl mx-auto">
        {carrinho.length === 0 ? (
          <p className="text-lg text-gray-600 text-center mt-12">
            Nenhum item no carrinho.
          </p>
        ) : (
          <div className="space-y-6">
            {carrinho.map((produto, index) => (
              <div
                key={index}
                className="border border-[#FF7043]/30 rounded-xl p-5 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-[#333]">{produto.nome}</h2>
                    <p className="text-sm text-gray-700">Quantidade: {produto.quantidade}</p>
                    <p className="text-sm text-gray-700">
                      Preço unitário: <span className="text-[#FF7043] font-bold">R$ {produto.preco.toFixed(2)}</span>
                    </p>
                    <p className="mt-1 font-bold text-[#FF7043]">
                      Subtotal: R$ {(produto.preco * produto.quantidade).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => removerItem(produto.nome)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                    title="Remover item"
                  >
                    <Trash size={22} />
                  </button>
                </div>
              </div>
            ))}

            <div className="text-right border-t border-gray-300 pt-6">
              <p className="text-2xl font-bold text-[#FF7043] mb-4">
                Total: R$ {total.toFixed(2)}
              </p>
              <button
                onClick={finalizarCompra}
                className="bg-[#FF7043] text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-500 transition-colors"
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
