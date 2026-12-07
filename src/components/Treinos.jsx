import { useEffect, useState } from "react";

import BuscaTreinos from "./BuscaTreinos";
import CardTreino from "./CardTreino";
import TreinoCompleto from "./TreinoCompleto";

const Treinos = () => {
    const [lista, setLista] = useState([]);
    const [busca, setBusca] = useState("");
    const [treinoSelecionado, setTreinoSelecionado] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        const carregarTreinos = async () => {
            try {
                const resposta = await fetch("https://mtjr4.github.io/forca-ativa-dados/treinos.json");

                if (!resposta.ok) {
                    throw new Error("Não foi possível carregar os serviços.");
                }

                const dados = await resposta.json();
                setLista(dados);
            } catch {
                setErro("Não foi possível carregar os serviços. Tente atualizar a página.");
            } finally {
                setCarregando(false);
            }
        };

        carregarTreinos();
    }, []);

    const treinosFiltrados = lista.filter((item) => {
        const termo = busca.toLowerCase().trim();

        return (
            item.titulo.toLowerCase().includes(termo) ||
            item.descricao.toLowerCase().includes(termo) ||
            item.detalhes.toLowerCase().includes(termo)
        );
    });

    return (
        <section className="treinos">
            <h2>Nossos Serviços</h2>

            {treinoSelecionado ? (
                <TreinoCompleto
                    item={treinoSelecionado}
                    aoVoltar={() => setTreinoSelecionado(null)}
                />
            ) : (
                <>
                    <BuscaTreinos busca={busca} setBusca={setBusca} />

                    {carregando && <p className="status-servicos">Carregando serviços...</p>}
                    {erro && <p className="erro-servicos">{erro}</p>}

                    {!carregando && !erro && treinosFiltrados.length === 0 && (
                        <p className="status-servicos">Nenhum serviço encontrado.</p>
                    )}

                    <div className="treinos-lista">
                        {!carregando && !erro && treinosFiltrados.map((item) => (
                            <CardTreino
                                key={item.id}
                                item={item}
                                aoAbrir={() => setTreinoSelecionado(item)}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default Treinos;
