import ProductsTable from "@/components/Tables/ProductsTable";

const StoreManagementPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <p>Store Management</p>
      <ProductsTable />
    </div>
  );
};

export default StoreManagementPage;
