import Modal from "@/components/Modal";
import { fetchOrderById } from "@/queries/orders-queries";
import { useQuery } from "@tanstack/react-query";

interface UpdateOrderModalProps {
  orderId: string;
  onClose: () => void;
  open: boolean;
}

const UpdateOrderModal = ({
  orderId,
  onClose,
  open,
}: UpdateOrderModalProps) => {
  const { data: order } = useQuery({
    queryKey: ["order"],
    queryFn: () => fetchOrderById(orderId),
  });

  console.log(order);

  if (!open) return null;
  return (
    <Modal onClose={onClose} title="Update Order">
      <form></form>
    </Modal>
  );
};

export default UpdateOrderModal;
