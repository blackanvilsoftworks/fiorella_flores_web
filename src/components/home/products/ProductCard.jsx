import { Link } from 'react-router-dom';
import useMainData from '../../../hooks/useMainData';
import { capitalize } from '../../../utils/helpers';
import './ProductCard.scss';
// import { formatCurrency } from '../../utils/helpers';

const ProductCard = ({ product, idx }) => {
    const { product_id, product_name, product_short_desc, main_image_url } = product;
    const { PLACEHOLDER_IMG } = useMainData();
    const productSlug = encodeURIComponent(product_name.trim().toLowerCase());
    
    return (
        <div key={product_id} className="col-12 col-md-6 col-lg-4">
            <div className="card product-card">
                <div className={`item active`}>
                    <img className="d-block w-100"
                        src={main_image_url || PLACEHOLDER_IMG}
                        alt={product_name}
                        onError={e => e.target.src = PLACEHOLDER_IMG}
                    />
                </div>
                <div className="card-body">
                    <div className="card-title">{capitalize(product_name)}</div>
                    <p className="card-text">{product_short_desc}</p>
                    <Link key={idx} to={`/detalle_producto/${productSlug}/${product_id}`}>Ver detalles</Link>
                </div>
            </div>
        </div>
    );
};
export default ProductCard;