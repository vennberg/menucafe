export function formatPrice(centavos: number): string {
  return `R$ ${(centavos / 100).toFixed(2).replace('.', ',')}`
}

export function generateOrderId(): string {
  const timestamp = Date.now()
  const suffix = Math.random().toString(36).substring(2, 6)
  return `ped_${timestamp}_${suffix}`
}
