import type { FieldError } from "react-hook-form";

type ErrorMessageProps = {
  error?: FieldError;
};

const FieldErrorMessage = ({ error }: ErrorMessageProps) => {
  if (!error) return null;
  return <span className="text-red-500 text-sm mt-1">{error.message}</span>;
};

export default FieldErrorMessage;
