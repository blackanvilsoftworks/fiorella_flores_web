import { BRAND } from './brand';
import type { Product } from '../types/product';

export const PRODUCTS: Product[] = [
    {
        id: 1,
        slug: 'angel',
        name: 'Angel',
        shortDescription: 'Corset de autor con detalles inspirados en el Rococó.',
        mainImageUrl: `${BRAND.r2PublicUrl}/corset_angel/angel_1.jpg`,
        detailComponent: 'angel'
    }
];
