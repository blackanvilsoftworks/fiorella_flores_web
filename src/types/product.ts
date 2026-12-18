export type ProductDetailKey = 'angel';

export interface ProductDetailProps {
    product_id: number;
}

export interface Product {
    id: number;
    slug: string;
    translationKey: ProductDetailKey;
    mainImageUrl: string;
    detailComponent: ProductDetailKey;
}
