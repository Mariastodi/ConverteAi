import { useState } from 'react';
import PropTypes from 'prop-types';

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (digits.length <= 2) {
    return digits ? `(${digits}` : '';
  }

  const areaCode = digits.slice(0, 2);
  const number = digits.slice(2);

  if (number.length <= 5) {
    return `(${areaCode}) ${number}`;
  }

  return `(${areaCode}) ${number.slice(0, 5)}-${number.slice(5)}`;
}

function Participate({ selectedType, onTypeChange }) {
  const [formStatus, setFormStatus] = useState('');
  const [telefone, setTelefone] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nome = form.nome.value.trim();
    const tipo = form.tipo.value;
    const mensagemExtra = form.mensagem.value.trim();
    const telefoneFormatado = form.telefone.value.trim();

    const tipoLabel = tipo === 'doacao'
      ? 'fazer uma doação'
      : tipo === 'parceiro'
      ? 'ser parceiro'
      : 'contribuir de outra forma';

    let text = `Oi, vim do site da Converte Aí. Meu nome é ${nome} e meu WhatsApp é ${telefoneFormatado}. Quero ${tipoLabel}`;
    if (mensagemExtra) {
      text += `. ${mensagemExtra}`;
    }
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5585981370578?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setFormStatus('Sua mensagem está pronta no WhatsApp. A conversa pode continuar por lá.');
  };

  return (
    <section className="participe" id="participe">
      <div className="container">
        <div className="participe-info reveal">
          <span className="eyebrow">Seu próximo passo</span>
          <h2>Vamos fortalecer esta corrente de cuidado.</h2>
          <p>
            Conte como você pode contribuir com a campanha. A equipe recebe sua mensagem pelo WhatsApp e conversa com você sobre doações ou parcerias.
          </p>
          <ul>
            <li>
              <span className="dot" /> Doando itens prioritários
            </li>
            <li>
              <span className="dot" /> Contribuindo via PIX
            </li>
            <li>
              <span className="dot" /> Criando uma parceria institucional
            </li>
          </ul>
        </div>

        <form className="participe-form reveal" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="eyebrow">Vamos conversar</span>
            <h3>Conte como você quer participar</h3>
            <p>Preencha seus dados e converse com a equipe pelo WhatsApp.</p>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="nome">Seu nome</label>
              <div className="input-with-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 20c.5-3.5 3.2-5.5 7-5.5s6.5 2 7 5.5" />
                </svg>
                <input id="nome" name="nome" autoComplete="name" required placeholder="Digite seu nome" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="telefone">WhatsApp</label>
              <div className="input-with-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3.5 4.8 5c-.7.5-.9 1.4-.7 2.2 1.5 5.4 5.8 9.7 11.2 11.2.8.2 1.7 0 2.2-.7l1.5-2.2-4-2-1.6 1.7a14 14 0 0 1-4.4-4.4l1.7-1.6-2-4z" />
                </svg>
                <input
                  id="telefone"
                  name="telefone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={telefone}
                  onChange={(event) => setTelefone(formatPhone(event.target.value))}
                  pattern="\(\d{2}\) 9\d{4}-\d{4}"
                  required
                  placeholder="(85) 90000-0000"
                />
              </div>
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" />
          </div>

          <fieldset className="participation-fieldset">
            <legend>Como você quer ajudar?</legend>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="tipo"
                  value="doacao"
                  checked={selectedType === 'doacao'}
                  onChange={() => onTypeChange('doacao')}
                />
                <span className="participation-option">
                  <span>Fazer uma doação</span>
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="tipo"
                  value="parceiro"
                  checked={selectedType === 'parceiro'}
                  onChange={() => onTypeChange('parceiro')}
                />
                <span className="participation-option">
                  <span>Ser parceiro</span>
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="tipo"
                  value="outro"
                  checked={selectedType === 'outro'}
                  onChange={() => onTypeChange('outro')}
                />
                <span className="participation-option">
                  <span>Outra forma</span>
                </span>
              </label>
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="mensagem">Conte um pouco mais</label>
            <div className="input-with-icon textarea-with-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v9a1.5 1.5 0 0 1-1.5 1.5h-8l-5.5 3V6A1.5 1.5 0 0 1 7 4.5z" />
                <path d="M8 9h8M8 12.5h5" />
              </svg>
              <textarea id="mensagem" name="mensagem" placeholder="Ex.: Quero doar um ventilador de parede, fórmulas Nestogeno ou fechar uma parceria..." />
            </div>
          </div>

          <button type="submit" className="btn btn-primary form-submit">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.52 3.48A11.87 11.87 0 0 0 12.06 0C5.48 0 .13 5.35.13 11.94c0 2.1.55 4.15 1.6 5.96L.05 24l6.24-1.64a11.9 11.9 0 0 0 5.71 1.46h.05c6.58 0 11.94-5.35 11.95-11.94a11.87 11.87 0 0 0-3.48-8.4Zm-8.46 18.5h-.01c-1.87 0-3.7-.5-5.3-1.45l-.38-.23-3.91 1.03 1.04-3.81-.25-.39a9.85 9.85 0 0 1-1.51-5.2c0-5.59 4.55-10.14 10.14-10.14 2.71 0 5.26 1.06 7.17 2.98a10.04 10.04 0 0 1 2.96 7.16c0 5.59-4.55 10.14-10.14 10.14Zm5.55-7.58c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" />
            </svg>
            Continuar pelo WhatsApp
          </button>
          <p className={`form-msg${formStatus ? ' show' : ''}`} role="status" aria-live="polite">
            {formStatus}
          </p>
        </form>
      </div>
    </section>
  );
}

Participate.propTypes = {
  selectedType: PropTypes.oneOf(['doacao', 'parceiro', 'outro']).isRequired,
  onTypeChange: PropTypes.func.isRequired,
};

export default Participate;
