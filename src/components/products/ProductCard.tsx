import type { Product } from "../../types/types";


interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="rounded-lg border-gray-200 border  bg-white shadow-sm hover:shadow-md transition">
      <img
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
        className="h-44 w-full object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{product.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>
        <p className="mt-2 font-bold text-indigo-600">
          ₹{product.price}
        </p>
      </div>
    </div>
  );
}
