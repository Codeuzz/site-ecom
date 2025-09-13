import type { ReactNode } from "react";
import "./Button.scss";
import { cn } from "@/utils/common";

interface ButtonProps {
  action: () => void;
  children: ReactNode;
  className?: string;
  style: "white" | "dark" | "transparent";
}

const Button = ({ children, action, className, style }: ButtonProps) => {
  return (
    <button
      className={cn(`rounded-lg px-4 py-2 button btn-${style}`, className)}
      onClick={action}
    >
      <span>{children}</span>
    </button>
  );
};

export default Button;
