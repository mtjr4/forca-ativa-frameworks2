const Contato = () => {
    function enviarFormulario(event) {
        event.preventDefault();
        alert("Abrindo atendimento...");
    }

    function alterarTexto(event) {
        console.log("Texto:", event.target.value);
    }

    return (
        <section className="contato">
            <h2>Entre em Contato</h2>
            <div className="contato-info">
                <p>Rua Filinto Müller, 1.790 - Dourados/MS</p>
                <p>Telefone: (67) 5055034455</p>
                <p>contato@forcativa.com.br</p>
            </div>
            <form onSubmit={enviarFormulario} className="contato-form">
                <input type="text" placeholder="Digite seu nome" onChange={alterarTexto} />
                <button type="submit">Enviar</button>
            </form>
        </section>
    );
}

export default Contato;