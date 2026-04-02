import { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import type { Produto, Categoria } from '../types'

export default function Menu() {
  const navigate = useNavigate()
  const { adicionar, totalItens } = useCart()
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [activeCategory, setActiveCategory] = useState<string>('')
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const cats: Categoria[] = JSON.parse(localStorage.getItem('cafemenu:categorias') || '[]')
    const prods: Produto[] = JSON.parse(localStorage.getItem('cafemenu:produtos') || '[]')
    setCategorias(cats.sort((a, b) => a.ordem - b.ordem))
    setProdutos(prods.filter(p => p.disponivel))
    if (cats.length) setActiveCategory(cats[0].nome)
  }, [])

  const scrollToCategory = (nome: string) => {
    setActiveCategory(nome)
    sectionRefs.current[nome]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleAdd = (produto: Produto) => {
    adicionar({
      produtoId: produto.id,
      nome: produto.nome,
      preco: produto.preco,
    })
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface max-w-[430px] mx-auto relative">
      {/* Header */}
      <header className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 bg-surface/85 backdrop-blur-lg">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">coffee</span>
          <h1 className="text-2xl font-headline text-primary tracking-tight italic">CaféMenu</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">location_on</span>
        </div>
      </header>

      {/* Category Bar */}
      <div className="sticky top-[64px] z-40 bg-surface-container-lowest py-3 flex overflow-x-auto gap-3 px-6 scrollbar-hide">
        {categorias.map(cat => (
          <button
            key={cat.id}
            onClick={() => scrollToCategory(cat.nome)}
            className={`flex-none px-5 py-1.5 rounded-full text-xs font-bold font-label tracking-wide transition-all ${
              activeCategory === cat.nome
                ? 'bg-primary text-on-primary'
                : 'border border-primary/20 text-on-surface-variant'
            }`}
          >
            {cat.nome}
          </button>
        ))}
      </div>

      {/* Products by Category */}
      <main className="pb-32">
        {categorias.map(cat => {
          const catProducts = produtos.filter(p => p.categoria === cat.nome)
          if (!catProducts.length) return null
          return (
            <div
              key={cat.id}
              ref={el => { sectionRefs.current[cat.nome] = el }}
            >
              {/* Section Title */}
              <div className="px-6 mt-8 mb-6">
                <h2 className="text-primary font-headline text-2xl tracking-wide">{cat.nome}</h2>
                <div className="w-12 h-[2px] bg-primary/40 mt-1" />
              </div>

              {/* Grid */}
              <div className="px-6 grid grid-cols-2 gap-x-3 gap-y-8">
                {catProducts.map(produto => (
                  <div key={produto.id} className="flex flex-col group">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container mb-3">
                      {produto.imagem ? (
                        <img
                          src={produto.imagem}
                          alt={produto.nome}
                          className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-4xl text-outline-variant">
                            coffee
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col flex-grow">
                      <h3 className="font-headline text-on-surface text-[15px] leading-tight mb-1">
                        {produto.nome}
                      </h3>
                      <p className="font-body text-outline text-[12px] leading-tight mb-3 line-clamp-2">
                        {produto.descricao}
                      </p>
                      <div className="mt-auto flex justify-between items-center">
                        <span className="font-headline text-primary text-base font-bold">
                          {formatPrice(produto.preco)}
                        </span>
                        <button
                          onClick={() => handleAdd(produto)}
                          className="w-8 h-8 rounded-full bg-primary flex items-center justify-center active:scale-90 transition-transform"
                        >
                          <span className="material-symbols-outlined text-on-primary text-xl">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </main>

      {/* Floating Cart Button */}
      {totalItens > 0 && (
        <button
          onClick={() => navigate('/carrinho')}
          className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.5)] flex items-center justify-center z-50 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-on-primary text-3xl">shopping_bag</span>
          <span className="absolute -top-1 -right-1 bg-tertiary-container text-on-tertiary-container text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface">
            {totalItens}
          </span>
        </button>
      )}
    </div>
  )
}
