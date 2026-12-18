import { Link } from 'react-router-dom';
import useMainData from '../../../hooks/useMainData';
import { capitalize } from '../../../utils/helpers';
import type { Product } from '../../../types/product';
import './ProductCard.scss';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { slug, name, shortDescription, mainImageUrl } = product;
    const { PLACEHOLDER_IMG } = useMainData();
    
    return (
        <article className="product-card">
            <Link className="product-card__image-link" to={`/producto/${product.slug}`} aria-label={`Ver diseño ${name}`}>
                <img
                    src={mainImageUrl || PLACEHOLDER_IMG}
                    alt={name}
                    onError={(event) => {
                        event.currentTarget.src = PLACEHOLDER_IMG;
                    }}
                />
            </Link>
            <div className="product-card__body">
                <h3>{capitalize(name)}</h3>
                <p>{shortDescription}</p>
                <Link className="product-card__link" to={`/producto/${slug}`}>
                    Ver diseño
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
};

export default ProductCard;