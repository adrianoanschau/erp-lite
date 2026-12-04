import { useEffect, useState } from "react"
import { NavLink, Outlet } from "react-router-dom"
import {
  Home,
  Layers,
  LayoutGrid,
  ShoppingBag,
  Truck,
  UserRound,
  Users,
  Wallet,
  Package,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import Logo from "./Logo"

type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const desktopItems: NavItem[] = [
  { to: "/", label: "Início", icon: Home, end: true },
  { to: "/clientes", label: "Clientes", icon: Users },
  { to: "/produtos", label: "Produtos", icon: Package },
  { to: "/fornecedores", label: "Fornecedores", icon: Truck },
  { to: "/estoque", label: "Estoque", icon: Layers },
  { to: "/vendas", label: "Vendas", icon: ShoppingBag },
  { to: "/financeiro", label: "Financeiro", icon: Wallet },
]

const mobileItems: NavItem[] = [
  { to: "/", label: "Início", icon: Home, end: true },
  { to: "/vendas", label: "Vendas", icon: ShoppingBag },
  { to: "/estoque", label: "Estoque", icon: Layers },
  { to: "/financeiro", label: "Financeiro", icon: Wallet },
  { to: "/cadastros", label: "Cadastros", icon: LayoutGrid },
]

function useDesktopShell() {
  const query = "(min-width: 768px)"
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  return matches
}

function Item({
  to,
  label,
  icon: Icon,
  end = false,
  className,
}: NavItem & { className?: string }) {
  return (
    <NavLink
      to={to}
      end={end}
      aria-label={label}
      title={label}
      className={className}
    >
      <Icon size={20} strokeWidth={1.75} />
    </NavLink>
  )
}

export default function Shell() {
  const desktop = useDesktopShell()

  if (!desktop) {
    return (
      <div className="flex min-h-screen flex-col bg-canvas">
        <header className="flex h-14 items-center gap-3 bg-surface px-4">
          <Logo />
          <span className="font-mark text-lg font-black">ERP Lite</span>
        </header>
        <main className="flex-1 p-4">
          <Outlet />
        </main>
        <nav className="grid h-16 grid-cols-5 border-t border-line bg-surface">
          {mobileItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="tab-item flex flex-col items-center justify-center gap-1 text-[11px]"
            >
              <Icon size={20} strokeWidth={1.75} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-canvas">
      <aside className="sidebar flex w-[72px] shrink-0 flex-col">
        <div className="grid h-16 place-items-center">
          <Logo inverted />
        </div>
        <nav className="mt-2 flex flex-1 flex-col">
          {desktopItems.map((item) => (
            <Item key={item.to} {...item} className="nav-item" />
          ))}
        </nav>
        <Item to="/conta" label="Conta" icon={UserRound} className="nav-item" />
      </aside>
      <div className="w-px bg-line" />
      <main className="min-w-0 flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}
