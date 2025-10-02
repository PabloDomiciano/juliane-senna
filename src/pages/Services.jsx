import React from 'react'
import Link from 'next/link'

const Services = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-content">
          <h1>Serviços</h1>
          <p>
            Entenda um pouco a forma como trabalhamos e os serviços que
            oferecemos.
          </p>
          <Link href="/contact" className="btn">Solicite um Conceito Exclusivo</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Nossos Serviços</h2>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">
                  <i className="fas fa-box-open"></i>
                </div>
              </div>
              <h3>Kit Pague e Monte</h3>
              <p>
                Alugue nosso kit completo e monte você mesmo! Ideal para quem
                busca praticidade e economia. Inclui tudo que você precisa para
                uma decoração encantadora com instruções simples de montagem.
              </p>
              <div className="service-feature-badge">Mais Econômico</div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">
                  <i className="fas fa-palette"></i>
                </div>
              </div>
              <h3>Decoração Padrão</h3>
              <p>
                Nossa equipe monta e desmonta tudo para você! Escolha entre os
                tamanhos PP, P, M ou G e personalize cores e tema. Móveis de alta
                qualidade garantindo um resultado profissional.
              </p>
              <div className="service-feature-badge">Mais Popular</div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">
                  <i className="fas fa-gem"></i>
                </div>
              </div>
              <h3>Decoração Exclusiva</h3>
              <p>
                Criação totalmente personalizada do zero! Desenvolvemos projetos
                únicos que refletem sua personalidade. Desde o conceito até a
                execução, cada detalhe é pensado especialmente para você.
              </p>
              <div className="service-feature-badge">Premium</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services

