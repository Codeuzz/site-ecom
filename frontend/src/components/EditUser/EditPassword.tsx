import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type {
  EditPasswordFormType,
  EditPasswordPayload,
} from "@customTypes/edit-password-form-types";
import { editPasswordSchema } from "@schemas/edit-password-schema";
import { useMutation } from "@tanstack/react-query";
import api from "@/api/axios";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import type { UserType } from "@customTypes/Types";

interface EditPasswordProps {
  user: UserType;
}

const EditPassword = ({ user }: EditPasswordProps) => {
  const [serverError, setServerError] = useState<string | null>(null);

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
      },
      onError: (err: any) => {
        setServerError(err.response.data.message);
      },
    });
  };

  return (
    <div className="p-2 flex flex-col gap-8 max-w-[500px] sm:w-[500px] items-start justify-between justify-self-center mt-5">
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

          <input
            type="password"
            placeholder="New Password"
            autoComplete="new-password"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm bg-primary-bg"
            {...register("password")}
          />
        </div>

        <div className="flex flex-col">
          <FieldErrorMessage error={errors.confirmPassword} />

          <input
            type="text"
            placeholder="Confirm New Password"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm bg-primary-bg"
            autoComplete="new-password"
            {...register("confirmPassword")}
          />
        </div>

        <button
          type="submit"
          className="py-2 text-text bg-primary rounded-lg"
          disabled={isPending}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default EditPassword;
