function NavBar(){
    return(
        <nav className="navbar">
            <div className="navbar-brand">
                <a href="/">Movie App</a>
                <div className="nav-links">
                    <a href="/Home" className="nav-link">Home</a>
                    <a href="/favorites" className="nav-link">Favorites</a>
                </div>
            </div>
        </nav>
    )
}
export default NavBar
