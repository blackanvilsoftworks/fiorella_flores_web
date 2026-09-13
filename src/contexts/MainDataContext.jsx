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
    
    const _IMAGES_PATH = '/assets/images/';
    const PLACEHOLDER_IMG = `${_IMAGES_PATH}placeholder.png`;
    const LOGO = `${_IMAGES_PATH}logo.jpg`;

    const value = {
        globalInfo,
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