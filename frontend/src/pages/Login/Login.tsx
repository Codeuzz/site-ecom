import "./Login.scss";
import { useState } from "react";
import EyeIcon from "@icons/eye.svg?react";
import EyeOffIcon from "@icons/eye-off.svg?react";
import { loginSchema } from "@/schemas/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { LoginFormType } from "@/types/login-form-types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/api/axios";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: LoginFormType) =>
      api.post("/auth/login", data, { withCredentials: true }),
  });

  const { mutate, isPending } = mutation;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormType) => {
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
    <div className="bg-primary-bg p-8 flex flex-col items-center gap-8 w-72 md:w-1/3 my-8 justify-self-center border border-line rounded-lg">
      <h2>Sign in</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="login flex flex-col justify-center gap-4 w-full"
      >
        <div className="flex flex-col">
          <FieldErrorMessage error={serverError} />

          <input
            type="text"
            placeholder="Email"
            className="border border-line px-4 py-2 rounded-lg"
            {...register("email")}
          />
        </div>

        <div className="flex flex-col">
          <FieldErrorMessage error={errors.password} />

          <div className="border border-line rounded-lg relative ">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-2"
              {...register("password")}
            />

            {showPassword ? (
              <EyeOffIcon
                className="absolute right-2 top-2 cursor-pointer text-text-2"
                onClick={() => setShowPassword(false)}
                aria-label="Hide password"
              />
            ) : (
              <EyeIcon
                className="absolute right-2 top-2 cursor-pointer text-text-2"
                onClick={() => setShowPassword(true)}
                aria-label="Show password"
              />
            )}
          </div>
        </div>

        <button
          type="submit"
          className="py-2 text-text bg-primary rounded-xl"
          disabled={isPending}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
