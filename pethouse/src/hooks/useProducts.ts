import { useEffect, useState } from 'react';
import { fetchProducts, type ProductFilters, type ProductListResponse } from '@/services/productService';
import { ApiError } from '@/utils/api';
import type { CatalogProduct } from '@/types';

export interface UseProductsState {
  products: CatalogProduct[];
  pagination: ProductListResponse['pagination'];
  loading: boolean;
  error: string | null;
}

export function useProducts(filters: ProductFilters = {}) {
  const [state, setState] = useState<UseProductsState>({
    products: [],
    pagination: {
      page: 1,
      pageSize: 12,
      total: 0,
      totalPages: 0,
    },
    loading: true,
    error: null,
  });

  const filterKey = JSON.stringify(filters);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        const response = await fetchProducts(filters);
        
        if (isMounted) {
          setState({
            products: response.items,
            pagination: response.pagination,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (isMounted) {
          const errorMessage = err instanceof ApiError ? err.message : 'Gagal memuat produk';
          setState((prev) => ({ ...prev, loading: false, error: errorMessage }));
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey]);

  return state;
}
