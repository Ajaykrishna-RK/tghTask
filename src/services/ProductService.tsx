import { api } from "../api/api";
import type { ProductsResponse } from "../types/types";

const LIMIT = 12;


export async function fetchProducts(
  search: string,
  skip: number
): Promise<ProductsResponse> {
  try {
    const url = search
      ? `/products/search?q=${search}&limit=${LIMIT}&skip=${skip}`
      : `/products?limit=${LIMIT}&skip=${skip}`;

    const { data } = await api.get<ProductsResponse>(url);
    return data;
  } catch (error) {

    console.error("Failed to fetch products", error);

    throw error;
  }
}

