import PropTypes from 'prop-types';

function Partners({ partners }) {
  return (
    <section className="parceiros" id="parceiros">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Parceiros</span>
          <h2>Parcerias que ampliam o alcance da solidariedade.</h2>
          <p>
            Iniciativas que se somam para fortalecer a campanha e fazer as doações chegarem mais longe.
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
              <div className="parceiro-card-top">
                <span className="parceiro-logo-wrap">
                  <img className="parceiro-logo" src={partner.logo} alt={`Logo ${partner.name}`} />
                </span>
              </div>
              <div className="parceiro-card-info">
                <h3>{partner.name}</h3>
              </div>
              <span className="parceiro-link">Conheça o parceiro</span>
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
