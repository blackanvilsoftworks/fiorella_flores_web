import { createContext } from "react";
import { BRAND } from "../constants/brand";

const MainDataContext = createContext();

const MainDataProvider = ({ children }) => {
    const globalInfo = {
        firma       : BRAND.designerName,
        name        : BRAND.brandName,
        phoneNumber : BRAND.whatsappNumber,
        email       : BRAND.contactEmail
    };
    
    const IMAGES_BUCKET_PATH = BRAND.r2PublicUrl;
    const PLACEHOLDER_IMG = '/assets/images/placeholder.png';
    const LOGO = '/navbar-logo.png';

    const value = {
        globalInfo,
        IMAGES_BUCKET_PATH,
        PLACEHOLDER_IMG,
        LOGO
    };

    return (
        <MainDataContext.Provider value={value}>
            {children}
        </MainDataContext.Provider>
    );
};

export { MainDataContext, MainDataProvider };