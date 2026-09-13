import { useState, useEffect } from 'react';
import { createTitle } from '../../../utils/createTitle.jsx';
import ProductCard from './ProductCard.jsx';

import useGetProducts from "../../../hooks/useGetProducts.js";

import './Products.scss';
import Loader from '../../loader/Loader.jsx';
import ErrorViewer from '../../error/ErrorViewer.jsx';

const Products = () => {
    const { products, error, loading } = useGetProducts();

    if (loading)    return <Loader />;
    if (error)      return <ErrorViewer errorMessage={error} />;

    return (
        <div id="products_container" className="products_container container py-3 py-sm-4 py-md-5 rounded-3">
            <div id='productos' className="row justify-content-center">
                <div className="col-10 col-lg-12 px-lg-5">
                    <div className="row">
                        <h2 className="text-center">
                            { createTitle('Nuestros Productos', 'bi bi-cart') }
                        </h2>
                        <div id="productsTabContent" className="tab-content">
                            <div className="row">
                                {products && products.map((product, idx) => (
                                    <ProductCard 
                                        key={idx} 
                                        product={product} 
                                        idx={idx} 
                                    />
                                ))}
                                {products.length === 0 && (<p className="no-products">No hay productos disponibles actualmente.</p>)}
                            </div>
                        </div>
                        <div className='text-secondary'>*Este es nuestro catálogo, para poder realizar un pedido deberá comunicarse con nosotros por medio de nuestros canales.</div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Products;