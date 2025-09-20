import { NavLink } from "react-router-dom";
import Button from "../Button/Button";
import Search from "../Search/Search";
import "./Navbar.scss";
import BrandIcon from "@icons/s.svg?react";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import CartIcon from "@icons/cart.svg?react";
import { useAuth } from "@hooks/useAuth";
import { useLogout } from "@hooks/useLogout";
import UserIcon from "@icons/user.svg?react";

import { useNavigate } from "react-router-dom";
import { cn } from "@/utils/common";

const Navbar = () => {
  const navigate = useNavigate();
  const { data: user, isLoading } = useAuth();
  const logoutMutation = useLogout();

  return (
    <div className=" flex justify-between py-2.5 px-12 items-center gap-2 w-full navbar">
      <NavLink to="/home">
        <BrandIcon className="w-12 h-12" />
      </NavLink>
      <div className="flex gap-4">
        <nav className="flex gap-2 items-center">
          <NavLink
            to="/devices"
            className={({ isActive }) => cn(isActive && "bg-line", "nav-link")}
          >
            <DeviceIcon />
            <span>Devices</span>
          </NavLink>
          <NavLink
            to="/apparels"
            className={({ isActive }) => cn(isActive && "bg-line", "nav-link")}
          >
            <ApparelIcon />
            <span>Apparels</span>
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => cn(isActive && "bg-line", "nav-link")}
          >
            <CubeIcon />
            <span>Products</span>
          </NavLink>
        </nav>
        <Search selected="all" />
      </div>

      {user ? (
        <Button
          style="white"
          disabled={isLoading || logoutMutation.isPending}
          className="p-3"
          action={() => {
            user ? logoutMutation.mutate() : navigate("/sign-in");
          }}
        >
          <UserIcon className="w-6 h-6" />
        </Button>
      ) : (
        <Button
          style="white"
          className="p-3"
          action={() => console.log("open cart")}
        >
          <CartIcon />
        </Button>
      )}
    </div>
  );
};

export default Navbar;
