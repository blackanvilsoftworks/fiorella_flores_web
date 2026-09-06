import { useParams } from "react-router-dom";
import Product from "../../../components/home/products/product/Product.jsx";

const ProductDetails = () => {
    const { product_id } = useParams();
    return (<Product product_id={product_id}/>);
};
export default ProductDetails;