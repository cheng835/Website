import './Header.css'

function Header() {
    return(
        <header className="header">
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/">Projects</a></li>
                </ul>

                <ul className="right">
                    <li><a href = "/">Resume</a></li>
                    <li><a href = "/">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header