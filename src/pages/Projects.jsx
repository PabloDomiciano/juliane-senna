"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useDriveImages } from '../hooks/useDriveImages'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const { projects, loading, error } = useDriveImages()

  const filterProjects = (filter) => {
    setActiveFilter(filter)
  }

  const getFilteredProjects = () => {
    if (activeFilter === 'all') return projects
    return projects.filter(project => project.category === activeFilter)
  }

  const getCategoryLabel = (category) => {
    const labels = {
      monte: "Pegue e Monte",
      padrao: "Decoração Padrão",
      exclusiva: "Decoração Exclusiva",
    }
    return labels[category] || category
  }

  const mapFilterToCategory = (filter) => {
    const mapping = {
      wedding: "monte",
      corporate: "padrao",
      celebration: "exclusiva",
    }
    return mapping[filter] || filter
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-content">
          <h1>Conheça o Nosso Portfólio de Decorações</h1>
          <p>
            Aqui você encontra uma seleção exclusiva dos nossos projetos mais
            marcantes, cada um refletindo nossa paixão por transformar eventos em
            experiências memoráveis.
          </p>
          <Link href="/contact" className="btn">Solicite um Conceito Exclusivo</Link>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio" id="portfolio">
        <div className="container">
          <div className="section-title">
            <h2>Galeria de Experiências</h2>
          </div>

          <div className="portfolio-filter">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => filterProjects('all')}
            >
              Todos
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'monte' ? 'active' : ''}`}
              onClick={() => filterProjects('monte')}
            >
              Pegue e Monte
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'padrao' ? 'active' : ''}`}
              onClick={() => filterProjects('padrao')}
            >
              Decoração Padrão
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'exclusiva' ? 'active' : ''}`}
              onClick={() => filterProjects('exclusiva')}
            >
              Decoração Exclusiva
            </button>
          </div>

          <div className="portfolio-grid">
            {loading && (
              <div className="loading-state">
                <i className="fas fa-spinner fa-spin"></i>
                <p>Carregando projetos...</p>
              </div>
            )}
            
            {error && (
              <div className="loading-state">
                <i className="fas fa-exclamation-circle"></i>
                <p>Erro ao carregar projetos: {error}</p>
              </div>
            )}

            {!loading && !error && getFilteredProjects().length === 0 && (
              <div className="loading-state">
                <i className="fas fa-exclamation-circle"></i>
                <p>Nenhum projeto encontrado nesta categoria.</p>
              </div>
            )}

            {!loading && !error && getFilteredProjects().map((project) => (
              <div 
                key={project.id} 
                className="portfolio-item"
                data-category={project.category}
              >
                <img 
                  src={project.imageUrl} 
                  alt={project.name} 
                  className="portfolio-img" 
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/2a4d6e/ffffff?text=Imagem+Não+Carregada'
                  }}
                />
                <div className="portfolio-overlay">
                  <h3>{project.name}</h3>
                  <p>{getCategoryLabel(project.category)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects

