import apiClient from "./client";
import type { UmkmProductResponse, UmkmStoreResponse, UmkmQuery } from '@/types';

export interface UmkmProductInsights {
    totals: {
        products: number;
        stores: number;
        soldCount: number;
        averageRating: number;
        averagePrice: number;
    };
    marketplaces: Array<{ name: string; productCount: number; soldCount: number; averageRating: number }>;
    priceRanges: Array<{ label: string; count: number }>;
    ratingRanges: Array<{ label: string; count: number }>;
    topProducts: Array<{ id: number; name: string; soldCount: number; marketplace: string }>;
}

export async function getUmkmProductInsights(params?: Pick<UmkmQuery, 'search' | 'marketplace'>): Promise<UmkmProductInsights> {
    const response = await apiClient.get<{ success: boolean; data: UmkmProductInsights }>(
        '/dashboard/katalog-produk-umkm/insights',
        { params },
    );
    return response.data.data;
}

export async function getUmkmProducts(params?: UmkmQuery): Promise<UmkmProductResponse> {
    const response = await apiClient.get<UmkmProductResponse>('/dashboard/katalog-produk-umkm/products', {
        params,
    });
    return response.data;
}

export async function getUmkmStores(params?: UmkmQuery): Promise<UmkmStoreResponse> {
    const response = await apiClient.get<UmkmStoreResponse>('/dashboard/katalog-produk-umkm/stores', {
        params,
    });
    return response.data;
}
