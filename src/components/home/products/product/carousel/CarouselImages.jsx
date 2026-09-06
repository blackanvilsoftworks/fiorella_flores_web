const CarouselImages = ({ images, activeIndex }) => {
    return images.map(({ image_id, image_url }, idx) => (
        <div key={image_id} className={`carousel-item${idx === activeIndex ? ' active' : ''}`}>
            <img 
                className="d-block w-100 rounded"
                src={image_url}
                alt="Imagen del producto"
            />
        </div>
    ));
};

export default CarouselImages;