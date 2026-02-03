import "./App.css";
import { Menu } from "lucide-react";
import Github from "./assets/Github.png";
import linkedin from "./assets/linkedin.png";
import Hero from "./components/Hero.jsx";
import TechSection from "./components/TechSection.jsx";

function App() {
  return (
    <div>
      <header>
        <h2>Portólio</h2>
        <div className="header-links">
          <ul>
            <li>
              <a href="#">Habilidades</a>
            </li>
            <li>
              <a href="#">Projetos</a>
            </li>
            <li>
              <a href="#">Contato</a>
            </li>
          </ul>
          <div className="box-media">
            <button className="button-media">
              <a href="https://github.com/Alonn777">
                <img src={Github} alt="icon-github" />
              </a>
            </button>
            <button className="button-media">
              <a href="https://www.linkedin.com/in/carlos-henriquevilas77/">
                <img src={linkedin} alt="icon-linkedin" />
              </a>
            </button>
          </div>
        </div>

        <button className="menu-hamburguer">
          <Menu />
        </button>
      </header>
      <main>
        <Hero />
        <TechSection />
      </main>
    </div>
  );
}

export default App;
