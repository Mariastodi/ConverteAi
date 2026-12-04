import { useState } from 'react';

function Participate() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nome = form.nome.value.trim();
    const tipo = form.tipo.value;
    const mensagemExtra = form.mensagem.value.trim();

    const tipoLabel = tipo === 'voluntario'
      ? 'ser voluntário(a)'
      : tipo === 'doacao'
      ? 'fazer uma doação'
      : 'contribuir de outra forma';

    let text = `Oi, vim do site da Converte Aí. Meu nome é ${nome}. Quero ajudar ${tipoLabel}`;
    if (mensagemExtra) {
      text += `. ${mensagemExtra}`;
    }
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5585981370578?text=${encoded}`, '_blank');
    setFormStatus('Sua mensagem está pronta no WhatsApp. A conversa pode continuar por lá.');
  };

  return (
    <section className="participe" id="participe">
      <div className="container">
        <div className="participe-info reveal">
          <span className="eyebrow">Seu próximo passo</span>
          <h2>Vamos encontrar um jeito que combine com você.</h2>
          <p>
            Conte como gostaria de ajudar. A equipe recebe sua mensagem pelo WhatsApp e conversa com você sobre os próximos passos.
          </p>
          <ul>
            <li>
              <span className="dot" /> Oferecendo seu tempo e presença
            </li>
            <li>
              <span className="dot" /> Compartilhando uma doação
            </li>
            <li>
              <span className="dot" /> Criando uma parceria
            </li>
          </ul>
        </div>

        <form className="participe-form reveal" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="eyebrow">Vamos conversar</span>
            <h3>Conte como você quer participar</h3>
            <p>Preencha seus dados e a equipe continua com você pelo WhatsApp.</p>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="nome">Nome completo</label>
              <div className="input-with-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 20c.5-3.5 3.2-5.5 7-5.5s6.5 2 7 5.5" />
                </svg>
                <input id="nome" name="nome" autoComplete="name" required placeholder="Como podemos chamar você?" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="telefone">Telefone / WhatsApp</label>
              <div className="input-with-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3.5 4.8 5c-.7.5-.9 1.4-.7 2.2 1.5 5.4 5.8 9.7 11.2 11.2.8.2 1.7 0 2.2-.7l1.5-2.2-4-2-1.6 1.7a14 14 0 0 1-4.4-4.4l1.7-1.6-2-4z" />
                </svg>
                <input id="telefone" name="telefone" type="tel" autoComplete="tel" required placeholder="(85) 90000-0000" />
              </div>
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" autoComplete="email" required placeholder="voce@exemplo.com" />
          </div>

          <fieldset className="participation-fieldset">
            <legend>Como você quer ajudar?</legend>
            <div className="radio-group">
              <label>
                <input type="radio" name="tipo" value="voluntario" defaultChecked />
                <span>Ser voluntário(a)</span>
              </label>
              <label>
                <input type="radio" name="tipo" value="doacao" />
                <span>Fazer uma doação</span>
              </label>
              <label>
                <input type="radio" name="tipo" value="outro" />
                <span>Outra forma</span>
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
              <textarea id="mensagem" name="mensagem" placeholder="Sua disponibilidade, ideia ou forma de contribuir" />
            </div>
          </div>

          <button type="submit" className="btn btn-primary form-submit">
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

export default Participate;
