const CarouselBtns = ({ onPrev, onNext }) => {
    return (
        <>
            <button 
                className="carousel-control-prev" 
                type="button" 
                onClick={onPrev}
            >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Anterior</span>
            </button>
            <button 
                className="carousel-control-next" 
                type="button" 
                onClick={onNext}
            >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Siguiente</span>
            </button>
        </>
    );
};

export default CarouselBtns;