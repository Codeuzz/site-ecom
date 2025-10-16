import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { EditDetailsFormType } from "@/types/forms/edit-details-form-types";
import { editDetailsSchema } from "@schemas/edit-details-schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/api/axios";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import type { UserType } from "@/types/Types";

interface EditDetailsProps {
  user: UserType;
}

const EditDetails = ({ user }: EditDetailsProps) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: EditDetailsFormType) =>
      api.patch(`/users/${user.id}`, data, { withCredentials: true }),
  });

  const { mutate, isPending } = mutation;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditDetailsFormType>({
    resolver: zodResolver(editDetailsSchema),
  });

  const onSubmit = (data: EditDetailsFormType) => {
    mutate(data, {
      onSuccess: (res) => {
        console.log("User was modified", res.data);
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
    <div className="py-2 px-8 flex flex-col gap-8 w-full items-start justify-between justify-self-center">
      <h3>Edit your Details</h3>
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
            {...register("email")}
          />
        </div>

        <div className="flex flex-col">
          <FieldErrorMessage error={errors.firstname} />

          <input
            type="text"
            placeholder="First Name"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm bg-primary-bg"
            {...register("firstname")}
          />
        </div>

        <div className="flex flex-col">
          <FieldErrorMessage error={errors.lastname} />

          <input
            type="text"
            placeholder="Last Name"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm bg-primary-bg"
            {...register("lastname")}
          />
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

export default EditDetails;
