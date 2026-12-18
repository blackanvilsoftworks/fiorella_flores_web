import './Menu.scss';
import { BRAND } from '../../../constants/brand';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../../common/LanguageSelector/LanguageSelector';

const desktopLinks = [
    { key: 'home', href: '/#inicio' },
    { key: 'about', href: '/#sobre-fiorella' },
    { key: 'products', href: '/#productos' },
    { key: 'howToOrder', href: '/#como-encargar' },
    { key: 'contact', href: '/#contacto' }
];

const Menu = () => {
    const { t } = useTranslation();

    return (
        <>
            <header className="site-header">
                <div className="site-header__inner">
                    <a className="site-header__brand" href="/#inicio" aria-label={`${BRAND.brandName}, ${t('navigation.home')}`}>
                        <img src="/navbar-logo.png" alt="" width="38" height="38" />
                        <span>{BRAND.brandName}</span>
                    </a>
                    <div className="site-header__language-space">
                        <LanguageSelector />
                    </div>
                    <nav className="site-header__desktop-nav" aria-label={t('navigation.mainLabel')}>
                        {desktopLinks.map(({ key, href }) => (
                            <a href={href} key={href}>{t(`navigation.${key}`)}</a>
                        ))}
                    </nav>
                    <div className="site-header__desktop-language">
                        <LanguageSelector />
                    </div>
                </div>
            </header>
            <nav className="mobile-bottom-nav" aria-label={t('navigation.mobileLabel')}>
                <a href="/#inicio" aria-label={t('navigation.home')}>
                    <i className="bi bi-house" aria-hidden="true" />
                    <span>{t('navigation.home')}</span>
                </a>
                <a href="/#productos" aria-label={t('navigation.products')}>
                    <svg
                        className="mobile-bottom-nav__tailor-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.6"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="3.5" r="1.6" />
                        <path d="M12 5.2v4.1m-4.3-2.2L12 9.3l4.3-2.2M7.7 8.3l-1.6 12.2h11.8L16.3 8.3M7 13h10M6.5 17h11" />
                    </svg>
                    <span>{t('navigation.designs')}</span>
                </a>
                <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={t('navigation.instagram')}>
                    <i className="bi bi-instagram" aria-hidden="true" />
                    <span>Instagram</span>
                </a>
                <a href="/#contacto" aria-label={t('navigation.contact')}>
                    <i className="bi bi-envelope" aria-hidden="true" />
                    <span>{t('navigation.contact')}</span>
                </a>
            </nav>
        </>
    );
};

export default Menu;