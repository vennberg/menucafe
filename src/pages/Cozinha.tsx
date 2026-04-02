import { useState, useEffect } from 'react'
import { formatPrice } from '../utils/format'
import type { Pedido, StatusPedido } from '../types'

const COLUMNS: { status: StatusPedido; label: string; color: string; dot: string }[] = [
  { status: 'novo', label: 'Novos', color: '#E8734A', dot: 'bg-[#E8734A] shadow-[0_0_8px_rgba(232,115,74,0.6)] animate-pulse-soft' },
  { status: 'preparando', label: 'Preparando', color: '#D4A843', dot: 'bg-[#D4A843] shadow-[0_0_8px_rgba(212,168,67,0.4)]' },
  { status: 'pronto', label: 'Pronto', color: '#5A9E6F', dot: 'bg-[#5A9E6F] shadow-[0_0_8px_rgba(90,158,111,0.4)]' },
]

function loadPedidos(): Pedido[] {
  return JSON.parse(localStorage.getItem('cafemenu:pedidos') || '[]')
}

function savePedidos(pedidos: Pedido[]) {
  localStorage.setItem('cafemenu:pedidos', JSON.stringify(pedidos))
}

function formatTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

export default function Cozinha() {
  const [pedidos, setPedidos] = useState<Pedido[]>(loadPedidos)

  // Polling every 2s + storage event
  useEffect(() => {
    const interval = setInterval(() => setPedidos(loadPedidos()), 2000)
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'cafemenu:pedidos') setPedidos(loadPedidos())
    }
    window.addEventListener('storage', onStorage)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const updateStatus = (id: string, newStatus: StatusPedido) => {
    const updated = pedidos.map(p =>
      p.id === id ? { ...p, status: newStatus, atualizadoEm: new Date().toISOString() } : p
    )
    savePedidos(updated)
    setPedidos(updated)
  }

  const arquivar = (id: string) => {
    const updated = pedidos.map(p =>
      p.id === id ? { ...p, status: 'arquivado' as StatusPedido, atualizadoEm: new Date().toISOString() } : p
    )
    savePedidos(updated)
    setPedidos(updated)
  }

  const activePedidos = pedidos.filter(p => p.status !== 'arquivado')

  return (
    <div className="min-h-screen bg-surface-container-lowest font-body text-on-surface flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full flex justify-between items-center px-6 py-4 bg-surface/85 backdrop-blur-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">coffee</span>
            <h1 className="text-2xl font-headline text-primary tracking-tight italic">CaféMenu</h1>
          </div>
          <div className="h-6 w-px bg-surface-variant" />
          <span className="text-surface-variant font-body text-base">Painel da Cozinha</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-surface-variant text-sm">schedule</span>
            <span className="text-primary font-mono text-sm tracking-widest">
              {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </header>

      {/* Kanban */}
      <section className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-0 overflow-hidden">
        {COLUMNS.map(col => {
          const colPedidos = activePedidos
            .filter(p => p.status === col.status)
            .sort((a, b) => new Date(a.criadoEm).getTime() - new Date(b.criadoEm).getTime())

          return (
            <div key={col.status} className="flex flex-col bg-[#1a0f0a] border-r border-[#2a1a12] last:border-r-0">
              {/* Column Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#2a1a12]">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${col.dot}`} />
                  <h2 className="text-on-surface font-semibold tracking-wide uppercase text-sm">{col.label}</h2>
                </div>
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                  style={{ backgroundColor: `${col.color}15`, color: col.color }}
                >
                  {colPedidos.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {colPedidos.length === 0 && (
                  <div className="border-2 border-dashed border-[#2a1a12] rounded-xl p-8 flex flex-col items-center justify-center text-center opacity-40">
                    <span className="material-symbols-outlined text-4xl mb-2">
                      {col.status === 'pronto' ? 'done_all' : col.status === 'preparando' ? 'skillet' : 'notifications'}
                    </span>
                    <p className="text-sm">
                      {col.status === 'novo' && 'Nenhum pedido novo'}
                      {col.status === 'preparando' && 'Nenhum pedido em preparo'}
                      {col.status === 'pronto' && 'Pedidos prontos aparecerão aqui'}
                    </p>
                  </div>
                )}
                {colPedidos.map(pedido => (
                  <div
                    key={pedido.id}
                    className="bg-[#2A1A12] rounded-xl p-4 shadow-lg"
                    style={{ borderLeft: `4px solid ${col.color}` }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-mono text-primary text-lg font-bold leading-none">
                          #{pedido.id.slice(-4)}
                        </p>
                        <p className="text-surface-variant text-xs mt-1">{formatTime(pedido.criadoEm)}</p>
                      </div>
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tighter">
                        Mesa {pedido.mesa}
                      </span>
                    </div>
                    <div className="space-y-1 mb-3">
                      {pedido.itens.map(item => (
                        <p key={item.produtoId} className="text-primary font-medium text-sm">
                          {item.quantidade}x {item.nome}
                        </p>
                      ))}
                    </div>
                    {pedido.observacoes && (
                      <p className="text-surface-variant text-xs italic bg-surface p-2 rounded-lg border border-surface-container/50 mb-3">
                        "{pedido.observacoes}"
                      </p>
                    )}
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-outline text-xs">{formatPrice(pedido.total)}</span>
                    </div>

                    {/* Action Buttons */}
                    {col.status === 'novo' && (
                      <button
                        onClick={() => updateStatus(pedido.id, 'preparando')}
                        className="w-full bg-gradient-to-r from-[#D4A843] to-primary-container text-on-primary font-bold py-2 rounded-lg text-sm hover:brightness-110 active:scale-95 transition-all"
                      >
                        Preparando
                      </button>
                    )}
                    {col.status === 'preparando' && (
                      <button
                        onClick={() => updateStatus(pedido.id, 'pronto')}
                        className="w-full bg-green-status text-surface font-bold py-2 rounded-lg text-sm hover:brightness-110 active:scale-95 transition-all"
                      >
                        Pronto
                      </button>
                    )}
                    {col.status === 'pronto' && (
                      <button
                        onClick={() => arquivar(pedido.id)}
                        className="w-full bg-surface-variant text-primary font-bold py-2 rounded-lg text-sm hover:bg-surface-container transition-all"
                      >
                        Arquivar
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}
