import './MeasurementsGuidePage.scss';

const measurements = ['Contorno de Busto', 'Contorno de Cintura', 'Radio de Mama'];

const MeasurementsGuidePage = () => (
    <main className="measurements-page">
        <div className="measurements-page__inner">
            <p className="editorial-eyebrow">Prepará tus medidas</p>
            <h1>Guía de medidas</h1>
            <p className="measurements-page__intro">Estamos preparando una guía visual para acompañarte en cada paso.</p>
            <div className="measurements-page__grid">
                {measurements.map((measurement, index) => (
                    <section className="measurement-placeholder" key={measurement}>
                        <span>0{index + 1}</span>
                        <h2>{measurement}</h2>
                        <div className="measurement-placeholder__image" aria-label={`Espacio reservado para imagen: ${measurement}`} />
                        <p>Instrucciones e imagen de referencia próximamente.</p>
                    </section>
                ))}
            </div>
        </div>
    </main>
);

export default MeasurementsGuidePage;
