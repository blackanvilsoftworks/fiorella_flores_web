import { Link } from 'react-router-dom';
import useMainData from '../../../hooks/useMainData';
import type { Product } from '../../../types/product';
import { useTranslation } from 'react-i18next';
import './ProductCard.scss';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { slug, translationKey, mainImageUrl } = product;
    const { PLACEHOLDER_IMG } = useMainData();
    const { t: translateProduct } = useTranslation('products');
    const { t: translateHome } = useTranslation('home');
    const productName = translateProduct(`catalog.${translationKey}.name`);
    const productDescription = translateProduct(`catalog.${translationKey}.shortDescription`);
    
    return (
        <article className="product-card">
            <Link
                className="product-card__image-link"
                to={`/producto/${slug}`}
                aria-label={translateHome('products.viewDetailsAria', { name: productName })}
            >
                <img
                    src={mainImageUrl || PLACEHOLDER_IMG}
                    alt={productName}
                    onError={(event) => {
                        event.currentTarget.src = PLACEHOLDER_IMG;
                    }}
                />
            </Link>
            <div className="product-card__body">
                <h3>{productName}</h3>
                <p>{productDescription}</p>
                <Link className="product-card__link" to={`/producto/${slug}`}>
                    {translateHome('products.viewDetails')}
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
};

export default ProductCard;