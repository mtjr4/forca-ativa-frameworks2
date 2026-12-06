const Header = (props) => {
    return (
        <header className="header">
            <img src={props.logo} alt="Logo da Força Ativa" />
            <h1>{props.nome}</h1>
        </header>
    );
}

export default Header;