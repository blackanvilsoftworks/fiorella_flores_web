import Hero     from "../../components/home/hero/Hero";
import AboutUs  from "../../components/home/about_us/AboutUs";
import Features from "../../components/home/features/Features";
// import Products from "../../components/home/products/Products";
import Payments from "../../components/home/conditions/Payments";
import Shipping from "../../components/home/conditions/Shipping";
// import Contact  from "../../components/home/contact/Contact";

import { getProductsForHomepage } from "../../services/productService";
import { useEffect, useState } from "react";

const Home = () => {

    const [products, setProducts] = useState([]);
    const [productsError, setProductsError] = useState(null);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setProducts(await getProductsForHomepage());
            } catch (error) {
                setProductsError(error);
            }
        };

        loadProducts();
    }, []);
    

    return (
        <>
            <Hero />
            <AboutUs />
            <Features />
            {/* <Products /> */}



<div id="productos">
    <h1>PRODUCTOS</h1>
    {productsError && <p>Error al cargar productos: {productsError.message}</p>}
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {products.map((product) => (
            <article
                key={product.product_id}
                style={{ border: "1px solid #ccc", padding: "1rem", width: "220px" }}
            >
                <img
                    src={product.main_image_url}
                    alt={product.product_name}
                    style={{ width: "100%", height: "220px", objectFit: "cover" }}
                />
                <h2>{product.product_name}</h2>
                <p>{product.product_short_desc}</p>
            </article>
        ))}
    </div>
</div>











            <Payments />
            <Shipping />
            {/* <Contact /> */}
        </>
    );
};
export default Home;