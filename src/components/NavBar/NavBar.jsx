import "./navbar.css";

function NavBar() {
    return (
        <nav className="navbar">
            <h2><a href="#top" className="navbar-logo">Hi! I'm Bisente Deleon-Oronia</a></h2>
            <ul className="navbar-links">
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    );
}

export default NavBar;