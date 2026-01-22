import type { SelectHTMLAttributes } from "react";

export type SelectOption<T extends string> = {
  label: string;
  value: T;
};

type SelectProps<T extends string> =
  SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    options: SelectOption<T>[];
  };

export default function Select<T extends string>({
  label,
  options,
  className = "",
  ...props
}: SelectProps<T>) {
  return (
    <div className="flex flex-col gap-1 w-full sm:w-40">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <select
        {...props}
        className={`border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${className}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
