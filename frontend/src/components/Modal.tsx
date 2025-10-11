import type { ReactNode } from "react";
import Button from "./Button/Button";
import { cn } from "@/utils/common";
import CrossIcon from "@icons/cross.svg?react";

interface ModalProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}

const Modal = ({
  title,
  subtitle,
  children,
  onClose,
  className,
}: ModalProps) => {
  return (
    <div className="fixed inset-0 flex justify-center z-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

      <div
        className={cn(
          "relative w-[600px] h-fit rounded-lg shadow-lg flex flex-col gap-2 translate-y-full bg-gray-50",
          className
        )}
      >
        <div className="flex justify-between items-start p-4 rounded-t-lg bg-new-blue">
          <div className="flex flex-col gap-3 justify-start text-white">
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <Button style="white" action={onClose} className="text-text-2 p-1">
            <CrossIcon />
          </Button>
        </div>

        <div className="pt-2 px-4 pb-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
