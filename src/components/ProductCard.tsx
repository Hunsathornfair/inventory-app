import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  onIncrease: () => void
  onDecrease: () => void
  onDelete: () => void
}

export default function ProductCard({
  product,
  onIncrease,
  onDecrease,
  onDelete,
}: ProductCardProps) {
  const isOutOfStock = product.quantity === 0

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm transition ${
        isOutOfStock ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-white'
      }`}
    >
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <p className="text-sm text-gray-500">ราคา {product.price} บาท</p>
        </div>

        {isOutOfStock && (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
            สินค้าหมด
          </span>
        )}
      </div>

      <div className="mb-4 space-y-1 text-sm text-gray-700">
        <p>จำนวนคงเหลือ: <span className="font-semibold">{product.quantity}</span></p>
        <p>มูลค่ารวมรายการนี้: <span className="font-semibold">{product.price * product.quantity}</span> บาท</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={onIncrease}
          className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          [+] เพิ่ม
        </button>

        <button
          onClick={onDecrease}
          className="rounded-lg bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
        >
          [-] ลด
        </button>

        <button
          onClick={onDelete}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          ลบ
        </button>
      </div>
    </div>
  )
}