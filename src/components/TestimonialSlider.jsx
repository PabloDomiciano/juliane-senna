"use client"

import React, { useState, useEffect } from 'react'

// Dados dos testimonials
const testimonialsData = [
  {
    text: "A Juliane não apenas decorou nosso casamento, ela criou uma experiência imersiva que nossos convidados nunca esquecerão. Cada detalhe contava nossa história de amor de maneira surreal e profundamente pessoal.",
    author: "Carolina e Rodrigo - Noivos",
  },
  {
    text: "Trabalhar com a Juliane foi transformador! Ela capturou perfeitamente a essência da nossa marca e criou um ambiente corporativo que impressiona todos os nossos clientes e inspira nossa equipe diariamente.",
    author: "Marcelo Silva - CEO Empresa Tech",
  },
  {
    text: "A decoração da nossa festa de 15 anos superou todas as expectativas. A Juliane tem um talento incrível para transformar sonhos em realidade. Todos os nossos convidados ficaram maravilhados!",
    author: "Familia Oliveira - Festa de 15 Anos",
  },
  {
    text: "Profissionalismo, criatividade e atenção aos detalhes. A Juliane entregou muito mais do que esperávamos para o lançamento do nosso produto. O espaço ficou absolutamente deslumbrante!",
    author: "Ana Costa - Diretora de Marketing",
  },
  {
    text: "Contratamos a Juliane para decorar nosso restaurante e o resultado foi extraordinário. Ela conseguiu criar uma atmosfera única que reflete perfeitamente nossa culinária e filosofia.",
    author: "Chef Ricardo - Restaurante Estrela",
  },
]

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
    )
  }

  useEffect(() => {
    const interval = setInterval(() => {
      next()
    }, 5000)

    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <div className="testimonial-slider">
      <div className="testimonial-track">
        {testimonialsData.map((testimonial, index) => (
          <div 
            key={index}
            className={`testimonial ${index === currentIndex ? 'active' : ''}`}
          >
            <p className="testimonial-text">{testimonial.text}</p>
            <p className="testimonial-author">{testimonial.author}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TestimonialSlider

