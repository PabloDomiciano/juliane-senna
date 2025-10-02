"use client"

import React from 'react'
// Imagem será carregada diretamente do public

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-about">
            <img
              src="/img/logo.png"
              alt="Logo Juliane Senna"
              className="footer-logo"
            />
            <p>
              Transformando eventos em experiências visuais extraordinárias
              através de designs ousados e inovadores que desafiam o
              convencional.
            </p>
          </div>
        </div>
        <div className="social-links">
          <li>
            <a href="https://www.instagram.com/julianesenna_decor/">
              <i className="fab fa-instagram"></i>
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/5544998111761?text=Olá, gostaria de saber mais sobre os serviços de decoração."
            >
              <i className="fab fa-whatsapp"></i>
            </a>
          </li>
        </div>
        <div className="copyright">
          <p>
            &copy; 2025 Juliane Senna Decorações. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

