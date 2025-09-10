import type { ReactNode } from "react";
import "./Button.scss";
import { cn } from "@/utils/common";

interface ButtonProps {
  action: () => void;
  children: ReactNode;
  className?: string;
}

const Button = ({ children, action, className }: ButtonProps) => {
  return (
    <button
      className={cn("bg-white rounded-lg px-4 py-2 button", className)}
      onClick={action}
    >
      <span>{children}</span>
    </button>
  );
};

export default Button;
