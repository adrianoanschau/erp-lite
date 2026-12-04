import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { applyTheme, getTheme } from "./theme"
import App from "./App"
import "@fontsource/inter/400.css"
import "@fontsource/inter/500.css"
import "@fontsource/inter/600.css"
import "@fontsource/lato/900.css"
import "./index.css"

applyTheme(getTheme())

const root = document.getElementById("root")
if (!root) throw new Error("Elemento #root não encontrado.")

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
