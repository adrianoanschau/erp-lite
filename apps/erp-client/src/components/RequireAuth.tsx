import { Navigate, Outlet, useLocation } from "react-router-dom"
import { isAuthenticated } from "../auth/session"

// guarda de rotas sem sessao vai ir pro login

export default function RequireAuth() {
  const location = useLocation()

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
