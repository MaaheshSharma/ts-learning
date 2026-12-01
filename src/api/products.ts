import type { ApiProduct, ProductDetail, ProductsResponse } from "../types/product";
import { isHttpUrl, isRecord } from "../utils/validation";

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isApiProduct(value: unknown): value is ApiProduct {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    Number.isInteger(value.id) &&
    value.id > 0 &&
    typeof value.title === "string" &&
    value.title.trim().length > 0 &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    typeof value.category === "string" &&
    value.category.trim().length > 0 &&
    isHttpUrl(value.thumbnail)
  );
}

function isValidProductsArray(value: unknown): value is ApiProduct[] {
  if (!Array.isArray(value)) {
    return false;
  }

  const products: unknown[] = value;
  const seenIds = new Set<number>();

  for (const product of products) {
    if (!isApiProduct(product) || seenIds.has(product.id)) {
      return false;
    }

    seenIds.add(product.id);
  }

  return true;
}

function isProductsResponse(value: unknown): value is ProductsResponse {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isValidProductsArray(value.products) &&
    isNonNegativeInteger(value.total) &&
    isNonNegativeInteger(value.skip) &&
    isNonNegativeInteger(value.limit) &&
    value.products.length <= value.limit
  );
}

export async function getProducts(signal: AbortSignal): Promise<ApiProduct[]> {
  const response = await fetch("https://dummyjson.com/products?limit=12", {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isProductsResponse(data)) {
    throw new Error("The server returned an invalid products response.");
  }

  return data.products;
}

function isProductDetail(value: unknown): value is ProductDetail {
  if (!isApiProduct(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const hasValidDescription =
    record.description === undefined || typeof record.description === "string";
  const hasValidRating =
    record.rating === undefined ||
    (typeof record.rating === "number" && Number.isFinite(record.rating));
  const hasValidStock =
    record.stock === undefined ||
    (typeof record.stock === "number" &&
      Number.isInteger(record.stock) &&
      record.stock >= 0);

  return hasValidDescription && hasValidRating && hasValidStock;
}

/** Fetches and validates a single product detail record by id. */
export async function getProductById(
  id: string,
  signal: AbortSignal,
): Promise<ProductDetail> {
  const encodedId = encodeURIComponent(id.trim());
  if (!encodedId) {
    throw new Error("Product not found");
  }

  const response = await fetch(`https://dummyjson.com/products/${encodedId}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Product not found");
  }

  const data: unknown = await response.json();

  if (!isProductDetail(data)) {
    throw new Error("The server returned an invalid product response.");
  }

  return data;
}
