import type { BrandConfig } from '../types/brand';

export const BRAND: BrandConfig = {
    brandName: 'Fiorella Designs',
    designerName: 'Fiorella Flores',
    whatsappNumber: '5491131883555',
    instagramUrl: 'https://www.instagram.com/ffiiorella?cnvx=ZmI4d29uZmxqMWsw',
    contactEmail: 'fiorellamilagros3@gmail.com',
    r2PublicUrl: import.meta.env.VITE_R2_PUBLIC_URL || 'https://pub-dc0c59634b5c4e7b898bc97b70ad2a79.r2.dev',
    pricing: {
        customDesignFeeUsd: 30,
        gbaShippingUsd: 4
    }
};
