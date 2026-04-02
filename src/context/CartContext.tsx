import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { ItemCarrinho } from '../types'

type CartContextType = {
  itens: ItemCarrinho[]
  adicionar: (item: Omit<ItemCarrinho, 'quantidade'>) => void
  atualizar: (produtoId: string, quantidade: number) => void
  remover: (produtoId: string) => void
  limpar: () => void
  total: number
  totalItens: number
}

const CartContext = createContext<CartContextType | null>(null)

const STORAGE_KEY = 'cafemenu:carrinho'

function loadCart(): ItemCarrinho[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : []
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>(loadCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(itens))
  }, [itens])

  const adicionar = (item: Omit<ItemCarrinho, 'quantidade'>) => {
    setItens(prev => {
      const existing = prev.find(i => i.produtoId === item.produtoId)
      if (existing) {
        return prev.map(i =>
          i.produtoId === item.produtoId
            ? { ...i, quantidade: i.quantidade + 1 }
            : i
        )
      }
      return [...prev, { ...item, quantidade: 1 }]
    })
  }

  const atualizar = (produtoId: string, quantidade: number) => {
    if (quantidade <= 0) {
      remover(produtoId)
      return
    }
    setItens(prev =>
      prev.map(i => (i.produtoId === produtoId ? { ...i, quantidade } : i))
    )
  }

  const remover = (produtoId: string) => {
    setItens(prev => prev.filter(i => i.produtoId !== produtoId))
  }

  const limpar = () => setItens([])

  const total = itens.reduce((acc, i) => acc + i.preco * i.quantidade, 0)
  const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0)

  return (
    <CartContext.Provider
      value={{ itens, adicionar, atualizar, remover, limpar, total, totalItens }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
