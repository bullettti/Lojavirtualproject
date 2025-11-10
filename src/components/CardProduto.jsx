import { IoIosStarOutline } from "react-icons/io";
import { FaRegStarHalfStroke } from "react-icons/fa6";
function CardProduto({ imagem, descricao, avista, preco }) {
  return (
    <div className="card-produto-container">
      <img className="card-produto-imagem" src={imagem} alt="" />
      <div>
        <IoIosStarOutline />
        <IoIosStarOutline />
        <IoIosStarOutline />
        <IoIosStarOutline />
        <FaRegStarHalfStroke />
      </div>
      <p className="card-produto-descricao">{descricao}</p>

      <div>
        <span className="card-produto-avista">{avista}</span>
        <span className="card-produto-preco">{preco}</span>
        <button className="card-produto-botao">Adicionar ao carrinho</button>
      </div>
    </div>
  );
}

export default CardProduto;
