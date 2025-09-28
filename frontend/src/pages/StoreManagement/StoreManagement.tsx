import Button from "@/components/Button/Button";
import ProductsTable from "@/components/Tables/ProductsTable";
import SearchIcon from "@icons/search.svg?react";
import PlusIcon from "@icons/plus.svg?react";

const StoreManagementPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col gap-4 p-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-black! text-lg!">Store Management</h3>
        <div className="flex gap-2 items-center">
          <Button action={() => ""} style="purple" className="px-2 py-1.5">
            <PlusIcon className="w-4 h-4 font-semibold" />
            <span className="font-medium">New Product</span>
          </Button>
          <Button action={() => ""} style="transparent" className="p-2">
            <SearchIcon className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <ProductsTable />
    </div>
  );
};

export default StoreManagementPage;
