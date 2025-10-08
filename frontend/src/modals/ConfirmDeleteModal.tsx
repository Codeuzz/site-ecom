import Button from "@/components/Button/Button";
import { deleteProducts, fetchProducts } from "@/queries/products-queries";
import Modal from "@components/Modal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface ConfirmDeleteModalProps {
  onClose: () => void;
  open: boolean;
  selectedProducts: string[];
  resetSelected: () => void;
}

const ConfirmDeleteModal = ({
  onClose,
  open,
  selectedProducts,
  resetSelected,
}: ConfirmDeleteModalProps) => {
  const queryClient = useQueryClient();
  const { data: products, isLoading } = useQuery({
    queryKey: ["products", selectedProducts],
    queryFn: () => fetchProducts(selectedProducts),
    enabled: selectedProducts.length > 0,
  });

  const deleteProductsMutation = useMutation({
    mutationFn: deleteProducts,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productsWithDetails"] });
      onClose();
      resetSelected();
    },
  });

  const handleDelete = () => {
    if (selectedProducts.length > 0)
      deleteProductsMutation.mutate(selectedProducts);
  };
  if (!open || !products || isLoading) return null;
  return (
    <Modal
      title="Are you sure you want to delete these products ?"
      onClose={onClose}
    >
      <ul className="p-5 max-h-[300px] overflow-y-auto flex flex-col gap-1">
        {products.map((p) => (
          <li
            key={p.id}
            className="capitalize text-black bg-light-gray rounded-sm px-2 py-0.5"
          >
            {p.name}
          </li>
        ))}
      </ul>

      <div className="flex gap-5 items-center justify-end py-5 px-10">
        <Button
          style="white"
          action={onClose}
          className="self-end p-2.5 border border-light-gray"
        >
          Cancel
        </Button>
        <Button style="blue" action={handleDelete} className="self-end p-2.5">
          Confirm
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;
