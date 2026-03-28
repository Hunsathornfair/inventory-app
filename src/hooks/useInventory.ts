import { useState } from 'react'
import type { Product } from '../types'

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'ปากกา', price: 15, quantity: 10 },
    { id: 2, name: 'สมุด', price: 35, quantity: 5 },
    { id: 3, name: 'ดินสอ', price: 10, quantity: 0 },
  ])

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    }

    setProducts((prev) => [...prev, newProduct])
  }

  const updateQuantity = (id: number, delta: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(0, product.quantity + delta),
            }
          : product
      )
    )
  }

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== id))
  }

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
  }
}