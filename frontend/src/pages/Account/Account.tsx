import Button from "@components/Button/Button";
import UserIcon from "@icons/user.svg?react";
import { useLogout } from "@/hooks/useLogout";
import { useNavigate } from "react-router-dom";
import EditDetails from "@/components/EditUser/EditDetails";
import { useQuery } from "@tanstack/react-query";
import api from "@/api/axios";
import { useAuth } from "@/hooks/useAuth";
import type { UserType } from "@/types/Types";
import EditPassword from "@/components/EditUser/EditPassword";

const AccountPage = () => {
  const logoutMutation = useLogout();
  const navigate = useNavigate();
  const { data: userRes } = useAuth();

  const { data: user } = useQuery<UserType>({
    queryKey: ["user", userRes],
    queryFn: () =>
      api
        .get(`/users/${userRes.id}`, { withCredentials: true })
        .then((res) => res.data.data),
    enabled: !!userRes?.id,
  });
  const logOut = () => {
    logoutMutation.mutate();
    navigate("/sign-in");
  };

  if (!user) return <h3>Loading...</h3>;
  return (
    <div className="flex flex-col w-full gap-5 max-w-[500px] justify-self-center p-8 items-center min-h-screen">
      <div className="flex flex-col items-center gap-4 sm:flex-row justify-between bg-primary-bg border border-line rounded-xl p-4 w-full">
        <div className="flex flex-col gap-1 items-center sm:items-start w-full sm:w-fit">
          <div className="border-2 border-primary text-primary p-2 rounded-full">
            <UserIcon />
          </div>
          <span className="text-white font-semibold ">{user.firstname}</span>
          <span className="text-text-2 text-sm">{user.email}</span>
        </div>
        <div className="flex flex-col gap-2 w-full sm:w-fit">
          <Button
            style="white"
            action={() => navigate("/dashboard/store-management")}
          >
            Manage store
          </Button>
          <Button style="purple" action={logOut}>
            Sign out
          </Button>
        </div>
      </div>

      <EditDetails user={user} />
      <EditPassword user={user} />
    </div>
  );
};

export default AccountPage;
