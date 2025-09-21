import { useState } from "react";
import type { SearchSelectedType } from "../../types/Types";
import "./Search.scss";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import ClipboardIcon from "@icons/clipboard.svg?react";
import { cn } from "@/utils/common";
import { useNavigate } from "react-router-dom";

interface SearchProps {
  selected?: SearchSelectedType;
  className?: string;
}

const Search = ({ selected = "all", className }: SearchProps) => {
  const [currentSelect, setCurrentSelect] =
    useState<SearchSelectedType>(selected);
  const navigate = useNavigate();

  const labels: Record<SearchSelectedType, string> = {
    all: "All assets",
    apparels: "Apparels",
    products: "Products",
    devices: "Devices",
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentSelect(e.target.value as SearchSelectedType);
    if (
      e.target.value === "apparels" ||
      e.target.value === "devices" ||
      e.target.value === "products"
    ) {
      navigate(`/${e.target.value}`);
    }
  };

  const icons: Record<
    SearchSelectedType,
    React.FC<React.SVGProps<SVGSVGElement>>
  > = {
    all: ClipboardIcon,
    apparels: ApparelIcon,
    products: CubeIcon,
    devices: DeviceIcon,
  };

  const IconComponent = currentSelect ? icons[currentSelect] : null;
  return (
    <div className="search w-full flex-col-reverse sm:flex-row items-center">
      <div className={cn(className, "flex items-center")}>
        {IconComponent && <IconComponent />}
        <select value={currentSelect} onChange={handleChange}>
          {(Object.keys(labels) as SearchSelectedType[]).map((key) => (
            <option key={key} value={key}>
              {labels[key]}
            </option>
          ))}
        </select>
      </div>
      <input
        type="text"
        className="py-4 sm:py-1 text-center sm:text-left sm:border-0 border-b border-b-primary "
        placeholder={`Search ${labels[currentSelect]}`}
      />{" "}
    </div>
  );
};

export default Search;
