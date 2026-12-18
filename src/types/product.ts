export type ProductDetailKey = 'angel';

export interface ProductDetailProps {
    product_id: number;
}

export interface Product {
    id: number;
    slug: string;
    name: string;
    shortDescription: string;
    mainImageUrl: string;
    detailComponent: ProductDetailKey;
}
