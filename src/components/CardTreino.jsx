import treino from "../assets/treino.webp";
import musculacao from "../assets/musculacao.png";
import personal from "../assets/personal.png";

const imagens = {
    treino,
    musculacao,
    personal
};

const CardTreino = ({ item, aoAbrir }) => {
    return (
        <button type="button" className="treino" onClick={aoAbrir}>
            <img src={imagens[item.imagem]} alt={item.titulo} />
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
            <span className="ver-detalhes">Ver detalhes (clique aqui)</span>
        </button>
    );
};

export default CardTreino;
