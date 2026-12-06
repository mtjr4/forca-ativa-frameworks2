import treino from "../assets/treino.webp";
import musculacao from "../assets/musculacao.png";
import personal from "../assets/personal.png";

const imagens = {
    treino,
    musculacao,
    personal
};

const TreinoCompleto = ({ item, aoVoltar }) => {
    return (
        <article className="treino-completo">
            <button type="button" onClick={aoVoltar}>
                ← Voltar aos serviços
            </button>
            <img src={imagens[item.imagem]} alt={item.titulo} />
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
            <p>{item.detalhes}</p>
        </article>
    );
};

export default TreinoCompleto;
