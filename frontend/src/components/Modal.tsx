import { cn } from "@/utils/common";
import type { ReactNode } from "react";
import Button from "./Button/Button";

interface ModalProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  dark?: boolean;
  onClose: () => void;
}

const Modal = ({
  title,
  subtitle,
  children,
  dark = true,
  onClose,
}: ModalProps) => {
  return (
    <div className="fixed inset-0 flex justify-center z-50 pt-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

      <div
        className={cn(
          "relative w-[500px] h-fit rounded-lg shadow-lg flex flex-col gap-2 translate-y-full",
          dark ? "bg-primary-bg" : "bg-gray-50"
        )}
      >
        <div
          className={cn(
            "flex justify-between items-start p-2 rounded-t-lg",
            dark ? "bg-primary" : "bg-primary-bg"
          )}
        >
          <div className="flex flex-col gap-1 justify-start">
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <Button style="dark" action={onClose} className="text-text-2">
            X
          </Button>
        </div>

        <div className="p-2">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
