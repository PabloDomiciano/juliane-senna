"use client"

import React, { useState } from 'react'
import TestimonialSlider from '../components/TestimonialSlider'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envio do formulário
    setTimeout(() => {
      // Criar mensagem para WhatsApp
      const whatsappMessage = 
        `Olá, Juliane Senna Decorações! Meu nome é ${formData.name}.\n\n` +
        `E-mail: ${formData.email}\n` +
        `Telefone: ${formData.phone}\n\n` +
        `Mensagem: ${formData.message}\n`

      // Codificar a mensagem para URL
      const encodedMessage = encodeURIComponent(whatsappMessage)

      // Redirecionar para WhatsApp
      window.location.href = `https://wa.me/5544998111761?text=${encodedMessage}`

      // Resetar formulário
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-content">
          <h1>Preencha o Formulário e Entre em Contato</h1>
          <p>Transformamos espaços comuns em experiências extraordinárias.</p>
          <a href="#contact" className="btn">Solicite um Conceito Exclusivo</a>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" id="about">
        <div className="container">
          <div className="section-title">
            <h2>O Que Nossos Clientes Dizem</h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="section-title">
            <h2>Vamos Criar Juntos</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Entre Em Contato</h3>
              <ul className="contact-details">
                <li><i className="fas fa-phone"></i> (44) 99811-1761</li>
                <li>
                  <i className="fas fa-envelope"></i> contato@julianesenna.com.br
                </li>
                <li><i className="fas fa-map-marker-alt"></i> Paranavaí, Brasil</li>
                <li><i className="fas fa-clock"></i> Seg-Sex: 9h-17h</li>
              </ul>
              <div className="social-links">
                <li>
                  <a href="https://www.instagram.com/julianesenna_decor/">
                    <i className="fab fa-instagram"></i>
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/5544998111761?text=Olá, gostaria de saber mais sobre os serviços de decoração.">
                    <i className="fab fa-whatsapp"></i>
                  </a>
                </li>
              </div>
            </div>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Seu Nome" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Seu E-mail"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Seu Telefone" 
                  value={formData.phone}
                  onChange={handleChange}
                />
                <textarea
                  name="message"
                  placeholder="Conte-nos sobre sua visão..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <button 
                  type="submit" 
                  className="btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Conceito'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact

