import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import DashboardPage from './pages/DashboardPage'
import ProductsPage from './pages/ProductsPage'
import { useInventory } from './hooks/useInventory'

export default function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Navbar />

        <Routes>
          <Route path="/" element={<DashboardPage products={products} />} />
          <Route
            path="/products"
            element={
              <ProductsPage
                products={products}
                addProduct={addProduct}
                updateQuantity={updateQuantity}
                deleteProduct={deleteProduct}
              />
            }
          />
        </Routes>
      </div>
    </div>
  )
}