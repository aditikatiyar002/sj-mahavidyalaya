
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/sj-logo.png'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/admissions', label: 'Admissions' },
  // { to: '/departments', label: 'Departments' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/notices', label: 'Notices' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="container-default flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="SJ Mahavidyalaya" className="h-10 w-10" />
          <div className="leading-tight">
            <div className="font-bold text-sjnavy text-lg">SJ Mahavidyalaya</div>
            <div className="text-xs text-sjslate/70">Ramaipur</div>
          </div>
        </Link>
        <button className="md:hidden p-2 rounded-lg border" onClick={()=>setOpen(!open)} aria-label="Toggle menu">☰</button>
        <nav className={`md:flex gap-6 items-center ${open ? 'block' : 'hidden md:block'}`}>
          {nav.map((n)=>(
            <NavLink key={n.to} to={n.to} className={({isActive})=>`px-2 py-2 hover:text-sjblue ${isActive ? 'text-sjblue font-semibold' : ''}`}
              onClick={()=>setOpen(false)}>{n.label}</NavLink>
          ))}
          <a href="#apply" className="btn-primary">Apply Now</a>
        </nav>
      </div>
    </header>
  )
}
