import './Menu.scss';
import { BRAND } from '../../../constants/brand';

const desktopLinks = [
    { label: 'Inicio', href: '/#inicio' },
    { label: 'Sobre Fiorella', href: '/#sobre-fiorella' },
    { label: 'Productos', href: '/#productos' },
    { label: 'Cómo encargar', href: '/#como-encargar' },
    { label: 'Contacto', href: '/#contacto' }
];

const Menu = () => (
    <>
        <header className="site-header">
            <div className="site-header__inner">
                <a className="site-header__brand" href="/#inicio" aria-label={`${BRAND.brandName}, inicio`}>
                    <img src="/navbar-logo.png" alt="" width="38" height="38" />
                    <span>{BRAND.brandName}</span>
                </a>
                <span className="site-header__language-space" aria-hidden="true" />
                <nav className="site-header__desktop-nav" aria-label="Navegación principal">
                    {desktopLinks.map(({ label, href }) => (
                        <a href={href} key={href}>{label}</a>
                    ))}
                </nav>
            </div>
        </header>
        <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
            <a href="/#inicio" aria-label="Inicio">
                <i className="bi bi-house" aria-hidden="true" />
                <span>Inicio</span>
            </a>
            <a href="/#productos" aria-label="Productos">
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
                <span>Diseños</span>
            </a>
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="bi bi-instagram" aria-hidden="true" />
                <span>Instagram</span>
            </a>
            <a href="/#contacto" aria-label="Contacto">
                <i className="bi bi-envelope" aria-hidden="true" />
                <span>Contacto</span>
            </a>
        </nav>
    </>
);

export default Menu;