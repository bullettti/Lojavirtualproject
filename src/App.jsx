import CardProduto from "./components/CardProduto";

function App() {
  return (
    <div className="App">
      <header class="header">
        <div class="header-container">
          <div class="logo">Minha Loja</div>

          <nav class="nav-menu">
            <a href="#">Início</a>
            <a href="#">Produtos</a>
            <a href="#">Sobre</a>
            <a href="#">Contato</a>
          </nav>
        </div>
      </header>

      <div className="produtos">
        <CardProduto
          imagem="https://m.media-amazon.com/images/I/41FhtTDaN0L._AC_SX679_.jpg"
          descricao="Geladeira Electrolux Frost Free 431L Efficient AutoSense Duplex Inox Look (TF70S) 220V"
          preco="R$ 3200,00"
          avista="A vista"
        />
        <CardProduto
          imagem="https://m.media-amazon.com/images/I/51dBND271dL._AC_SL1000_.jpg"
          descricao="Lavadora Midea 16Kg Automatica Wave Impeller 13 Programas De Lavagem Branco 127V"
          preco="R$ 1.998,57"
        />
        <CardProduto
          imagem="https://d3bkgvrq5dqryp.cloudfront.net/Custom/Content/Products/33/06/33060_forno-00085259_z1_638950011199872596.webp"
          descricao="Forno a Gas de Embutir Fischer Infinity 50 Litros com Grill Preto 220 volts"
          preco="R$ 1.998,57"
        />
        <CardProduto
          imagem="https://d3bkgvrq5dqryp.cloudfront.net/Custom/Content/Products/26/16/26164_coifa-fischer-de-parede-infinity-90cm-touch-screen-3-niveis-vidro-preto-127v_z1_638249268931699448.webp"
          descricao="Coifa Fischer de Parede Infinity 90cm Touch Screen 3 Niveis Vidro Preto 127V"
          preco="R$ 2.463,57 "
        />

        <CardProduto
          imagem="https://d3bkgvrq5dqryp.cloudfront.net/Custom/Content/Products/32/04/32040_purificador-de-agua-00084880_z6_638838513275750028.webp"
          descricao="Purificador De Agua IBBL A10061001 Due Grafite 127V"
          preco="R$ 1.998,57"
        />
        <CardProduto
          imagem="https://m.media-amazon.com/images/I/61Fc-rfJvjL._AC_SY300_SX300_QL70_ML2_.jpg"
          descricao="Midea Air Fryer Fritadeira 6L, 9 Menus Predefinidos, Tela de Toque LED, Desligamento Automático, Função IOT, 90% Menos Gordura, cesta Antiaderente e Prato Mais Crocante 220V/60Hz"
          preco="R$389,72"
        />
        <CardProduto
          imagem="https://m.media-amazon.com/images/I/71KFAoTV+hL._AC_SY879_.jpg"
          descricao="Liquidificador Mondial, Turbo Power 550W, 110V, Preto, 1,6L - L-99 FB"
          preco="R$389,72"
        />

        <CardProduto
          imagem="https://m.media-amazon.com/images/I/619uZwDplLL._AC_SX679_.jpg"
          descricao="Oster CAFETEIRA ESPRESSO OCAF900 DIGITAL, 127VB"
          preco=" R$574,58"
        />
      </div>
    </div>
  );
}

export default App;
