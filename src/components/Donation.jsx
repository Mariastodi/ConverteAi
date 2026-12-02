function Donation() {
  return (
    <section className="doacoes" id="doacoes">
      <div className="container">
        <div className="doacoes-copy reveal">
          <span className="eyebrow">Próxima ação · 13 de dezembro</span>
          <h2>Vamos levar mais conforto e cuidado para quem precisa.</h2>
          <p>
            Estamos preparando uma ação solidária para o dia 13/12. Ajude a
            gente a alcançar essa meta com um item ou uma contribuição.
          </p>
          <a
            className="btn btn-primary"
            href="https://wa.me/5585981370578?text=Oi%2C%20quero%20ajudar%20com%20a%20a%C3%A7%C3%A3o%20do%20dia%2013%2F12.%20Como%20posso%20contribuir%3F"
            target="_blank"
            rel="noreferrer"
          >
            Quero contribuir
          </a>
          <p className="pix-note">
            <strong>PIX por CNPJ: em breve.</strong> A chave será divulgada aqui
            assim que o CNPJ da Converto estiver confirmado.
          </p>
        </div>

        <div className="doacoes-meta reveal">
          <span className="doacoes-date">
            <time dateTime="2026-12-13">13/12</time>
          </span>
          <h3>Meta da ação</h3>
          <p>Estamos reunindo:</p>
          <ul>
            <li>Ventilador</li>
            <li>Berço</li>
            <li>Cadeira de balanço para bebê</li>
            <li>Fórmulas infantis Nestogeno 1 e 2</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Donation;
