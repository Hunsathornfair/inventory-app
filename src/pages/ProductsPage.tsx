import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import type { Product } from '../types'

interface ProductsPageProps {
  products: Product[]
  addProduct: (name: string, price: number, quantity: number) => void
  updateQuantity: (id: number, delta: number) => void
  deleteProduct: (id: number) => void
}

export default function ProductsPage({
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
}: ProductsPageProps) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [search, setSearch] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const parsedPrice = Number(price)
    const parsedQuantity = Number(quantity)

    if (!trimmedName || parsedPrice < 0 || parsedQuantity < 0) {
      alert('กรุณากรอกข้อมูลให้ถูกต้อง')
      return
    }

    addProduct(trimmedName, parsedPrice, parsedQuantity)

    setName('')
    setPrice('')
    setQuantity('')
  }

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [products, search])

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-gray-800">จัดการสินค้า</h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-2xl bg-white p-6 shadow-md md:grid-cols-4"
      >
        <input
          type="text"
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
        />

        <input
          type="number"
          placeholder="ราคา"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
        />

        <input
          type="number"
          placeholder="จำนวนเริ่มต้น"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          เพิ่มสินค้า
        </button>
      </form>

      <div className="mb-6">
        <input
          type="text"
          placeholder="ค้นหาชื่อสินค้า..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-blue-500 md:w-96"
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center text-gray-500 shadow-md">
          ไม่พบสินค้าที่ค้นหา
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onIncrease={() => updateQuantity(product.id, 1)}
              onDecrease={() => updateQuantity(product.id, -1)}
              onDelete={() => deleteProduct(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}