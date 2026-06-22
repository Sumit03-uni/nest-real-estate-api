import { PropertyStatus } from '@prisma/client';
export declare class CreatePropertyDto {
    title: string;
    address: string;
    city: string;
    province?: string;
    postalCode?: string;
    price: number;
    bedrooms?: number;
    bathrooms?: number;
    livingArea?: number;
    lotSize?: number;
    latitude?: number;
    longitude?: number;
    status?: PropertyStatus;
    imageUrl?: string;
    description?: string;
}
export declare class UpdatePropertyDto extends CreatePropertyDto {
}
export declare class PropertyQueryDto {
    page?: number;
    pageSize?: number;
    city?: string;
    search?: string;
    status?: PropertyStatus;
    minPrice?: number;
    maxPrice?: number;
    beds?: number;
    baths?: number;
    sort?: 'newest' | 'oldest' | 'priceAsc' | 'priceDesc';
}
export declare class BoundsQueryDto {
    north: number;
    south: number;
    east: number;
    west: number;
    zoom?: number;
}
