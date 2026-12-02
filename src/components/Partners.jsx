import PropTypes from 'prop-types';

function Partners({ partners }) {
  return (
    <section className="parceiros" id="parceiros">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Parceiros</span>
          <h2>A solidariedade cresce quando a gente faz junto.</h2>
          <p>
            Conheça quem apoia essa rede e ajuda boas iniciativas a chegarem mais longe.
          </p>
        </div>
        <div className="parceiros-grid reveal-stagger">
          {partners.map((partner) => (
            <a
              key={partner.name}
              className="parceiro-card"
              href={partner.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Instagram de ${partner.name}, ${partner.handle} (abre em nova aba)`}
            >
              <img className="parceiro-logo" src={partner.logo} alt={`Logo ${partner.name}`} />
              <h4>{partner.name}</h4>
              <span>{partner.handle}</span>
              <span className="parceiro-link">Ver Instagram <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

Partners.propTypes = {
  partners: PropTypes.array.isRequired,
};

export default Partners;
