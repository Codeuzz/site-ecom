import Modal from "@components/Modal";

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
}
const AddProductModal = ({ open, onClose }: AddProductModalProps) => {
  if (!open) return null;
  return (
    <Modal title="New Product" onClose={onClose}>
      <form>
        <p className="text-white">hello</p>
        <input type="text" placeholder="yo" />
      </form>
    </Modal>
  );
};

export default AddProductModal;
