import type { ReactNode } from "react";
import "./Button.scss";
import { cn } from "@/utils/common";

interface ButtonProps {
  action: () => void;
  children: ReactNode;
  className?: string;
  style: "white" | "dark" | "transparent" | "purple" | "light" | "blue";
  disabled?: boolean;
  submit?: boolean;
}

const Button = ({
  children,
  action,
  className,
  style,
  disabled = false,
  submit = false,
}: ButtonProps) => {
  return (
    <button
      type={submit ? "submit" : "button"}
      className={cn(
        `rounded-lg px-2.5 py-1.5 flex items-center justify-center gap-0.5 button btn-${style}`,
        disabled && "hover:cursor-not-allowed!",
        className
      )}
      disabled={disabled}
      onClick={action}
    >
      {children}
    </button>
  );
};

export default Button;
