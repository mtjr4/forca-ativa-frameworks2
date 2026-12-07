
const TreinoCompleto = ({ item, aoVoltar }) => {
    return (
        <article className="treino-completo">
            <button type="button" onClick={aoVoltar}>
                ← Voltar aos serviços
            </button>
            <img src={item.imagem} alt={item.titulo} />
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
            <p>{item.detalhes}</p>
        </article>
    );
};

export default TreinoCompleto;
