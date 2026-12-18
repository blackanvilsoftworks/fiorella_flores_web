import { createTitle } from '../../../utils/createTitle.jsx';
import ProductCard from './ProductCard';
import './Products.scss';
import { PRODUCTS } from '../../../constants/products';
import { useTranslation } from 'react-i18next';

const Products = () => {
    const { t } = useTranslation('home');

    return (
        <section id="productos" className="products-section">
            <div className="products-section__inner">
                <header className="products-section__header">
                    <p className="editorial-eyebrow">{t('products.eyebrow')}</p>
                    <h2>{createTitle(t('products.title'), 'bi bi-flower1')}</h2>
                    <p>{t('products.description')}</p>
                </header>
                <div className="products-section__grid">
                    {PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                    {PRODUCTS.length === 0 && <p>{t('products.empty')}</p>}
                </div>
            </div>
        </section>
    );
};

export default Products;