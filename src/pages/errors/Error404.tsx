import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../../constants/brand';
import './Error404.scss';

const Error404 = () => {
    const { t } = useTranslation('legal');

    return (
        <main className="not-found-page">
            <div className="not-found-page__card">
                <p className="editorial-eyebrow">{t('notFound.eyebrow', { brandName: BRAND.brandName })}</p>
                <span className="not-found-page__code">404</span>
                <h1>{t('notFound.title')}</h1>
                <p>{t('notFound.description')}</p>
                <Link to="/" className="not-found-page__home-link">{t('notFound.backHome')}</Link>
            </div>
        </main>
    );
};

export default Error404;
