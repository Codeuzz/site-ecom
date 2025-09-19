import type { FieldError } from "react-hook-form";

type ErrorMessageProps = {
  error?: FieldError | string | null;
};

const FieldErrorMessage = ({ error }: ErrorMessageProps) => {
  if (!error) return null;
  const message = typeof error === "string" ? error : error.message;
  return <span className="text-red-500 text-sm mt-1">{message}</span>;
};

export default FieldErrorMessage;
