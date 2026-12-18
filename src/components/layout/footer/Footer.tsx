import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../../../constants/brand';
import GarmentCareModal from '../../common/GarmentCareModal/GarmentCareModal';
import './Footer.scss';

const Footer = () => {
    const { t } = useTranslation('common');
    const [isCareModalOpen, setIsCareModalOpen] = useState(false);
    const currentYear = new Date().getFullYear();

    return (
        <>
            <footer className="site-footer">
                <div className="site-footer__inner">
                    <section className="site-footer__block site-footer__social">
                        <a
                            className="site-footer__social-link"
                            href={BRAND.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t('social.contact', { name: 'Instagram' })}
                        >
                            <i className="bi bi-instagram" aria-hidden="true" />
                            <span>Instagram</span>
                        </a>
                        <a
                            className="site-footer__social-link"
                            href={`https://wa.me/${BRAND.whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t('social.contact', { name: 'WhatsApp' })}
                        >
                            <i className="bi bi-whatsapp" aria-hidden="true" />
                            <span>WhatsApp</span>
                        </a>
                    </section>

                    <section className="site-footer__block site-footer__identity">
                        <h2>{BRAND.brandName}</h2>
                        <p>{t('footer.tagline', { designerName: BRAND.designerName })}</p>
                    </section>

                    <nav className="site-footer__block site-footer__legal" aria-labelledby="footer-legal-title">
                        <h2 id="footer-legal-title">{t('footer.legalTitle')}</h2>
                        <div className="site-footer__legal-links">
                            <button type="button" onClick={() => setIsCareModalOpen(true)}>
                                {t('footer.garmentCare')}
                            </button>
                            <Link to="/terminos">{t('footer.terms')}</Link>
                            <Link to="/privacidad">{t('footer.privacy')}</Link>
                        </div>
                    </nav>

                    <div className="site-footer__bottom">
                        <p>{t('footer.copyright', { year: currentYear, brandName: BRAND.brandName })}</p>
                        <p>{t('footer.credit')}</p>
                    </div>
                </div>
            </footer>
            <GarmentCareModal isOpen={isCareModalOpen} onClose={() => setIsCareModalOpen(false)} />
        </>
    );
};

export default Footer;
