'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, UserCircle } from '@phosphor-icons/react';
import golden from '../../../public/golden.png';
import royal from '../../../public/royal.png';
import primier from '../../../public/primier.png';
import whiskas from '../../../public/whiskas.png';
import natural from '../../../public/natural.png';
import { FacebookLogo, InstagramLogo, TwitterLogo } from '@phosphor-icons/react/dist/ssr';
import catdog from '../../../public/catdog.png';

const produtos = [
  { id: 1, nome: 'Ração Premium para Cães', preco: 89.9, imagem: '/produtos/racao-cachorro.webp' },
  { id: 2, nome: 'Areia Higiênica para Gatos', preco: 25.9, imagem: '/produtos/areia-gato.webp' },
  { id: 3, nome: 'Brinquedo Mordedor', preco: 19.9, imagem: '/produtos/mordedor.webp' },
  { id: 4, nome: 'Coleira Iluminada', preco: 34.9, imagem: '/produtos/coleira.jfif', destaque: true },
  { id: 5, nome: 'Arranhador para Gatos', preco: 129.9, imagem: '/produtos/arranhador.webp' },
  { id: 6, nome: 'Osso para Cães', preco: 22.5, imagem: '/produtos/osso.webp', promocao: true },
];

const brands = [
  { name: "Royal Canin", logo: royal },
  { name: "Golden", logo: golden },
  { name: "Primier", logo: primier },
  { name: "Formula Natural", logo: natural },
  { name: "Whiskas", logo: whiskas },
  { name: "Golden", logo: golden },
];

export default function MercadoriasPage() {
  const router = useRouter();
  const [quantidades, setQuantidades] = useState<{ [key: number]: number }>({});

  const handleQuantidadeChange = (produtoId: number, quantidade: number) => {
    setQuantidades((prev) => ({ ...prev, [produtoId]: quantidade }));
  };

  const handleComprar = (produto: any) => {
    const quantidade = quantidades[produto.id] || 1;

    // Redireciona para /carrinho passando produto e quantidade na URL
    router.push(`/carrinho?produto=${encodeURIComponent(produto.nome)}&quantidade=${quantidade}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <div className="w-full bg-[#FF7043] h-32 flex items-center justify-between px-8 relative">
        <Link href="/" className="flex items-center gap-2 bg-white hover:bg-gray-100 text-[#FF7043] px-4 py-2 rounded-lg shadow-md transition-all">
          <ArrowLeft size={20} weight="bold" />
          <span className="font-medium">Voltar</span>
        </Link>

        <h1 className="text-3xl font-bold text-white">Nossas Mercadorias</h1>

        <div className="flex items-center gap-4">
          <div className="relative w-38 h-38">
            <Image src={catdog} alt="Gato e cachorro" fill className="object-contain" quality={100} />
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex gap-2">
             <Link href="/carrinho" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-full transition-all">
              <span className="text-lg">🛒</span>
              <span className="font-bold hidden sm:inline">Carrinho</span>
             </Link>

              <Link href="/login" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-full transition-all" title="Login/Cadastro">
                <UserCircle size={24} weight="fill" />
                <span className="font-bold hidden sm:inline">Login</span>
              </Link>
            </div>
            <Link href="/cadastro" className="text-white text-sm font-bold hover:underline">Cadastre-se</Link>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-8 max-w-6xl mx-auto">
        <p className="text-[1rem] md:text-[1.2rem] lg:text-[1.25rem] font-bold text-center mb-8">
          Encontre os melhores produtos para o bem-estar do seu pet.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {produtos.map((produto, index) => {
            const quantidade = quantidades[produto.id] || 1;
            const total = (produto.preco * quantidade).toFixed(2);
            return (
              <motion.div
                key={produto.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                className={`border rounded-xl shadow-md p-4 hover:shadow-lg transition relative ring-2 ring-orange-500`}
              >
                {produto.promocao && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    PROMO!
                  </div>
                )}

                <div className="w-full h-48 relative mb-4">
                  <Image src={produto.imagem} alt={produto.nome} fill className={`object-contain ${produto.id === 6 ? 'scale-75' : ''}`} />
                </div>
                <h2 className="text-xl font-semibold">{produto.nome}</h2>
                <p className="text-orange-600 font-bold">R$ {produto.preco.toFixed(2)}</p>

                <div className="mt-2">
                  <label className="block text-sm font-medium mb-1">Quantidade</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((q) => (
                      <button
                        key={q}
                        className={`px-3 py-1 rounded-md border text-sm font-medium transition-all 
                          ${quantidades[produto.id] === q ? 'bg-orange-500 text-white border-orange-500' : 'bg-white border-gray-300 text-gray-800 hover:bg-orange-100'}`}
                        onClick={() => handleQuantidadeChange(produto.id, q)}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-sm font-medium">Total: <span className="text-orange-600 font-bold">R$ {total}</span></p>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded w-full"
                  onClick={() => handleComprar(produto)}
                >
                  Comprar
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </main>

      <section className="bg-[#FF7043] py-16 text-white">
        <div className='container mx-auto px-4'>
          <div className='border-b border-white/20 pb-8'>
            <h4 className='text-3xl font-semibold mb-8 text-center'>Marcas que trabalhamos</h4>
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
              {brands.map((item, index) => (
                <div key={index}>
                  <Image src={item.logo} alt={item.name} width={100} height={50} quality={100} style={{ width: "auto", height: "auto" }} className="object-contain" />
                </div>
              ))}
            </div>
          </div>

          <footer className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 mt-5'>
            <div>
              <h3 className='text-2xl font-semibold mb-2'>Pet Shop Amigo de 4 Patas</h3>
              <p className='mb-4'>Cuidando do seu melhor amigo com amor e dedicação.</p>
              <a target="_blank" href={`https://wa.me/5516996293813?text=Olá, vim pelo site e gostaria de mais informações sobre`} className='bg-green-500 px-4 py-2 rounded-md'>
                Contato via Whatsapp
              </a>
            </div>

            <div>
              <h3 className='text-2xl font-semibold mb-2'>Contatos</h3>
              <p>Email: teste@teste.com</p>
              <p>Telefone: (XX) 123456-7894</p>
              <p>Rua X, Centro, Taquaritinga | SP</p>
            </div>

            <div>
              <h3 className='text-2xl font-semibold mb-2'>Redes Sociais</h3>
              <div className='flex gap-4'>
                <a href="#" target='_blank'><FacebookLogo className='w-8 h-8' /></a>
                <a href="#" target='_blank'><InstagramLogo className='w-8 h-8' /></a>
                <a href="#" target='_blank'><TwitterLogo className='w-8 h-8' /></a>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
