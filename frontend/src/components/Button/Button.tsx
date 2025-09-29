import type { ReactNode } from "react";
import "./Button.scss";
import { cn } from "@/utils/common";

interface ButtonProps {
  action: () => void;
  children: ReactNode;
  className?: string;
  style: "white" | "dark" | "transparent" | "purple" | "light";
  disabled?: boolean;
}

const Button = ({
  children,
  action,
  className,
  style,
  disabled = false,
}: ButtonProps) => {
  return (
    <button
      className={cn(`rounded-lg px-2.5 py-1.5 button btn-${style}`, className)}
      disabled={disabled}
      onClick={action}
    >
      <span className="flex items-center justify-center gap-0.5">
        {children}
      </span>
    </button>
  );
};

export default Button;
