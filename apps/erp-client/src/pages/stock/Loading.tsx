import "./d-stock-loading.css";

export function EstoqueCarregando() {
  return (
    <div className="d-estoque-carregando-app">

      <div className="d-estoque-carregando-main">
        <div className="d-estoque-carregando-header">
          <div className="d-estoque-carregando-titles">
            <p className="d-estoque-carregando-title">Estoque</p>
            <p className="d-estoque-carregando-support">Saldo de cada produto.</p>
          </div>
        </div>
        <div className="d-estoque-carregando-sk">
          <div className="d-estoque-carregando-sk-s0"></div>
          <div className="d-estoque-carregando-sk-s1"></div>
          <div className="d-estoque-carregando-sk-s2"></div>
          <div className="d-estoque-carregando-sk-s3"></div>
        </div>
        <p className="d-estoque-carregando-voltar">Voltar ao caminho</p>
      </div>
    </div>
  );
}
