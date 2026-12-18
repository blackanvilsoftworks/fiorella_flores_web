import './AboutUs.scss';
import { createTitle } from '../../../utils/createTitle.jsx';
import useMainData from '../../../hooks/useMainData.js';

const AboutUs = () => {
    const { globalInfo, LOGO } = useMainData();
    return (
        <section id="sobre-fiorella" className="about-us-section">
            <div className="about-us-section__inner">
                <div className="about-us-section__portrait">
                    <img src={LOGO} alt={`${globalInfo.name}`} />
                </div>
                <div className="about-us-section__copy">
                    <p className="editorial-eyebrow">Sobre Fiorella</p>
                    <h2>{createTitle('Diseño con una mirada propia', 'bi bi-balloon-heart')}</h2>
                    <p>Fiorella estudia Diseño de Indumentaria en la Universidad de Buenos Aires (UBA) y realiza trabajos freelance.</p>
                    <p>Su práctica se enfoca en prendas artesanales de calidad, cuidadas en su confección y pensadas desde el diseño de autor.</p>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;