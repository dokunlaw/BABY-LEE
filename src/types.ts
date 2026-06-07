export interface Product {
    id: string;
    name: string;
    price: number;
    rating: number;
    image: string;
    category: string;
    isNewArrival?: boolean;
    isBestSeller?: boolean;
    isFlashSale?: boolean;
    isLimitedEdition?: boolean;
    isTrending?: boolean;
    isRecentlyViewed?: boolean;
    description?: string;
}

export interface Testimonial {
    id: string;
    name: string;
    text: string;
    rating: number;
    image: string;
}

export interface Category {
    id: string;
    name: string;
    image: string;
}
