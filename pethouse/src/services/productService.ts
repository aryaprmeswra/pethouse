import { api } from '@/utils/api';
import { IMAGES } from '@/constants/images';
import type { CatalogProduct, ImageAsset } from '@/types';

export interface ProductListResponse {
  items: CatalogProduct[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface ProductFilters {
  species?: string;
  category?: string;
  diet?: string;
  brand?: string;
  search?: string;
  minRating?: number;
  sort?: string;
  page?: number;
  pageSize?: number;
}

// Map slug ke image dari IMAGES constant
const PRODUCT_IMAGE_MAP: Record<string, ImageAsset> = {
  'royal-canin-renal-feline': IMAGES.productRenalCat,
  'pro-plan-medium-puppy': IMAGES.productPuppyProPlan,
  'orijen-original-cat': IMAGES.productOrijenCat,
  'hills-prescription-cd-urinary': IMAGES.productHillsUrinary,
  'whiskas-pouch-salmon': IMAGES.productWhiskasPouch,
  'virbac-nutri-plus-gel': IMAGES.productNutriPlusGel,
  'oxbow-western-timothy-hay': IMAGES.productTimothyHay,
  'royal-canin-satiety-canine': IMAGES.productSatietyDog,
};

function getProductImage(slug: string, name: string): ImageAsset {
  return PRODUCT_IMAGE_MAP[slug] || { src: 'https://via.placeholder.com/400x400?text=No+Image', alt: name };
}

export async function fetchProducts(filters: ProductFilters = {}): Promise<ProductListResponse> {
  const params: Record<string, any> = {};
  
  if (filters.species && filters.species !== 'all') params.species = filters.species;
  if (filters.category && filters.category !== 'all') params.category = filters.category;
  if (filters.diet) params.diet = filters.diet;
  if (filters.brand) params.brand = filters.brand;
  if (filters.search) params.search = filters.search;
  if (filters.minRating && filters.minRating > 0) params.minRating = filters.minRating;
  params.sort = filters.sort || 'popular';
  params.page = filters.page || 1;
  params.pageSize = filters.pageSize || 12;

  const response = await api.get<ProductListResponse>('/products', params);
  
  // Map backend response to frontend format
  return {
    ...response,
    items: response.items.map((item: any) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      brand: item.brandLabel.toLowerCase().replace(/\s+/g, '-'),
      brandLabel: item.brandLabel,
      netto: item.netto,
      description: item.description,
      image: getProductImage(item.slug, item.name),
      species: item.species,
      category: item.categoryId,
      diet: item.dietId,
      discountPercent: item.discountPercent,
      popularity: item.popularity,
      price: item.price,
      originalPrice: item.originalPrice,
      rating: item.rating,
      reviewCount: item.reviewCount,
      badges: item.badges || [],
    })),
  };
}

export async function fetchProductBySlug(slug: string): Promise<CatalogProduct & { stockQuantity: number }> {
  const response = await api.get<{ product: any }>(`/products/${slug}`);
  const item = response.product;

  return {
    id: item.id,
    name: item.name,
    brand: item.brandLabel.toLowerCase().replace(/\s+/g, '-'),
    brandLabel: item.brandLabel,
    netto: item.netto,
    description: item.description,
    image: getProductImage(item.slug, item.name),
    species: item.species,
    category: item.categoryId,
    diet: item.dietId,
    discountPercent: item.discountPercent,
    popularity: item.popularity,
    price: item.price,
    originalPrice: item.originalPrice,
    rating: item.rating,
    reviewCount: item.reviewCount,
    badges: item.badges || [],
    stockQuantity: item.stockQuantity,
  };
}

export async function fetchProductFilters() {
  return api.get('/products/filters');
}
