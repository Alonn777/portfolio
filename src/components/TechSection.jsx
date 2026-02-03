import React from "react";
import '../css/TechSection.css'
import ReactIcon from '../assets/React-icon.svg.png'

const TechSection = () => {
  return (
    <section class="skills-section" >
      <h3 className="title">Tecnologias que usamos</h3>
      <div className="box-skill">

          <div className="box-code fade-in">
          <img
            src={ReactIcon}
            alt=""
          />
          <h3>React.JS</h3>
          <p>
            React é uma framework para criação de aplicações webs, usada para criar aplicações SPAS(Single Page Applications)
          </p>
        </div>

        <div className="box-code fade-in">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
            alt=""
          />
          <h3>JavaScript</h3>
          <p>
            JavaScript é uma linguagem que adiciona interatividade aos sites e
            pode ser usada no back-end com Node.js.
          </p>
        </div>
        <div className="box-code fade-in">
          <img
            src="https://cdn-icons-png.flaticon.com/512/732/732212.png"
            alt=""
          />
          <h3>HTML</h3>
          <p>HTML estrutura páginas da web com textos, imagens e links.</p>
        </div>
        <div className="box-code fade-in">
          <img
            src="https://cdn-icons-png.flaticon.com/512/732/732190.png"
            alt=""
          />
          <h3>CSS</h3>
          <p>CSS estiliza páginas da web, definindo cores, fontes e layouts.</p>
        </div>

        <div className="box-code fade-in">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968381.png"
            alt=""
          />
          <h3>TypeScript</h3>
          <p>
            Superset do JavaScript com tipagem estática para códigos mais
            seguros.
          </p>
        </div>
        <div className="box-code fade-in">
          <img
            src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
            alt=""
          />
          <h3>Git</h3>
          <p>
            Sistema de controle de versão distribuído para gerenciar código.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechSection;
