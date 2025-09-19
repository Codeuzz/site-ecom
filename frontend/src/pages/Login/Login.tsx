import "./Login.scss";
import { useState } from "react";
import EyeIcon from "@icons/eye.svg?react";
import EyeOffIcon from "@icons/eye-off.svg?react";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  return (
    <div className="bg-primary-bg p-8 flex flex-col items-center gap-8 w-72 md:w-1/3 my-8 justify-self-center border border-line rounded-lg">
      <h2>Sign in</h2>
      <form className="flex flex-col justify-center gap-4 w-full">
        <input
          type="text"
          placeholder="Email"
          className="border border-line px-4 py-2 rounded-lg"
        />
        <div className="border border-line  rounded-lg relative">
          <input
            type="text"
            placeholder="Password"
            className="w-full px-4 py-2"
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

        <button className="py-4 text-text bg-primary rounded-xl">Submit</button>
      </form>
    </div>
  );
};

export default LoginPage;
