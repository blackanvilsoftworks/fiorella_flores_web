import FeatureBox from './FeatureBox';
import { createTitle } from '../../../utils/createTitle.jsx';

const ARR_FEATURES = [
    {
        icon        : 'bi bi-star-fill',
        title       : 'Diseño de autor',
        description : 'Piezas de indumentaria creadas con una identidad propia.'
    },
    {
        icon        : 'bi bi-tree-fill',
        title       : 'Detalles únicos',
        description : 'Cada diseño reúne siluetas, texturas y detalles cuidadosamente seleccionados.'
    },
    {
        icon        : 'bi bi-heart-fill',
        title       : 'Hecho con intención',
        description : 'Cada pieza expresa una mirada personal sobre la indumentaria.'
    }
];

const Features = () => {
    return (
        <div id="features_container" className="container mt-2 mt-sm-4 py-5">
            <div className="row justify-content-center">
                <div className="col-10">
                    <div className="row">
                        <h2 className="section-title text-center mb-4">
                            { createTitle('¿Por Qué Elegirnos?', 'bi bi-person-raised-hand') }
                        </h2>
                        {ARR_FEATURES.map(({ icon, title, description }, idx) => (
                            <FeatureBox key={idx} icon={icon} title={title} description={description} />
                        ))}
                    </div>
                </div>
            </div>
        </div>);
};
export default Features;