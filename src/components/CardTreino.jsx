
const CardTreino = ({ item, aoAbrir }) => {
    return (
        <button type="button" className="treino" onClick={aoAbrir}>
            <img src={item.imagem} alt={item.titulo} />
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
            <span className="ver-detalhes">Ver detalhes (clique aqui)</span>
        </button>
    );
};

export default CardTreino;
