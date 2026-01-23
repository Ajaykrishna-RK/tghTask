import { useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import ProductList from "../../components/products/ProductList";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import type { SortOption } from "../../types/types";
import { sortOptions } from "../../constants/data";


export default function ProductPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("");

  const debouncedSearch = useDebounce(search);



  return (
    <div className="min-h-screen  bg-gray-50  p-2">
      <div className="max-w-[1440px] p-3 sm:p-6 mx-auto">
        <h1 className="text-2xl font-bold mb-6">Products</h1>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:w-1/2"
          />


          <Select<SortOption>
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as SortOption)
            }
            options={sortOptions }
          />
        </div>

        <ProductList search={debouncedSearch} sort={sort} />
      </div>
    </div>
  );
}
