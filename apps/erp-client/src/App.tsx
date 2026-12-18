import { Route, Routes } from "react-router-dom"
import Shell from "./components/Shell"
import Login from "./pages/Login"
import { CustomersProvider } from "./context/CustomersContext"
import { ProductsProvider } from "./context/ProductsContext"
import Placeholder from "./pages/Placeholder"
import RequireAuth from "./components/RequireAuth"
import CustomersPage from "./pages/CustomersPage"
import ProductsPage from "./pages/ProductsPage"
import StockPage from "./pages/StockPage"
import CreatePassword from "./pages/CreatePassword"
import OrdersPage from "./pages/OrdersPage"

export default function App() {
  return (
    <Routes>
      <Route path="/acesso/:token" element={<CreatePassword />} />
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route element={<Shell />}>
          <Route index element={<Placeholder title="Início" />} />
          <Route
            path="clientes"
            element={
              <CustomersProvider>
                <CustomersPage />
              </CustomersProvider>
            }
          />
          <Route
            path="produtos"
            element={
              <ProductsProvider>
                <ProductsPage />
              </ProductsProvider>
            }
          />
          <Route
            path="fornecedores"
            element={<Placeholder title="Fornecedores" />}
          />
          <Route path="estoque" element={<StockPage />} />
          <Route path="vendas" element={<OrdersPage />} />
          <Route path="financeiro" element={<Placeholder title="Financeiro" />} />
          <Route path="cadastros" element={<Placeholder title="Cadastros" />} />
          <Route path="conta" element={<Placeholder title="Conta" />} />
        </Route>
      </Route>
    </Routes>
  )
}
