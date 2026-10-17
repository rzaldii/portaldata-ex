import apiClient from "./client";
import type { UmkmProductResponse, UmkmStoreResponse, UmkmQuery } from '@/types';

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
