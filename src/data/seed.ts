import { categorias, produtos } from './products'

export function seedData() {
  if (!localStorage.getItem('cafemenu:categorias')) {
    localStorage.setItem('cafemenu:categorias', JSON.stringify(categorias))
  }
  if (!localStorage.getItem('cafemenu:produtos')) {
    localStorage.setItem('cafemenu:produtos', JSON.stringify(produtos))
  }
  if (!localStorage.getItem('cafemenu:pedidos')) {
    localStorage.setItem('cafemenu:pedidos', JSON.stringify([]))
  }
}
