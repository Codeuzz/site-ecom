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
    queryKey: ["products"],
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
      <ul className="p-5 max-h-[300px] overflow-y-auto border-2 border-new-blue rounded-lg">
        {products.map((p) => (
          <li key={p.id} className="capitalize text-black">
            {p.name}
          </li>
        ))}
      </ul>

      <div className="flex gap-5 items-center justify-center p-10">
        <Button style="purple" action={handleDelete} className="self-end p-2.5">
          Yes
        </Button>
        <Button style="purple" action={onClose} className="self-end p-2.5">
          No
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;
