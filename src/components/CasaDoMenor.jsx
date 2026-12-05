import PropTypes from 'prop-types';

function CasaDoMenor({ institution }) {
  return (
    <section className="instituicao" id="instituicao">
      <div className="container">
        <div className="instituicao-copy reveal">
          <span className="eyebrow">Instituição beneficiada</span>
          <h2>Quem é a Casa do Menor São Miguel Arcanjo?</h2>
          <p>{institution.description}</p>
        </div>
        <aside className="instituicao-card reveal" aria-label={institution.name}>
          <div className="instituicao-logo-panel">
            <img
              className="instituicao-logo"
              src={institution.logo}
              alt={`Logo da ${institution.name}`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="instituicao-caption">
            <span>Uma história de acolhimento e cuidado</span>
            <strong>Fortaleza, Ceará</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

CasaDoMenor.propTypes = {
  institution: PropTypes.shape({
    name: PropTypes.string.isRequired,
    logo: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default CasaDoMenor;
