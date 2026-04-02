import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice, generateOrderId } from '../utils/format'
import type { Pedido } from '../types'

export default function Carrinho() {
  const navigate = useNavigate()
  const { itens, atualizar, limpar, total, totalItens } = useCart()
  const [mesa, setMesa] = useState('')
  const [observacoes, setObservacoes] = useState('')
  const [confirmacao, setConfirmacao] = useState<{ id: string; mesa: number } | null>(null)

  const mesaValida = /^\d+$/.test(mesa) && Number(mesa) >= 1 && Number(mesa) <= 99
  const podeEnviar = itens.length > 0 && mesaValida

  const enviarPedido = () => {
    if (!podeEnviar) return

    const pedido: Pedido = {
      id: generateOrderId(),
      mesa: Number(mesa),
      itens: itens.map(i => ({
        produtoId: i.produtoId,
        nome: i.nome,
        preco: i.preco,
        quantidade: i.quantidade,
      })),
      observacoes: observacoes.trim() || undefined,
      total,
      status: 'novo',
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
    }

    const pedidos: Pedido[] = JSON.parse(localStorage.getItem('cafemenu:pedidos') || '[]')
    pedidos.push(pedido)
    localStorage.setItem('cafemenu:pedidos', JSON.stringify(pedidos))

    setConfirmacao({ id: pedido.id, mesa: pedido.mesa })
    limpar()
    setMesa('')
    setObservacoes('')
  }

  // Confirmation screen
  if (confirmacao) {
    return (
      <div className="min-h-screen bg-surface font-body text-on-surface max-w-[430px] mx-auto flex flex-col items-center justify-center px-6">
        <span className="material-symbols-outlined text-green-status text-6xl mb-4">check_circle</span>
        <h1 className="font-headline text-2xl text-primary italic mb-2">Pedido Enviado!</h1>
        <p className="text-on-surface-variant text-center mb-1">
          Pedido <span className="font-mono text-primary">#{confirmacao.id.slice(-8)}</span>
        </p>
        <p className="text-on-surface-variant text-center mb-8">
          Mesa {confirmacao.mesa}
        </p>
        <button
          onClick={() => navigate('/')}
          className="w-full h-[52px] rounded-xl bg-gradient-to-r from-primary-container to-[#B8955A] flex items-center justify-center active:scale-[0.98] transition-all"
        >
          <span className="font-headline text-[17px] text-on-primary">Voltar ao Cardápio</span>
        </button>
      </div>
    )
  }

  // Empty cart
  if (itens.length === 0) {
    return (
      <div className="min-h-screen bg-surface font-body text-on-surface max-w-[430px] mx-auto flex flex-col">
        <header className="h-16 flex items-center px-6 bg-surface-container-low sticky top-0 z-50">
          <button onClick={() => navigate('/')} className="mr-4">
            <span className="material-symbols-outlined text-secondary">arrow_back_ios</span>
          </button>
          <h1 className="font-headline text-[20px] text-primary italic">Seu Pedido</h1>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <span className="material-symbols-outlined text-outline-variant text-6xl mb-4">shopping_bag</span>
          <p className="text-on-surface-variant mb-6">Seu carrinho está vazio</p>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary-container to-[#B8955A] active:scale-[0.98] transition-all"
          >
            <span className="font-headline text-on-primary">Ver cardápio</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface max-w-[430px] mx-auto flex flex-col">
      {/* Header */}
      <header className="h-16 flex items-center px-6 bg-surface-container-low sticky top-0 z-50">
        <button onClick={() => navigate('/')} className="mr-4">
          <span className="material-symbols-outlined text-secondary">arrow_back_ios</span>
        </button>
        <h1 className="font-headline text-[20px] text-primary italic">Seu Pedido</h1>
      </header>

      {/* Content */}
      <section className="flex-1 px-6 pt-6 pb-8 space-y-8">
        {/* Cart Items */}
        <div className="space-y-[10px]">
          {itens.map(item => (
            <div key={item.produtoId} className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container flex items-center justify-center">
                <span className="material-symbols-outlined text-outline-variant">coffee</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] font-semibold text-on-surface leading-none truncate">{item.nome}</h3>
                <p className="text-[13px] text-outline mt-1">{formatPrice(item.preco)}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-surface-container rounded-full px-1 py-1">
                  <button
                    onClick={() => atualizar(item.produtoId, item.quantidade - 1)}
                    className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary active:scale-90 transition-transform"
                  >
                    <span className="material-symbols-outlined text-[14px]">remove</span>
                  </button>
                  <span className="text-[15px] font-medium text-on-surface w-4 text-center">{item.quantidade}</span>
                  <button
                    onClick={() => atualizar(item.produtoId, item.quantidade + 1)}
                    className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary active:scale-90 transition-transform"
                  >
                    <span className="material-symbols-outlined text-[14px]">add</span>
                  </button>
                </div>
                <span className="text-[14px] font-semibold text-primary min-w-[65px] text-right">
                  {formatPrice(item.preco * item.quantidade)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[14px] text-on-surface block font-medium">Número da Mesa</label>
            <div className="relative">
              <input
                type="number"
                min={1}
                max={99}
                value={mesa}
                onChange={e => setMesa(e.target.value)}
                placeholder="Ex: 5"
                className="w-full bg-surface-container-low border border-primary/30 focus:border-primary h-12 px-4 rounded-xl text-on-surface font-medium focus:ring-0 focus:outline-none"
              />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary opacity-50">table_restaurant</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[14px] text-on-surface block font-medium">Observações (opcional)</label>
            <textarea
              value={observacoes}
              onChange={e => setObservacoes(e.target.value)}
              placeholder="Ex: sem açúcar, alergia a nozes..."
              rows={3}
              className="w-full bg-surface-container-low border border-primary/30 focus:border-primary p-4 rounded-xl text-on-surface font-medium focus:ring-0 focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="pt-4 border-t border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center text-[14px]">
            <span className="text-outline">Itens: {totalItens}</span>
            <span className="text-on-surface-variant">Subtotal: {formatPrice(total)}</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="font-headline text-[18px] text-on-surface italic">Total</span>
            <span className="font-headline text-[20px] text-primary">{formatPrice(total)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-6 pt-2">
          <div className="w-full">
            <button
              onClick={enviarPedido}
              disabled={!podeEnviar}
              className="w-full h-[52px] rounded-xl bg-gradient-to-r from-primary-container to-[#B8955A] shadow-lg shadow-black/30 flex items-center justify-center active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
            >
              <span className="font-headline text-[17px] text-on-primary">Enviar Pedido</span>
            </button>
            <p className="text-[11px] text-outline text-center mt-3 opacity-80">
              Pedido enviado direto para a cozinha
            </p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="text-primary text-[14px] font-medium underline underline-offset-4 decoration-primary/40 hover:text-white transition-colors"
          >
            Voltar ao cardápio
          </button>
        </div>
      </section>
    </div>
  )
}
