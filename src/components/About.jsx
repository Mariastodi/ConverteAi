function About() {
  return (
    <section className="sobre" id="sobre">
      <div className="container">
        <div className="sobre-text reveal">
          <span className="eyebrow">Por que fazemos</span>
          <h2>Um encontro pode mudar o rumo de uma iniciativa local.</h2>
          <p>
            Quando pessoas se aproximam, boas ideias ganham apoio e o cuidado chega a quem precisa.
          </p>
          <p>
            O ConverteAí reúne voluntários, doações e parceiros para fortalecer ações locais. Você pode contribuir com seu tempo, uma habilidade, recursos ou uma ideia.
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
