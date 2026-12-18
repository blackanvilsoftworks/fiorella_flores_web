import { memo }         from 'react';
import { capitalize }   from '../../../utils/helpers.js';
import useSocialMedia   from '../../../hooks/useSocialMedia.js';
import { useTranslation } from 'react-i18next';

const SocialBtn = memo(({ globalInfo }) => {
    const { arrSocialMedia, onClickHandler } = useSocialMedia(globalInfo);
    const { t } = useTranslation();
    return (
        <div className="row">
            {arrSocialMedia?.map(({ name, icon, color }) => {
                const displayName = capitalize(name);

                return (
                    <div key={name} className="col-12 col-sm-6 mb-3">
                        <button
                            id={name}
                            className={`btn btn-outline-${color} w-100`}
                            type="button"
                            onClick={onClickHandler}
                            aria-label={t('social.contact', { name: displayName })}
                        >
                            <i className={icon} aria-hidden="true"></i>
                            <span className="ms-2">{displayName}</span>
                        </button>
                    </div>
                );
            })}
        </div>
    );
});

export default SocialBtn;