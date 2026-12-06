import "./App.css";

import Header from "./components/Header";
import Apresentacao from "./components/Apresentacao";
import Treinos from "./components/Treinos";
import Beneficios from "./components/Beneficios";
import Contato from "./components/Contato";
import Footer from "./components/Footer";

import logo from "./assets/logo.png";
import academia from "./assets/academia.png";

const App = () => {
    return (
        <div>
            <Header nome="Força Ativa" logo={logo} />
            <Apresentacao
                imagem={academia}
                titulo="Sua melhor versão começa aqui"
                descricao="Venha treinar na academia mais moderna e focada no seu resultado."
            />
            <Treinos />
            <Beneficios />
            <Contato />
            <Footer />
        </div>
    );
}

export default App;
