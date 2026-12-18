import './AboutUs.scss';
import { createTitle } from '../../../utils/createTitle.jsx';
import useMainData from '../../../hooks/useMainData.js';
import { useTranslation } from 'react-i18next';

const AboutUs = () => {
    const { globalInfo, LOGO } = useMainData();
    const { t } = useTranslation('home');
    return (
        <section id="sobre-fiorella" className="about-us-section">
            <div className="about-us-section__inner">
                <div className="about-us-section__portrait">
                    <img src={LOGO} alt={`${globalInfo.name}`} />
                </div>
                <div className="about-us-section__copy">
                    <p className="editorial-eyebrow">{t('about.eyebrow')}</p>
                    <h2>{createTitle(t('about.title'), 'bi bi-balloon-heart')}</h2>
                    <p>{t('about.paragraph1')}</p>
                    <p>{t('about.paragraph2')}</p>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;