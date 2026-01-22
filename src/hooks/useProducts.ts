import { useInfiniteQuery, type InfiniteData } from "@tanstack/react-query";
import type { ProductsResponse, Product, SortOption } from "../types/types";
import { fetchProducts } from "../services/ProductService";



interface Params {
    search: string;
    sort: SortOption;
}

export function useProducts({ search, sort }: Params) {
    return useInfiniteQuery<
        ProductsResponse,
        Error,
        InfiniteData<ProductsResponse>,
        ["products", string],
        number
    >({
        queryKey: ["products", search],
        initialPageParam: 0,

        queryFn: ({ pageParam }) => fetchProducts(search, pageParam),

        getNextPageParam: (lastPage) => {
            const nextSkip = lastPage.skip + lastPage.limit;
            return nextSkip < lastPage.total ? nextSkip : undefined;
        },

        select: (data) => {

            if (!sort) return data;

            const allProducts: Product[] = data.pages.flatMap(
                (page) => page.products
            );

            const sortedProducts = [...allProducts].sort((a, b) => {
                if (sort === "price") return a.price - b.price;
                return a.title.localeCompare(b.title);
            });

            return {
                ...data,
                pages: [
                    {
                        ...data.pages[0],
                        products: sortedProducts,
                    },
                ],
            };
        },

        staleTime: 60_000,
    });
}
