import type { Categories } from "../../types/Types";
import "./Search.scss";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import ClipboardIcon from "@icons/clipboard.svg?react";
import { cn } from "@/utils/common";
import { useNavigate } from "react-router-dom";
import { useCategoryContext } from "@/context/CategoryContext";
import { useProductsContext } from "@/context/ProductsContext";

interface SearchProps {
  className?: string;
}

const Search = ({ className }: SearchProps) => {
  const navigate = useNavigate();
  const { currentCategory, setCurrentCategory } = useCategoryContext();
  const { searchTerm, setSearchTerm } = useProductsContext();

  const labels: Record<Categories, string> = {
    all: "All assets",
    apparels: "Apparels",
    products: "Products",
    devices: "Devices",
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as Categories;
    navigate(`/store/${value}`);
    setCurrentCategory(value);
  };

  const icons: Record<Categories, React.FC<React.SVGProps<SVGSVGElement>>> = {
    all: ClipboardIcon,
    apparels: ApparelIcon,
    products: CubeIcon,
    devices: DeviceIcon,
  };

  const IconComponent = currentCategory ? icons[currentCategory] : null;
  return (
    <div className="search w-full flex-col-reverse sm:flex-row items-center">
      <div className={cn(className, "flex items-center")}>
        {IconComponent && <IconComponent />}
        <select
          className="category"
          value={currentCategory}
          onChange={handleChange}
        >
          {(Object.keys(labels) as Categories[]).map((key) => (
            <option key={key} value={key}>
              {labels[key]}
            </option>
          ))}
        </select>
      </div>
      <input
        type="text"
        className="py-4 sm:py-1 text-center sm:text-left sm:border-0 border-b border-b-primary "
        placeholder={`Search ${labels[currentCategory]}`}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />{" "}
    </div>
  );
};

export default Search;
