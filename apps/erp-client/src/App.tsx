import { Route, Routes } from "react-router-dom"
import Shell from "./components/Shell"
import Login from "./pages/Login"
import { CustomersProvider } from "./context/CustomersContext"
import Placeholder from "./pages/Placeholder"
import RequireAuth from "./components/RequireAuth"
import Orders from "./pages/Orders"

export default function App() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/login" element={<Login />} />

      <Route
        path="/acesso/:token"
        element={<Placeholder title="Criar senha" />}
      />

      {/* Rotas protegidas */}
      <Route element={<RequireAuth />}>
        <Route element={<Shell />}>
          <Route index element={<Placeholder title="Início" />} />

          <Route
            path="clientes"
            element={
              <CustomersProvider>
                <Placeholder title="Clientes" />
              </CustomersProvider>
            }
          />

          <Route path="produtos" element={<Placeholder title="Produtos" />} />

          <Route
            path="fornecedores"
            element={<Placeholder title="Fornecedores" />}
          />

          <Route path="estoque" element={<Placeholder title="Estoque" />} />

          {/* Tela de vendas */}
          <Route path="vendas" element={<Orders />} />

          <Route
            path="financeiro"
            element={<Placeholder title="Financeiro" />}
          />

          <Route path="cadastros" element={<Placeholder title="Cadastros" />} />

          <Route path="conta" element={<Placeholder title="Conta" />} />
        </Route>
      </Route>
    </Routes>
  )
}
