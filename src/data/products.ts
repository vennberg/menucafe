import type { Categoria, Produto } from '../types'

export const categorias: Categoria[] = [
  { id: 'cat_001', nome: 'Cafés', ordem: 1 },
  { id: 'cat_002', nome: 'Doces', ordem: 2 },
  { id: 'cat_003', nome: 'Salgados', ordem: 3 },
  { id: 'cat_004', nome: 'Bebidas Geladas', ordem: 4 },
]

export const produtos: Produto[] = [
  // Cafés
  {
    id: 'prod_001',
    nome: 'Cappuccino',
    descricao: 'Café expresso com leite vaporizado e espuma cremosa',
    preco: 1290,
    categoria: 'Cafés',
    disponivel: true,
  },
  {
    id: 'prod_002',
    nome: 'Espresso',
    descricao: 'Shot puro de café intenso com crema dourada',
    preco: 850,
    categoria: 'Cafés',
    disponivel: true,
  },
  {
    id: 'prod_003',
    nome: 'Flat White',
    descricao: 'Dose dupla com micro-espuma aveludada',
    preco: 1350,
    categoria: 'Cafés',
    disponivel: true,
  },
  {
    id: 'prod_004',
    nome: 'Macchiato',
    descricao: 'Espresso manchado com toque de espuma',
    preco: 990,
    categoria: 'Cafés',
    disponivel: true,
  },
  {
    id: 'prod_005',
    nome: 'Mocha',
    descricao: 'Chocolate rico encontra o espresso escuro',
    preco: 1590,
    categoria: 'Cafés',
    disponivel: true,
  },
  {
    id: 'prod_006',
    nome: 'Espresso Duplo',
    descricao: 'Dose dupla de espresso para os amantes de café forte',
    preco: 890,
    categoria: 'Cafés',
    disponivel: true,
  },

  // Doces
  {
    id: 'prod_007',
    nome: 'Croissant Chocolate',
    descricao: 'Croissant folhado recheado com chocolate meio amargo',
    preco: 1090,
    categoria: 'Doces',
    disponivel: true,
  },
  {
    id: 'prod_008',
    nome: 'Croissant Amêndoas',
    descricao: 'Croissant crocante coberto com lâminas de amêndoa',
    preco: 1190,
    categoria: 'Doces',
    disponivel: true,
  },
  {
    id: 'prod_009',
    nome: 'Bolo de Cenoura',
    descricao: 'Fatia generosa com cobertura de chocolate',
    preco: 1290,
    categoria: 'Doces',
    disponivel: true,
  },
  {
    id: 'prod_010',
    nome: 'Cookie Artesanal',
    descricao: 'Cookie crocante por fora, macio por dentro, com gotas de chocolate',
    preco: 790,
    categoria: 'Doces',
    disponivel: true,
  },

  // Salgados
  {
    id: 'prod_011',
    nome: 'Pão de Queijo',
    descricao: 'Tradicional mineiro, crocante por fora e macio por dentro',
    preco: 590,
    categoria: 'Salgados',
    disponivel: true,
  },
  {
    id: 'prod_012',
    nome: 'Coxinha',
    descricao: 'Massa crocante recheada com frango desfiado cremoso',
    preco: 890,
    categoria: 'Salgados',
    disponivel: true,
  },
  {
    id: 'prod_013',
    nome: 'Empada de Palmito',
    descricao: 'Massa amanteigada com recheio de palmito temperado',
    preco: 790,
    categoria: 'Salgados',
    disponivel: true,
  },

  // Bebidas Geladas
  {
    id: 'prod_014',
    nome: 'Iced Latte',
    descricao: 'Espresso gelado sobre leite e gelo',
    preco: 1490,
    categoria: 'Bebidas Geladas',
    disponivel: true,
  },
  {
    id: 'prod_015',
    nome: 'Suco de Laranja',
    descricao: 'Suco natural de laranjas frescas',
    preco: 990,
    categoria: 'Bebidas Geladas',
    disponivel: true,
  },
  {
    id: 'prod_016',
    nome: 'Chá Gelado',
    descricao: 'Chá preto gelado com limão e hortelã',
    preco: 890,
    categoria: 'Bebidas Geladas',
    disponivel: true,
  },
]
