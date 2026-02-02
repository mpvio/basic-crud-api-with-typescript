export interface Item {
    id: number;
    name: string;
    description?: string;
    price: number;
    inStock: boolean;
}

export interface CreateItemDTO {
    name: string;
    description?: string;
    price: number;
    inStock: boolean;
}

export interface UpdateItemDTO {
    name?: string;
    description?: string;
    price?: number;
    inStock?: boolean;
}