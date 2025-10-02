"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
// Imagem será carregada diretamente do public

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const isActive = (path) => {
    return pathname === path
  }

  return (
    <header>
      <div className="container header-content">
        <div className="logo">
          <Link href="/">
            <img src="/img/logo.png" alt="Logo Juliane Senna" />
          </Link>
        </div>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link 
              href="/" 
              className={isActive('/') ? 'active' : ''}
              onClick={closeMenu}
            >
              Início
            </Link>
          </li>
          <li>
            <Link 
              href="/services" 
              className={isActive('/services') ? 'active' : ''}
              onClick={closeMenu}
            >
              Serviços
            </Link>
          </li>
          <li>
            <Link 
              href="/projects" 
              className={isActive('/projects') ? 'active' : ''}
              onClick={closeMenu}
            >
              Portfólio
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className={isActive('/about') ? 'active' : ''}
              onClick={closeMenu}
            >
              Sobre
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className={isActive('/contact') ? 'active' : ''}
              onClick={closeMenu}
            >
              Contato
            </Link>
          </li>
        </ul>
        <div className={`menu-btn ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
      </div>
    </header>
  )
}

export default Header

