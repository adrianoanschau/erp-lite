import "./d-stock-error.css";

export function EstoqueErro() {
  return (
    <div className="d-estoque-erro-app">

      <div className="d-estoque-erro-main">
        <div className="d-estoque-erro-header">
          <div className="d-estoque-erro-titles">
            <p className="d-estoque-erro-title">Estoque</p>
            <p className="d-estoque-erro-support">Saldo de cada produto.</p>
          </div>
        </div>
        <p className="d-estoque-erro-et">Não foi possível carregar.</p>
        <p className="d-estoque-erro-es">Verifique a conexão e tente de novo.</p>
        <div className="d-estoque-erro-retry">
          <p className="d-estoque-erro-retry-l">Tentar de novo</p>
        </div>
        <p className="d-estoque-erro-voltar">Voltar ao caminho</p>
      </div>
    </div>
  );
}
