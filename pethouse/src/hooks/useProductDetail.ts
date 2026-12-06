import { useEffect, useState } from 'react';
import { fetchProductBySlug } from '@/services/productService';
import { ApiError } from '@/utils/api';
import type { CatalogProduct } from '@/types';

export interface UseProductDetailState {
  product: (CatalogProduct & { stockQuantity: number }) | null;
  loading: boolean;
  error: string | null;
}

export function useProductDetail(slug: string | undefined) {
  const [state, setState] = useState<UseProductDetailState>({
    product: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!slug) {
      setState({ product: null, loading: false, error: 'Slug tidak ditemukan' });
      return;
    }

    let isMounted = true;

    async function loadProduct() {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        const product = await fetchProductBySlug(slug as string);
        
        if (isMounted) {
          setState({
            product,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (isMounted) {
          const errorMessage = err instanceof ApiError ? err.message : 'Gagal memuat detail produk';
          setState((prev) => ({ ...prev, loading: false, error: errorMessage }));
        }
      }
    }

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return state;
}
