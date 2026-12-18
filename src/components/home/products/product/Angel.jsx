import { useState, useEffect } from 'react';
import useMainData from '../../../../hooks/useMainData';

const productName = 'Angel';

const descs = [
    'Corset blanco con estructura de varillas y copa con aro. En el delantero central presenta un trabajo de pliegues decorativos hechos con gasa, y un sistema de acordonado lateral mediante pasadores y ojales metálicos. En la zona de las caderas se le incorporó una estructura sobre las caderas que conservan el volumen, pisado en el ruedocon una terminación de puntilla y detalles de acordonado a juego.',
    'Inspirado en la época del Rococó, este diseño roma como referencia recursos históricos como la silueta estructurada - Que enfatiza el volumen en las caderas como símbolo de estatus y poder -. Además, se incorporó encajes y lazos decorativos. El uso de acordonados expuestos no solo en la espalda, sino también en laerales y cadera, dota a la prenda de una estética más contemporánea y sensual. Su color blanco remite a la pureza y delicadeza.'
];

const Angel = ({ product_id }) => {
    const { globalInfo, IMAGES_BUCKET_PATH } = useMainData();

    const baseImagesPath = `${IMAGES_BUCKET_PATH}/corset_angel`;
    const images = [
        `${baseImagesPath}/angel_1.jpg`,
        `${baseImagesPath}/angel_2.jpg`,
        `${baseImagesPath}/angel_3.jpg`,
        `${baseImagesPath}/angel_4.jpg`,
        `${baseImagesPath}/angel_5.jpg`,
        `${baseImagesPath}/angel_6.jpg`,
        `${baseImagesPath}/angel_7.jpg`,
        `${baseImagesPath}/angel_8.jpg`,
        `${baseImagesPath}/angel_9.jpg`,
        `${baseImagesPath}/angel_10.jpg`,
        `${baseImagesPath}/angel_11.jpg`
    ];

    return (
        <div className="container-fluid py-3 py-sm-4 py-md-5 overflow-hidden">
            
            {/* ── 1ra parte: Imagen 0 (Fila completa) ── */}
            <div className="row">
                <div className="col-12 p-0">
                    {images[0] && (
                        <img 
                            src={images[0]} 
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
                            src={images[1]} 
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
                            src={images[2]} 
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
                    {descs[0] && <p className="fs-5 lh-lg">{descs[0]    }</p>}
                </div>
            </div>

            {/* ── 4ta parte: Mitad Izq Img 3 / Mitad Der Img 4 / Texto al medio ── */}
            <div className="row position-relative g-0 pt-1">
                <div className="col-6 p-0">
                    {images[3] && (
                        <img 
                            src={images[3]} 
                            alt={`${productName} vista 4`} 
                            className="w-100 d-block" 
                            style={{ height: 'auto' }} 
                        />
                    )}
                </div>
                <div className="col-6 p-0">
                    {images[4] && (
                        <img 
                            src={images[4]} 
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
                            {descs[1]   }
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
                                src={images[index]} 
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
                    {images[8] && (
                        <img 
                            src={images[8]} 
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