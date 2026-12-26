import { useState } from 'react'
import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import { applyTheme, getSavedTheme, saveTheme } from '../utils/theme'
import type { Theme } from '../utils/theme'

interface LayoutProps {
  children: ReactNode
}

function Layout({ children }: LayoutProps) {
  const [theme, setTheme] = useState<Theme>(getSavedTheme)

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    applyTheme(nextTheme)
    saveTheme(nextTheme)
  }

  return (
    <div className="layout">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="layout-main">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
