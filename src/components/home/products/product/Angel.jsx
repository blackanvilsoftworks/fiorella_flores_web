import { useState, useEffect } from 'react';
import { getProductDetail } from '../../../../services/productService';
import ErrorViewer from '../../../error/ErrorViewer';
import Loader from '../../../loader/Loader';
import useMainData from '../../../../hooks/useMainData';

const Angel = ({ product_id }) => {
    const { globalInfo } = useMainData();

    const [product  , setProduct] = useState(null);
    const [loading  , setLoading] = useState(true);
    const [error    , setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getProductDetail(product_id);
                setProduct(data);
            } catch (err) {
                setError('Error al cargar la información del producto.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (product_id) fetchProduct();
    }, [product_id]);

    if (loading)    return <Loader />;
    if (error)      return <ErrorViewer errorMessage={error} />;
    if (!product)   return <ErrorViewer errorMessage={'NO SE ENCONTRÓ EL PRODUCTO SELECCINADO'} />;

    // Desestructuramos para mayor comodidad y evitamos errores si vienen vacíos
    const productName   = product.product_name      || 'Nombre no disponible';
    const images        = product.product_images    || [];
    const descs         = product.product_long_desc || [];

    return (
        <div className="container-fluid py-3 py-sm-4 py-md-5 overflow-hidden">
            
            {/* ── 1ra parte: Imagen 0 (Fila completa) ── */}
            <div className="row">
                <div className="col-12 p-0">
                    {images[0] && (
                        <img 
                            src={images[0].image_url} 
                            alt={`${productName} vista 1`} 
                            className="img-fluid w-100" 
                        />
                    )}
                </div>
            </div>

            {/* ── 2da parte: Mitad Izquierda Imagen 1 / Mitad Derecha Texto ── */}
            <div className="row align-items-center bg-light g-0 p-5">
                <div className="col-12 col-md-6 p-0">
                    {images[1] && (
                        <img 
                            src={images[1].image_url} 
                            alt={`${productName} vista 2`} 
                            className="w-100 d-block" 
                            style={{ 
                                height: 'auto',
                                display: 'block' 
                            }} 
                        />
                    )}
                </div>
                <div className="col-12 col-md-6 text-center d-flex flex-column justify-content-center px-4 px-lg-5 py-5">
                    <h2 className="display-4 font-serif">Corset {productName}</h2>
                    <h3 className="fs-4 text-muted mt-3">{globalInfo.firma}</h3>
                </div>
            </div>

            {/* ── 3ra parte: Imagen 2 full screen / Texto a la mitad derecha ── */}
            <div className="row position-relative vh-100">
                <div className="col-12 p-0 h-100">
                    {images[2] && (
                        <img 
                            src={images[2].image_url} 
                            alt={`${productName} vista 3`} 
                            className="w-100 h-100" 
                            style={{ objectFit: 'cover' }} 
                        />
                    )}
                </div>
                {/* Overlay de texto a la derecha */}
                <div 
                    className="position-absolute top-50 translate-middle-y d-flex flex-column justify-content-center pe-3 pe-md-3"
                    style={{ 
                        left: '63%',          // Arranca a la derecha del brazo/pelo, sobre el marco
                        width: '35%',         // Ocupa el ancho restante hasta el borde derecho
                        maxWidth: '700px'     // Controla el ancho del bloque de lectura
                    }}
                >
                    <h2 className="fs-1 font-serif mb-4">Corset {productName}</h2>
                    {descs[0] && <p className="fs-5 lh-lg">{descs[0].content}</p>}
                </div>
            </div>

            {/* ── 4ta parte: Mitad Izq Img 3 / Mitad Der Img 4 / Texto al medio ──
            <div className="row position-relative vh-100 py-1">
                <div className="col-6 p-0 h-100">
                    {images[3] && (
                        <img 
                            src={images[3].image_url} 
                            alt={`${productName} vista 4`} 
                            className="w-100 h-100" 
                            style={{ objectFit: 'cover' }} 
                        />
                    )}
                </div>
                <div className="col-6 p-0 h-100">
                    {images[4] && (
                        <img 
                            src={images[4].image_url} 
                            alt={`${productName} vista 5`} 
                            className="w-100 h-100" 
                            style={{ objectFit: 'cover' }} 
                        />
                    )}
                </div>
                <div 
                    className="position-absolute top-50 start-50 translate-middle text-center p-5 rounded" 
                    style={{ width: '90%', maxWidth: '600px' }}
                >
                    <h2 className="fs-2 font-serif mb-3">Corset {productName}</h2>
                    {descs[1] && <p className="fs-5">{descs[1].content}</p>}
                </div>
            </div> */}
            {/* ── 4ta parte: Mitad Izq Img 3 / Mitad Der Img 4 / Texto al medio ── */}
            <div className="row position-relative g-0 pt-1">
                <div className="col-6 p-0">
                    {images[3] && (
                        <img 
                            src={images[3].image_url} 
                            alt={`${productName} vista 4`} 
                            className="w-100 d-block" 
                            style={{ height: 'auto' }} 
                        />
                    )}
                </div>
                <div className="col-6 p-0">
                    {images[4] && (
                        <img 
                            src={images[4].image_url} 
                            alt={`${productName} vista 5`} 
                            className="w-100 d-block" 
                            style={{ height: 'auto' }} 
                        />
                    )}
                </div>

                {/* Overlay de texto en el centro exacto */}
                <div 
                    className="position-absolute top-50 start-50 translate-middle text-start px-3 px-md-4" 
                    style={{ width: '40%', maxWidth: '420px' }}
                >
                    <h2 className="fs-2 font-serif mb-3">Corset {productName}</h2>
                    {descs[1] && (
                        <p className="fs-6 lh-base text-secondary-emphasis">
                            {descs[1].content}
                        </p>
                    )}
                </div>
            </div>

            {/* ── 5ta parte: Grilla de 6 imágenes (2 filas de 3 columnas) ── */}
            <div className="row">
                {[5, 6, 7, 8, 9, 10].map((index) => (
                    <div className="col-12 col-md-4 p-5" key={index}>
                        {images[index] ? (
                            <img 
                                src={images[index].image_url} 
                                alt={`${productName} detalle ${index}`} 
                                className="w-100" 
                                style={{ objectFit: 'cover', aspectRatio: '2/3' }}
                            />
                        ) : (
                            <div className="w-100 bg-secondary" style={{ aspectRatio: '3/4' }}></div>
                        )}
                    </div>
                ))}
            </div>

            {/* ── 6ta parte: Imagen 11 full screen / Texto al medio ── */}
            <div className="row position-relative vh-100">
                <div className="col-12 p-0 h-100">
                    {images[11] && (
                        <img 
                            src={images[11].image_url} 
                            alt={`${productName} vista final`} 
                            className="w-100 h-100" 
                            style={{ objectFit: 'cover' }} 
                        />
                    )}
                </div>
                <div className="position-absolute top-50 start-50 translate-middle text-center w-100">
                    {/* Le añadimos sombra al texto para que resalte sin importar el color del fondo de la imagen */}
                    <h1 className="display-1 text-white font-serif" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.6)' }}>
                        {globalInfo.firma}
                    </h1>
                </div>
            </div>

        </div>
    );
};

export default Angel;