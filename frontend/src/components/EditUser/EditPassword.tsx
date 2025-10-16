import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type {
  EditPasswordFormType,
  EditPasswordPayload,
} from "@/types/forms/edit-password-form-types";
import { editPasswordSchema } from "@schemas/edit-password-schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/api/axios";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import type { UserType } from "@customTypes/Types";
import EyeIcon from "@icons/eye.svg?react";
import EyeOffIcon from "@icons/eye-off.svg?react";

interface EditPasswordProps {
  user: UserType;
}

const EditPassword = ({ user }: EditPasswordProps) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: EditPasswordPayload) =>
      api.patch(`/users/password/${user.id}`, data, { withCredentials: true }),
  });

  const { mutate, isPending } = mutation;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditPasswordFormType>({
    resolver: zodResolver(editPasswordSchema),
  });

  const onSubmit = (data: EditPasswordFormType) => {
    const { confirmPassword, email, ...payload } = data;
    mutate(payload, {
      onSuccess: (res) => {
        console.log("Password was modified", res.data);
        setServerError(null);
        reset();
        queryClient.invalidateQueries({ queryKey: ["user"] });
      },
      onError: (err: any) => {
        setServerError(err.response.data.message);
      },
    });
  };

  return (
    <div className="py-2 px-8 flex flex-col gap-8 w-full items-start justify-between justify-self-center mt-5">
      <h3>Change Password</h3>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 w-full text-text-2"
      >
        <div className="flex flex-col">
          <FieldErrorMessage error={serverError} />

          <input
            type="text"
            placeholder="Email"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm bg-primary-bg"
            autoComplete="off"
            {...register("email")}
          />
        </div>

        <div className="flex flex-col">
          <FieldErrorMessage error={errors.password} />
          <div className="border border-line rounded-lg relative bg-primary-bg">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="New Password"
              autoComplete="new-password"
              className=" p-3.5 placeholder-text-2 text-sm w-full rounded-lg"
              {...register("password")}
            />
            {showNewPassword ? (
              <EyeOffIcon
                className="absolute right-2 top-3 cursor-pointer text-text-2"
                onClick={() => setShowNewPassword(false)}
                aria-label="Hide password"
              />
            ) : (
              <EyeIcon
                className="absolute right-2 top-3 cursor-pointer text-text-2"
                onClick={() => setShowNewPassword(true)}
                aria-label="Show password"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <FieldErrorMessage error={errors.password} />
          <div className="border border-line rounded-lg relative bg-primary-bg">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm New Password"
              className="p-3.5 placeholder-text-2 text-sm w-full rounded-lg"
              autoComplete="new-password"
              {...register("confirmPassword")}
            />
            {showConfirmPassword ? (
              <EyeOffIcon
                className="absolute right-2 top-3 cursor-pointer text-text-2"
                onClick={() => setShowConfirmPassword(false)}
                aria-label="Hide password"
              />
            ) : (
              <EyeIcon
                className="absolute right-2 top-3 cursor-pointer text-text-2"
                onClick={() => setShowConfirmPassword(true)}
                aria-label="Show password"
              />
            )}
          </div>
        </div>

        <button
          type="submit"
          className="py-2 text-black bg-primary rounded-lg"
          disabled={isPending}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default EditPassword;
