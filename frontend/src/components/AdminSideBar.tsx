import Button from "./Button/Button";
import CategoryIcon from "@icons/category.svg?react";
import ChevronDownIcon from "@icons/chevron-down.svg?react";
import PackageIcon from "@icons/package.svg?react";
import CornerDownRightIcon from "@icons/corner-down-right.svg?react";
import SettingsIcon from "@icons/settings.svg?react";
import UserIcon from "@icons/user.svg?react";
import { useQuery } from "@tanstack/react-query";
import type { UserType } from "@/types/Types";
import { fetchUserById } from "@/queries/users.queries";
import { useAuth } from "@/hooks/useAuth";
import LogoutIcon from "@icons/login.svg?react";
import { Link, NavLink } from "react-router-dom";

const AdminSideBar = () => {
  const { data: userRes } = useAuth();
  const { data: user, isLoading } = useQuery<UserType>({
    ["queryKey"]: ["user", userRes.id],
    queryFn: () => fetchUserById(userRes.id),
  });

  if (isLoading) {
    return (
      <div className="bg-primary-bg h-screen w-60 py-3 px-2 flex flex-col justify-between">
        ...
      </div>
    );
  }

  return (
    <div className="bg-primary-bg h-full left-0 w-60 py-3 px-2 flex flex-col justify-between">
      <div className=" flex flex-col gap-1">
        <Link
          to="/home"
          className="w-full text-white! justify-start flex gap-0.5 items-center"
        >
          <PackageIcon />
          <p>Shopy</p>
        </Link>
        <div className="flex flex-col gap-2 p-4">
          <Button
            style="transparent"
            action={() => {}}
            className="w-full border-none! hover:bg-white/10! text-white! flex justify-between font-light!"
          >
            <div className="flex gap-2 items-center">
              <CategoryIcon />
              <p>Dashboard</p>
            </div>

            <ChevronDownIcon />
          </Button>
          <div className="flex flex-col pl-4 gap-2">
            <NavLink
              to="/dashboard/store-management"
              className={({ isActive }) =>
                `w-full border-none border-l border-l-light-gray gap-2 font-light justify-start flex p-1.5 ${
                  isActive ? "text-white" : "text-gray-400"
                } hover:bg-white/10`
              }
            >
              <CornerDownRightIcon className="w-4 h-4" />
              <p>Store Management</p>
            </NavLink>
            <NavLink
              to="/dashboard/order-management"
              className={({ isActive }) =>
                `w-full border-none border-l border-l-light-gray gap-2 font-light justify-start flex p-1.5 ${
                  isActive ? "text-white" : "text-gray-400"
                } hover:bg-white/10`
              }
            >
              <CornerDownRightIcon className="w-4 h-4" />
              <p>Order Management</p>
            </NavLink>
            <Button
              disabled={true}
              style="transparent"
              action={() => {}}
              className="w-full border-none! border-l border-l-light-gray text-gray-400! 
          gap-2 font-light! justify-start"
            >
              <CornerDownRightIcon className="w-4 h-4" />
              <p>Analytics</p>
            </Button>
          </div>
          <Button
            disabled={true}
            style="transparent"
            action={() => {}}
            className="w-full border-none! text-gray-400! font-light! justify-start gap-2"
          >
            <SettingsIcon />
            <p>Settings</p>
          </Button>
        </div>
      </div>
      {user && (
        <div className="flex items-center justify-between w-full px-1">
          <div className="flex gap-1 items-center">
            <div className="border-2 border-primary text-primary p-2 rounded-full">
              <UserIcon />
            </div>
            <div className="flex flex-col">
              <p className="text-white">
                {user.firstname} {user.lastname}
              </p>
              <p className="text-text-2">{user.email}</p>
            </div>
          </div>

          <Link to="/account">
            <LogoutIcon className="text-text-2" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default AdminSideBar;
