import Hunter from "/src/assets/Hunter.jpg";

export default function Header() {
    return (
        <header>
            <img src={Hunter} alt="Hey, that's me (Hunter)!" />
            <h1>Hunter Mast</h1>
            <h3>Front-End Developer</h3>
            <p><a href="https://github.com/HunterCadeMast">GitHub/HunterCadeMast</a></p>
            <div className="mainLinks">
                <h1>Email</h1>
                <h1>LinkedIn</h1>
            </div>
        </header>
    );
}