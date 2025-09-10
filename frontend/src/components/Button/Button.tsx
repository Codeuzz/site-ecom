import type { ReactNode } from "react";
import "./Button.scss";

interface ButtonProps {
  action: () => void;
  children: ReactNode;
}

const Button = ({ children, action }: ButtonProps) => {
  return (
    <button className="bg-white rounded-lg px-4 py-2" onClick={action}>
      <span>{children}</span>
    </button>
  );
};

export default Button;
