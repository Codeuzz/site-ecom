import { useState } from "react";
import EyeIcon from "@icons/eye.svg?react";
import EyeOffIcon from "@icons/eye-off.svg?react";
import { registerSchema } from "@/schemas/register-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { RegisterFormType } from "@/types/forms/register-form-types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/api/axios";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: RegisterFormType) =>
      api.post("/auth/register", data, { withCredentials: true }),
  });

  const { mutate, isPending } = mutation;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormType) => {
    mutate(data, {
      onSuccess: (res) => {
        console.log("Logged in!", res.data);
        setServerError(null);
        queryClient.invalidateQueries({ queryKey: ["auth"] });
        navigate("/home");
      },
      onError: (err: any) => {
        setServerError(err.response.data.message);
      },
    });
  };

  return (
    <div className="flex flex-col p-8 min-h-screen items-center">
      <div className="bg-primary-bg p-8 flex flex-col gap-8 max-w-[500px] items-center justify-between justify-self-center border border-line rounded-lg">
        <h2>Create a new account</h2>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 w-full text-text-2"
        >
          <input
            type="text"
            placeholder="First name"
            autoComplete="given-name"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm"
            {...register("firstname")}
          />

          <input
            type="text"
            placeholder="Last name"
            autoComplete="family-name"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm"
            {...register("lastname")}
          />

          <FieldErrorMessage error={serverError} />
          <input
            type="text"
            placeholder="Email"
            autoComplete="off"
            className="border border-line p-3.5 rounded-lg placeholder-text-2 text-sm"
            {...register("email")}
          />

          <div className="flex flex-col">
            <FieldErrorMessage error={errors.password} />
            <div className="border border-line rounded-lg relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full p-3.5 placeholder-text-2 text-sm"
                autoComplete="new-password"
                {...register("password")}
              />

              {showPassword ? (
                <EyeOffIcon
                  className="absolute right-2 top-3 cursor-pointer text-text-2"
                  onClick={() => setShowPassword(false)}
                  aria-label="Hide password"
                />
              ) : (
                <EyeIcon
                  className="absolute right-2 top-3 cursor-pointer text-text-2"
                  onClick={() => setShowPassword(true)}
                  aria-label="Show password"
                />
              )}
            </div>
          </div>

          <button
            type="submit"
            className="py-3 text-text bg-primary rounded-xl justify-self-end"
            disabled={isPending}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
