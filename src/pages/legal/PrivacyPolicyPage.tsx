import { useTranslation } from 'react-i18next';
import './TermsPage.scss';

const PrivacyPolicyPage = () => {
    const { t } = useTranslation('legal');

    return (
        <main className="legal-page">
            <div className="legal-page__inner">
                <p className="editorial-eyebrow">{t('privacy.eyebrow')}</p>
                <h1>{t('privacy.title')}</h1>
                <section>
                    <h2>{t('privacy.sections.site.title')}</h2>
                    <p>{t('privacy.sections.site.body')}</p>
                </section>
                <section>
                    <h2>{t('privacy.sections.browser.title')}</h2>
                    <p>{t('privacy.sections.browser.body')}</p>
                </section>
                <section>
                    <h2>{t('privacy.sections.contact.title')}</h2>
                    <p>{t('privacy.sections.contact.body')}</p>
                </section>
                <section>
                    <h2>{t('privacy.sections.hosting.title')}</h2>
                    <p>{t('privacy.sections.hosting.body')}</p>
                </section>
            </div>
        </main>
    );
};

export default PrivacyPolicyPage;
