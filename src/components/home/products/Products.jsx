import { useState, useEffect } from 'react';
import { createTitle } from '../../../utils/createTitle.jsx';
import ProductCard from './ProductCard.jsx';

import './Products.scss';
import useMainData from '../../../hooks/useMainData.js';

const Products = () => {
    const { IMAGES_BUCKET_PATH } = useMainData;

    const products = [
        { 
            product_id: 1,
            product_name: 'angel',
            product_short_desc: 'Acá va una descripción corta',
            main_image_url: `${IMAGES_BUCKET_PATH}/corset_angel/angel_1.jpg`
        }
    ];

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