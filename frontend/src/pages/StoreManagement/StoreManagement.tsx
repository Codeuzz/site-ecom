import Button from "@/components/Button/Button";
import ProductsTable from "@/components/Tables/ProductsTable";
import SearchIcon from "@icons/search.svg?react";
import PlusIcon from "@icons/plus.svg?react";
import SortIcon from "@icons/sort.svg?react";
import AdminSideBar from "@/components/AdminSideBar";

const StoreManagementPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex gap-2">
      <AdminSideBar />
      <div className="flex flex-col gap-4 p-4 flex-1">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-black! text-lg!">
            Store Management
          </h3>
          <div className="flex gap-2 items-center">
            <Button action={() => ""} style="purple">
              <PlusIcon className="w-4 h-4 font-semibold" />
              <span className="font-medium">New Product</span>
            </Button>
            <Button
              action={() => ""}
              style="transparent"
              className="p-2 border-light-gray!"
            >
              <SearchIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="border border-gray-200 rounded-2xl shadow-md">
          <div className="p-4 flex justify-between">
            <div className="flex items-center gap-2 bg-light-gray px-2 py-1 rounded-xl">
              <SearchIcon className="w-4.5 h-4.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search anything"
                className="focus:outline-0"
              />
            </div>
            <div>
              <Button style="light" action={() => "Sort"}>
                <span>Sort</span>
                <SortIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <ProductsTable />
        </div>
      </div>
    </div>
  );
};

export default StoreManagementPage;
