const BuscaTreinos = ({ busca, setBusca }) => {
    return (
        <div className="busca-treinos">
            <label htmlFor="campo-busca-treinos">Buscar serviço</label>
            <input
                id="campo-busca-treinos"
                type="search"
                placeholder="Digite o nome de um serviço..."
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
            />
        </div>
    );
};

export default BuscaTreinos;
