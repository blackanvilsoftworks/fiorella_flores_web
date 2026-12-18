export interface BrandPricing {
    customDesignFeeUsd: number;
    gbaShippingUsd: number;
}

export interface BrandConfig {
    brandName: string;
    designerName: string;
    whatsappNumber: string;
    instagramUrl: string;
    contactEmail: string;
    r2PublicUrl: string;
    pricing: BrandPricing;
}
