import Button from "@components/Button/Button";
import UserIcon from "@icons/user.svg?react";
import { useLogout } from "@/hooks/useLogout";
import { useNavigate } from "react-router-dom";
import EditDetails from "@/components/EditUser/EditDetails";

const AccountPage = () => {
  const logoutMutation = useLogout();
  const navigate = useNavigate();

  const logOut = () => {
    logoutMutation.mutate();
    navigate("/sign-in");
  };
  return (
    <div className="flex flex-col gap-5 min-w-1/2 justify-self-center mt-4 items-center">
      <div className="flex flex-col items-center gap-4 sm:flex-row justify-between bg-primary-bg border border-line rounded-xl p-4 w-full">
        <div className="flex flex-col gap-1 items-center sm:items-start w-full sm:w-fit">
          <div className="border-2 border-primary text-primary p-2 rounded-full">
            <UserIcon />
          </div>
          <span className="text-white font-semibold ">Firstname</span>
          <span className="text-text-2 text-sm">email</span>
        </div>
        <div className="flex flex-col gap-2 w-full sm:w-fit">
          <Button style="white" action={() => navigate("/store-management")}>
            Manage store
          </Button>
          <Button style="purple" action={logOut}>
            Sign out
          </Button>
        </div>
      </div>

      <EditDetails />
    </div>
  );
};

export default AccountPage;
