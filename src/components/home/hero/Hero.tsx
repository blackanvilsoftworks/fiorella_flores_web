import './Hero.scss';

const Hero = () => {
    return (
        <section id="inicio" className="hero">
            <div className="hero__content">
                <p className="hero__eyebrow">Fiorella Designs · Diseño de autor</p>
                <h1>Prendas hechas para contar tu historia.</h1>
                <p className="hero__description">Indumentaria artesanal, pensada con atención al detalle y una mirada propia.</p>
                <a className="hero__cta" href="/#productos">
                    Explorar diseños
                    <i className="bi bi-arrow-down-right" aria-hidden="true" />
                </a>
            </div>
            <span className="hero__ornament" aria-hidden="true">FD</span>
        </section>
    );
};

export default Hero;