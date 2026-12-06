const Apresentacao = (props) => {
    function clicarBotao() {
        alert("Obrigado pelo interesse! Redirecionando ao nosso contato...");
    }

    return (
        <main className="apresentacao">
            <img src={props.imagem} alt={props.titulo} />
            <div className="apresentacao-texto">
                <h2>{props.titulo}</h2>
                <p>{props.descricao}</p>
                <button onClick={clicarBotao}>Quero me matricular</button>
            </div>
        </main>
    );
}

export default Apresentacao;