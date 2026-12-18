import { createTitle } from '../../../utils/createTitle.jsx';
import ProductCard from './ProductCard';
import './Products.scss';
import { PRODUCTS } from '../../../constants/products';

const Products = () => {
    return (
        <section id="productos" className="products-section">
            <div className="products-section__inner">
                <header className="products-section__header">
                    <p className="editorial-eyebrow">Piezas de autor</p>
                    <h2>{createTitle('Diseños', 'bi bi-flower1')}</h2>
                    <p>Explorá las piezas disponibles y encontrá la modalidad que mejor se adapte a tu idea.</p>
                </header>
                <div className="products-section__grid">
                    {PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                    {PRODUCTS.length === 0 && <p>No hay diseños disponibles por el momento.</p>}
                </div>
            </div>
        </section>
    );
};

export default Products;