import { useState, useEffect } from 'react';
import { getProductsForHomepage } from "../services/productService";

const useGetProducts = () => {
    const [products     , setProducts   ] = useState([]);
    const [loading      , setLoading    ] = useState(true);
    const [error        , setError      ] = useState(null);

    useEffect(() => {
        (async () => { // Rendering products.
            try {
                setLoading(true);
                setError(null);
                setProducts(await getProductsForHomepage());
            } catch (err) {
                setError(`Error. Por favor, intentá de nuevo. (${err.message})`);
                console.error(err);
            } finally { 
                setLoading(false); 
            }
        })();
    }, []);

    return {
        products,
        loading,
        error
    };
};

export default useGetProducts;