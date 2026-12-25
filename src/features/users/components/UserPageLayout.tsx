import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Bell, ChevronDown, CircleHelp, Command, Moon, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'

export function UserPageLayout({ children }: { children: ReactNode }) {
  const usersQuery = useUsers()
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    window.localStorage.getItem('user-management-theme') === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('user-management-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101826' : '#f4f7fb')
  }, [theme])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Command size={19} /></span><span>northstar<span className="brand-dot">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switch"><span className="workspace-avatar">N</span><span><strong>Northstar Studio</strong><small>Free workspace</small></span><ChevronDown size={15} /></div>
        <div className="nav-label">MANAGE</div>
        <nav className="side-nav"><Link className="nav-item active" to="/users"><span className="nav-symbol">◫</span> Users {usersQuery.data && <span className="nav-count">{usersQuery.data.length}</span>}</Link><a className="nav-item" href="#teams"><span className="nav-symbol">⌘</span> Teams</a><a className="nav-item" href="#settings"><span className="nav-symbol">⚙</span> Settings</a></nav>
        <div className="sidebar-bottom"><a className="nav-item" href="#help"><CircleHelp size={17} /> Help centre</a><div className="profile-card"><span className="profile-avatar">KM</span><span><strong>K. Morgan</strong><small>Workspace admin</small></span><MoreDots /></div></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Users</strong></div><div className="topbar-right"><span className="demo-tag">DEMO ENVIRONMENT</span><button className="icon-button theme-toggle" type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button><button className="icon-button" aria-label="Notifications"><Bell size={18} /></button><span className="top-avatar">KM</span></div></header>
        {children}
      </main>
    </div>
  )
}

function MoreDots() { return <span className="more-dots">···</span> }
