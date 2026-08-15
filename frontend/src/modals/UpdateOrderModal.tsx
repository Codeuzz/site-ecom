import Modal from "@/components/Modal";
import { fetchOrderById } from "@/queries/orders-queries";
import { useQuery, useQueryClient } from "@tanstack/react-query";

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
    queryKey: ["order", orderId],
    queryFn: () => fetchOrderById(orderId),
  });

  console.log(order);

  if (!open || !order) return null;
  return (
    <Modal onClose={onClose} title={`Edit Order #${order.orderNumber}`}>
      <form></form>
    </Modal>
  );
};

export default UpdateOrderModal;
