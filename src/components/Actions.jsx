import PropTypes from 'prop-types';

function Actions({ ways }) {
  return (
    <section className="acoes" id="acoes">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Como participar</span>
          <h2>Escolha como quer fazer a diferença.</h2>
          <p>Seu primeiro passo pode ser simples. Encontre a forma de participar que combina com você.</p>
        </div>
        <div className="acoes-grid reveal-stagger">
          {ways.map((way) => (
            <article key={way.number} className="acao-card">
              <span className="acao-number">{way.number}</span>
              <h3>{way.title}</h3>
              <p>{way.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

Actions.propTypes = {
  ways: PropTypes.array.isRequired,
};

export default Actions;
