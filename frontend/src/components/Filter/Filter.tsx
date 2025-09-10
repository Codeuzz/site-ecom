import { useState } from "react";
import "./Filter.scss";
import type { FilterSelectedType } from "@customTypes/Types";
import ChevronDown from "@icons/chevron-down.svg?react";

interface FilterProps {
  filterValue: FilterSelectedType;
  handleChange: (filter: FilterSelectedType) => void;
}

const Filter = ({ filterValue, handleChange }: FilterProps) => {
  const [isFilterOpen, setFilterOpen] = useState<boolean>(false);

  const filterLabels: Record<FilterSelectedType, string> = {
    recent: "Recent",
    popular: "Popular",
    "high-to-low": "Price (High to Low)",
    "low-to-high": "Price (Low to High)",
  };
  return (
    <div className="flex flex-col  gap-1 w-full">
      <button
        className="filter flex items-center gap-2 py-2.5 px-2 w-fit "
        onClick={() => setFilterOpen(!isFilterOpen)}
      >
        {filterLabels[filterValue]}
        <ChevronDown className="w-5 h-5" />
      </button>
      <div className="relative">
        {isFilterOpen && (
          <div className="flex flex-col filterOptionContainer w-fit absolute top-0.5">
            {Object.keys(filterLabels).map((key) => {
              const val = key as FilterSelectedType;
              return (
                <button
                  key={val}
                  onClick={() => {
                    handleChange(val);
                    setFilterOpen(false);
                  }}
                  className="filterOption p-2 w-full text-left"
                >
                  {filterLabels[val]}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Filter;
