import type { SelectOption } from "../components/ui/Select";
import type { SortOption } from "../types/types";

 export  const sortOptions: SelectOption<SortOption>[] = [
    { label: "Sort By", value: "" },
    { label: "Price", value: "price" },
    { label: "Name", value: "name" },
  ];