function Header({ title, subtite }) {
    return (
        <header className="header">
            <h1>{title}</h1>
            {subtite && <p>{subtite}</p>}
        </header>
    );
}

export default Header;