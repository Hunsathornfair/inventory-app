import type { Product } from '../types'
import SummaryCard from '../components/SummaryCard'

interface DashboardPageProps {
  products: Product[]
}

export default function DashboardPage({ products }: DashboardPageProps) {
  const totalProducts = products.length

  const totalStockValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  )

  const outOfStockCount = products.filter(
    (product) => product.quantity === 0
  ).length

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-gray-800">Dashboard</h2>

      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          title="จำนวนรายการสินค้าทั้งหมด"
          value={totalProducts}
          subtitle="นับจำนวนชนิดของสินค้า"
        />
        <SummaryCard
          title="มูลค่ารวมของสต๊อก"
          value={`${totalStockValue.toLocaleString()} บาท`}
          subtitle="คำนวณจาก price × quantity"
        />
        <SummaryCard
          title="สินค้าที่ของหมด"
          value={outOfStockCount}
          subtitle="รายการที่ quantity เท่ากับ 0"
        />
      </div>
    </div>
  )
}