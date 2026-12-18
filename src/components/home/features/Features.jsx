import FeatureBox from './FeatureBox';
import { createTitle } from '../../../utils/createTitle.jsx';
import { useTranslation } from 'react-i18next';

const featureIcons = ['bi bi-star-fill', 'bi bi-tree-fill', 'bi bi-heart-fill'];

const Features = () => {
    const { t } = useTranslation('home');

    return (
        <div id="features_container" className="container mt-2 mt-sm-4 py-5">
            <div className="row justify-content-center">
                <div className="col-10">
                    <div className="row">
                        <h2 className="section-title text-center mb-4">
                            { createTitle(t('features.title'), 'bi bi-person-raised-hand') }
                        </h2>
                        {featureIcons.map((icon, idx) => (
                            <FeatureBox
                                key={icon}
                                icon={icon}
                                title={t(`features.items.${idx}.title`)}
                                description={t(`features.items.${idx}.description`)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>);
};
export default Features;