import { useParams } from "react-router-dom";
import Angel from "../../../components/home/products/product/Angel.jsx";

const productPages = {
    angel: Angel
};

const ProductDetails = () => {
    const { product_name, product_id } = useParams();
    const ProductPage = productPages[product_name?.toLowerCase()];

    return <ProductPage product_id={product_id} />;
};
export default ProductDetails;