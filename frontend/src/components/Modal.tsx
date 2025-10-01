import type { ReactNode } from "react";
import Button from "./Button/Button";

interface ModalProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  onClose: () => void;
}

const Modal = ({ title, subtitle, children, onClose }: ModalProps) => {
  return (
    <div className="fixed inset-0 flex justify-center z-50 pt-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

      <div className="relative w-[500px] h-fit rounded-lg shadow-lg flex flex-col gap-2 translate-y-full bg-gray-50">
        <div className="flex justify-between items-start p-2 rounded-t-lg bg-new-blue">
          <div className="flex flex-col gap-1 justify-start">
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <Button style="white" action={onClose} className="text-text-2">
            X
          </Button>
        </div>

        <div className="pt-2 px-4 pb-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
