import Button from "@/components/Button/Button";
import { fetchCategories } from "@/queries/categories-queries";
import Modal from "@components/Modal";
import { useQuery } from "@tanstack/react-query";

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
}
const AddProductModal = ({ open, onClose }: AddProductModalProps) => {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  if (!open || isLoading || !categories) return null;
  return (
    <Modal title="Add New Product" onClose={onClose}>
      <form className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col">
            <span className="font-medium text-sm">Name</span>{" "}
            <input
              type="text"
              className="border border-line-2 rounded-lg focus:outline-none p-1"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-medium text-sm">Price</span>{" "}
            <input
              type="text"
              className="border border-line-2 rounded-lg focus:outline-none p-1"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-medium text-sm">Category</span>{" "}
            <select className="border border-line-2 rounded-lg focus:outline-none p-1 capitalize">
              {categories.map((cat) => (
                <option value={cat.id} key={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <Button
          submit
          style="blue"
          action={() => ""}
          className="self-end p-2.5"
        >
          Submit
        </Button>
      </form>
    </Modal>
  );
};

export default AddProductModal;
