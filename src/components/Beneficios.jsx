const Beneficios = () => {
    function passarMouse() {
        console.log("Mouse entrou na área de benefícios.");
    }

    function sairMouse() {
        console.log("Mouse saiu da área de benefícios.");
    }

    return (
        <section className="beneficios" onMouseOver={passarMouse} onMouseOut={sairMouse}>
            <h2>Por que treinar conosco?</h2>
            <ul className="beneficios-lista">
                <li>Equipamentos para diferentes tipos de treino</li>
                <li>Ambiente preparado para evolução</li>
                <li>Profissionais para auxiliar os alunos</li>
                <li>Treinos para diferentes objetivos</li>
            </ul>
        </section>
    );
}

export default Beneficios;