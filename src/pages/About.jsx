import React from 'react'
import Link from 'next/link'
// Imagem será carregada diretamente do public

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-content">
          <h1>Reinventando a Arte da Decoração de Eventos</h1>
          <p>
            Transformamos espaços comuns em experiências extraordinárias através
            de designs ousados, cores vibrantes e conceitos inovadores que
            desafiam o convencional.
          </p>
          <Link href="/contact" className="btn">Solicite um Conceito Exclusivo</Link>
        </div>
      </section>

      {/* Seção Sobre a Empresa */}
      <section className="about-company" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Nossa História</h2>
              <p>
                Na busca constante por proporcionar celebrações memoráveis, nossa
                missão é transformar cada festa de aniversário infantil em uma
                experiência mágica e inesquecível. Acreditamos firmemente que cada
                criança merece uma comemoração repleta de alegria, diversão e
                momentos únicos. Com dedicação e criatividade, trabalhamos para
                criar cenarios encantadores e personalizados. Nossa equipe se
                compromete a atender às expectativas de nossos clientes,
                garantindo que cada detalhe seja cuidadosamente planejado. Assim,
                contribuímos para a construção de lembranças afetivas que
                acompanharão as crianças ao longo de suas vidas.
              </p>

              <div className="about-highlights">
                <div className="highlight-card">
                  <div className="highlight-icon">
                    <i className="fas fa-award"></i>
                  </div>
                  <h3>Excelência Comprovada</h3>
                  <p>
                    Mais de 10 anos de experiência no mercado de decoração de
                    eventos.
                  </p>
                </div>

                <div className="highlight-card">
                  <div className="highlight-icon">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <h3>Inovação Constante</h3>
                  <p>
                    Sempre buscando novas tendências e técnicas para surpreender
                    nossos clientes.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-image">
              <img
                src="/img/sobre.png"
                alt="Equipe Juliane Senna Decorações"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About

