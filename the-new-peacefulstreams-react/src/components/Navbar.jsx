function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <h1>Peaceful Streams</h1>
            </div>

            <ul className="navbar-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#bible">Bible</a></li>
                <li><a href="#devotionals">Devotionals</a></li>
                <li><a href="#prayer">Prayer</a></li>
                <li><a href="#children'corner">Children's Corner</a></li>
                <li><a href="#testimonies">Testimonies</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#about">About</a></li>
            </ul>

        </nav>
    );
}

export default Navbar;