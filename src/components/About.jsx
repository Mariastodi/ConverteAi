function About() {
  return (
    <section className="sobre" id="sobre">
      <div className="container">
        <div className="sobre-text reveal">
          <span className="eyebrow">Por que fazemos</span>
          <h2>Doações e parcerias transformam cuidado em ação.</h2>
          <p>
            Nesta campanha, cada contribuição ajuda a levar itens prioritários à Casa do Menor São Miguel Arcanjo, em Fortaleza.
          </p>
          <p>
            Empresas, coletivos e pessoas podem fortalecer essa corrente com doações ou parcerias institucionais.
          </p>
        </div>
        <aside className="sobre-art reveal">
          <blockquote>
            <svg
              className="sobre-art-quote-icon"
              viewBox="0 0 32 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M2 3h12v10H7l-2 8H1l2-9V3zm17 0h12v10h-7l-2 8h-4l2-9V3z" />
            </svg>
            <p>
              A pergunta mais persistente e urgente da vida é: o que você está fazendo pelos outros?
            </p>
            <cite className="sobre-art-caption">Martin Luther King Jr., Strength to Love, 1963</cite>
          </blockquote>
        </aside>
      </div>
    </section>
  );
}

export default About;
