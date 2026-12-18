import { createContext } from "react";

const MainDataContext = createContext();

const MainDataProvider = ({ children }) => {
    const globalInfo = {
        firma       : 'Fiorella Flores',
        name        : "Fiorella Designs",
        phoneNumber : '+54 9 11-3188-3555',
        email       : 'fiorellamilagros3@gmail.com',
        web         : 'http://localhost:5173/'
    };
    
    const IMAGES_BUCKET_PATH = 'https://pub-dc0c59634b5c4e7b898bc97b70ad2a79.r2.dev';
    const _IMAGES_PATH = '/assets/images/';
    const PLACEHOLDER_IMG = '/assets/images/placeholder.png';
    const LOGO = '/assets/images/logo.jpg';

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