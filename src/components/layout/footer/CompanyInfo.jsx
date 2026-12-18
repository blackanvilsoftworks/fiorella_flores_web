import { useTranslation } from 'react-i18next';

const CompanyInfo = ({ name, designerName }) => {
    const { t } = useTranslation();

    return (
        <div className="row">
            <div className="col-12">
                <h5>{name}</h5>
                <p>{t('footer.tagline', { designerName })}</p>
            </div>
        </div>
    );
};
export default CompanyInfo;