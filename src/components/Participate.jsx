import { useState } from 'react';

function Participate() {
  const [submitted, setSubmitted] = useState(false);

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
    setSubmitted(true);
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

        <form className="reveal" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="nome">Nome completo</label>
              <input id="nome" name="nome" required placeholder="Seu nome" />
            </div>
            <div className="field">
              <label htmlFor="telefone">Telefone / WhatsApp</label>
              <input id="telefone" name="telefone" required placeholder="(00) 00000-0000" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" required placeholder="voce@email.com" />
          </div>

          <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 10 }}>
            Como você quer ajudar?
          </label>
          <div className="radio-group">
            <label>
              <input type="radio" name="tipo" value="voluntario" defaultChecked /> Ser voluntário(a)
            </label>
            <label>
              <input type="radio" name="tipo" value="doacao" /> Fazer uma doação
            </label>
            <label>
              <input type="radio" name="tipo" value="outro" /> Outra forma
            </label>
          </div>

          <div className="field">
            <label htmlFor="mensagem">Conte um pouco mais</label>
            <textarea id="mensagem" name="mensagem" placeholder="Sua disponibilidade, ideia ou forma de contribuir" />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Continuar pelo WhatsApp
          </button>
          <p className={`form-msg${submitted ? ' show' : ''}`}>
            O WhatsApp foi aberto com a sua mensagem pronta.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Participate;
