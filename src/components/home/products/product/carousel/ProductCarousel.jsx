import { useState } from 'react';
import CarouselImages from './CarouselImages';
import CarouselBtns from './CarouselBtns';
import useMainData from '../../../../../hooks/useMainData';
import './ProductCarousel.scss';

const ProductCarousel = ({ images/*, id_size, id_color*/ }) => {
    const { PLACEHOLDER_IMG } = useMainData();
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images || images.length === 0) return (
        <div className='carousel-item active'>
            <img 
                className="d-block w-100 rounded" 
                src={PLACEHOLDER_IMG} 
                alt='Imagen no disponible' 
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
    
    const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    const handleNext = () => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

    return (
        <div id='carousel' className="carousel slide">
            <div className="carousel-inner">
                <CarouselImages images={images} activeIndex={activeIndex} />
            </div>
            {images.length > 1 && (
                <CarouselBtns onPrev={handlePrev} onNext={handleNext} />
            )}
            {/* <CarouselBtns id_size={id_size} id_color={id_color} /> */}
        </div>
    );
};
export default ProductCarousel;