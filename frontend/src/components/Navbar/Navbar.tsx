import { NavLink, useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import Search from "../Search/Search";
import "./Navbar.scss";
import BrandIcon from "@icons/s.svg?react";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import ShoppingBagIcon from "@icons/shopping-bag.svg?react";
import { useAuth } from "@hooks/useAuth";
import { useLogout } from "@hooks/useLogout";
import UserIcon from "@icons/user.svg?react";
import CrossIcon from "@icons/cross.svg?react";
import { cn } from "@/utils/common";
import { useCategoryContext } from "@/context/CategoryContext";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const { data: user, isLoading } = useAuth();
  const logoutMutation = useLogout();
  const { setCurrentCategory } = useCategoryContext();
  const [isCartOpen, setCartOpen] = useState<boolean>(false);

  return (
    <>
      <div className=" flex justify-between py-2.5 px-12 items-center gap-2 w-full navbar">
        <NavLink to="/home">
          <BrandIcon className="w-12 h-12" />
        </NavLink>
        <div className="flex gap-4">
          <nav className="flex gap-2 items-center">
            <NavLink
              to="store/devices"
              onClick={() => setCurrentCategory("devices")}
              className={({ isActive }) =>
                cn(isActive && "bg-line", "nav-link")
              }
            >
              <DeviceIcon />
              <span>Devices</span>
            </NavLink>
            <NavLink
              to="store/apparels"
              onClick={() => setCurrentCategory("apparels")}
              className={({ isActive }) =>
                cn(isActive && "bg-line", "nav-link")
              }
            >
              <ApparelIcon />
              <span>Apparels</span>
            </NavLink>
            <NavLink
              to="store/products"
              onClick={() => setCurrentCategory("products")}
              className={({ isActive }) =>
                cn(isActive && "bg-line", "nav-link")
              }
            >
              <CubeIcon />
              <span>Products</span>
            </NavLink>
          </nav>
          <Search />
        </div>
        {user ? (
          <Button
            style="purple"
            disabled={isLoading || logoutMutation.isPending}
            className="p-2"
            action={() => navigate("/account")}
          >
            <UserIcon className="w-6 h-6" />
          </Button>
        ) : (
          <Button
            style="purple"
            className="p-2 rounded-lg relative"
            action={() => setCartOpen(true)}
          >
            <ShoppingBagIcon />
            <span className="w-2.5 h-2.5 border-2 border-primary rounded-full bg-white absolute top-2.5 right-1.5"></span>
          </Button>
        )}
      </div>

      <div
        className={cn(
          "fixed top-0 right-0 h-full w-1/3 bg-primary transition-transform duration-300 ease-in-out border-4 border-l-line rounded-l-2xl p-4",
          isCartOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <Button style="dark" className="p-2" action={() => setCartOpen(false)}>
          <CrossIcon />
        </Button>
      </div>
    </>
  );
};

export default Navbar;
