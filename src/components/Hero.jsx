import CarlosFoto from "../assets/foto3x4Carlin.jpg";
import '../css/Hero.css'
const Hero = () => {
  return (
    <section className="hero">
      <div className="info-carlos">
        <h1>Carlos Henrique</h1>
        <p>
          Olá! Sou Carlos Henrique, desenvolvedor de software full stack com
          foco em front-end, especializado em HTML, CSS, JavaScript e React.js,
          criando interfaces modernas, rápidas, responsivas e otimizadas para
          SEO. Também atuo no back-end com Node.js e Express, além de trabalhar
          com bancos de dados como PostgreSQL, SQL e Supabase para construir
          aplicações escaláveis e bem estruturadas. Meu objetivo é desenvolver
          soluções digitais eficientes, intuitivas e de alto desempenho para
          empresas, startups e projetos tecnológicos.
        </p>
        <button className="btn-contact"><a href="">Fale comigo!</a></button>
      </div>
      <img src={CarlosFoto} alt="foto carlos henrique" />
    </section>
  );
};

export default Hero;
