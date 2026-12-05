import { useState } from 'react';
import PropTypes from 'prop-types';

function Donation({ pixKey, event }) {
  const [pixStatus, setPixStatus] = useState('');
  const copied = pixStatus === 'Chave PIX copiada!';

  const copyPixKey = async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
      setPixStatus('Chave PIX copiada!');
    } catch (error) {
      console.error('Não foi possível copiar a chave PIX.', error);
      setPixStatus('Não foi possível copiar. Selecione a chave PIX acima.');
    }
  };

  return (
    <section className="doacoes" id="doacoes">
      <div className="container">
        <div className="donation-opening">
          <div className="doacoes-copy reveal">
            <span className="eyebrow">Doações até 12 de dezembro</span>
            <h2>Vamos levar mais conforto e cuidado para quem precisa.</h2>
            <p>
              Estamos recebendo doações até 12 de dezembro para apoiar a Casa
              do Menor São Miguel Arcanjo. Você pode doar um dos materiais
              abaixo ou contribuir com qualquer valor via PIX.
            </p>
          </div>
          <div className="pix-card reveal">
            <h3>Quero contribuir</h3>
            <p>
              Não pode doar um item físico? Contribua com qualquer valor via PIX.
            </p>
            <button
              type="button"
              className={`pix-copy-button${copied ? ' is-copied' : ''}`}
              onClick={copyPixKey}
              aria-label={copied ? 'Chave PIX copiada' : 'Copiar chave PIX'}
            >
              <span className="pix-key">{pixKey}</span>
              <span className="pix-copy-icon" aria-hidden="true">
                {copied ? (
                  <svg viewBox="0 0 24 24">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24">
                    <rect x="8" y="8" width="12" height="13" rx="2" />
                    <path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2" />
                  </svg>
                )}
              </span>
            </button>
            <p className={`pix-feedback${pixStatus ? ' is-visible' : ''}`} role="status" aria-live="polite">
              {pixStatus}
            </p>
          </div>
        </div>

        <div className="doacoes-meta reveal">
          <div className="donation-goal">
            <div className="donation-goal-header">
              <div className="donation-date-block">
                <span className="donation-goal-kicker">{event.deadlineLabel}</span>
                <div className="event-calendar" aria-label={`${event.day} de ${event.month}, ${event.weekday}`}>
                  <span className="event-calendar-month">{event.month}</span>
                  <time className="event-calendar-day" dateTime={event.dateTime}>{event.day}</time>
                  <span className="event-calendar-weekday">{event.weekday}</span>
                </div>
              </div>
              <div className="donation-goal-title">
                <span className="donation-goal-kicker">Como ajudar</span>
                <h3>Materiais que transformam</h3>
              </div>
            </div>
            <div className="donation-needs-grid">
              {event.needs.map((item) => (
                <article className="donation-need-card" key={item.title}>
                  <div className="donation-need-image-frame">
                    <img
                      className={`donation-need-image${item.imageZoom ? ' donation-need-image--zoom' : ''}`}
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Donation.propTypes = {
  pixKey: PropTypes.string.isRequired,
  event: PropTypes.shape({
    dateTime: PropTypes.string.isRequired,
    deadlineLabel: PropTypes.string.isRequired,
    month: PropTypes.string.isRequired,
    day: PropTypes.string.isRequired,
    weekday: PropTypes.string.isRequired,
    needs: PropTypes.arrayOf(PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      imageZoom: PropTypes.bool,
    })).isRequired,
  }).isRequired,
};

export default Donation;
