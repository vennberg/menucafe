export type Produto = {
  id: string
  nome: string
  descricao: string
  preco: number // centavos
  categoria: string
  imagem?: string
  disponivel: boolean
}

export type Categoria = {
  id: string
  nome: string
  ordem: number
}

export type ItemCarrinho = {
  produtoId: string
  nome: string
  preco: number // centavos
  quantidade: number
  imagem?: string
}

export type StatusPedido = 'novo' | 'preparando' | 'pronto' | 'arquivado'

export type Pedido = {
  id: string
  mesa: number
  itens: ItemCarrinho[]
  observacoes?: string
  total: number // centavos
  status: StatusPedido
  criadoEm: string
  atualizadoEm: string
}
