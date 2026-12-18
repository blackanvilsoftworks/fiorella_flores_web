import type { ComponentType } from 'react';
import { useParams } from 'react-router-dom';
import Error404 from '../../errors/Error404.jsx';
import Angel from '../../../components/home/products/product/Angel.jsx';
import { PRODUCTS } from '../../../constants/products';
import type { ProductDetailKey, ProductDetailProps } from '../../../types/product';
import './ProductDetails.scss';

const productPages: Record<ProductDetailKey, ComponentType<ProductDetailProps>> = {
    angel: Angel
};

const ProductDetails = () => {
    const { slug } = useParams<{ slug: string }>();
    const product = PRODUCTS.find((item) => item.slug === slug);

    if (!product) {
        return <Error404 />;
    }

    const ProductPage = productPages[product.detailComponent];
    return (
        <main className="product-detail-page">
            <ProductPage product_id={product.id} />
        </main>
    );
};

export default ProductDetails;