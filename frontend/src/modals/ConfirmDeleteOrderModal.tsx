import Button from "@/components/Button/Button";
import { deleteOrders, fetchOrders } from "@/queries/orders-queries";
import { cn } from "@/utils/common";
import Modal from "@components/Modal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface ConfirmDeleteOrdersModalProps {
  onClose: () => void;
  open: boolean;
  selectedOrders: string[];
  resetSelected: () => void;
}

const ConfirmDeleteOrdersModal = ({
  onClose,
  open,
  selectedOrders,
  resetSelected,
}: ConfirmDeleteOrdersModalProps) => {
  const queryClient = useQueryClient();
  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", selectedOrders],
    queryFn: () => fetchOrders(selectedOrders),
    enabled: selectedOrders.length > 0,
  });

  const deleteProductsMutation = useMutation({
    mutationFn: deleteOrders,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      onClose();
      resetSelected();
    },
  });

  const handleDelete = () => {
    if (selectedOrders.length > 0)
      deleteProductsMutation.mutate(selectedOrders);
  };
  if (!open || !orders || isLoading) return null;
  return (
    <Modal
      title="Are you sure you want to delete these orders ?"
      onClose={onClose}
    >
      <ul className="p-5 max-h-[300px] overflow-y-auto flex flex-col gap-1">
        {orders.map((o) => (
          <li
            key={o.id}
            className="text-black bg-light-gray rounded-sm px-2 py-0.5 flex gap-1.5"
          >
            <span className="font-semibold">{o.guestKey.split("-")[0]}</span>
            <span>from</span>
            <span className="font-semibold">{o.email}</span>
            <span>| Status : </span>

            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-center font-normal",
                {
                  "bg-yellow-100 text-yellow-800": o.status === "pending",
                  "bg-blue-100 text-blue-800": o.status === "paid",
                  "bg-purple-100 text-purple-800": o.status === "shipped",
                  "bg-green-100 text-green-800": o.status === "completed",
                  "bg-red-100 text-red-800": o.status === "cancelled",
                }
              )}
            >
              {o.status}
            </span>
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

export default ConfirmDeleteOrdersModal;
