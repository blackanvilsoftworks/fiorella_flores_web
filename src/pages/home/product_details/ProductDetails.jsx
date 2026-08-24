import { useParams } from "react-router-dom";
import Product from "../../../components/home/products/product/Product.jsx";

const ProductDetails = () => {
    const { id_product } = useParams();
    return (<Product id_product={id_product}/>);
};
export default ProductDetails;