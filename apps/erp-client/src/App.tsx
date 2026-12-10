import { Route, Routes } from "react-router-dom"
import Shell from "./components/Shell"
import { CustomersProvider } from "./context/CustomersContext"
import Placeholder from "./pages/Placeholder"
import CustomersPage from "./pages/CustomersPage"

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Placeholder title="Entrar" />} />
      <Route
        path="/acesso/:token"
        element={<Placeholder title="Criar senha" />}
      />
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
        <Route path="produtos" element={<Placeholder title="Produtos" />} />
        <Route
          path="fornecedores"
          element={<Placeholder title="Fornecedores" />}
        />
        <Route path="estoque" element={<Placeholder title="Estoque" />} />
        <Route path="vendas" element={<Placeholder title="Vendas" />} />
        <Route path="financeiro" element={<Placeholder title="Financeiro" />} />
        <Route path="cadastros" element={<Placeholder title="Cadastros" />} />
        <Route path="conta" element={<Placeholder title="Conta" />} />
      </Route>
    </Routes>
  )
}
