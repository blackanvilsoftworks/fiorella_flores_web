import './Hero.scss';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../../../constants/brand';

const Hero = () => {
    const { t } = useTranslation('home');

    return (
        <section id="inicio" className="hero">
            <div className="hero__content">
                <p className="hero__eyebrow">{t('hero.eyebrow', { brandName: BRAND.brandName })}</p>
                <h1>{t('hero.title')}</h1>
                <p className="hero__description">{t('hero.description')}</p>
                <a className="hero__cta" href="/#productos">
                    {t('hero.cta')}
                    <i className="bi bi-arrow-down-right" aria-hidden="true" />
                </a>
            </div>
            <span className="hero__ornament" aria-hidden="true">FD</span>
        </section>
    );
};

export default Hero;