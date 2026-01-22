import { useEffect, useRef } from "react";

import ProductCard from "./ProductCard";
import { useProducts } from "../../hooks/useProducts";

interface Props {
  search: string;
  sort: "" | "price" | "name";
}

export default function ProductList({ search, sort }: Props) {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProducts({ search, sort });

  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!observerRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        fetchNextPage();
      }
    });

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  if (isLoading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load products
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data?.pages.flatMap((page) =>
          page.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>

      <div ref={observerRef} className="h-10 flex justify-center items-center">
        {isFetchingNextPage && <p>Loading more...</p>}
      </div>
    </>
  );
}
