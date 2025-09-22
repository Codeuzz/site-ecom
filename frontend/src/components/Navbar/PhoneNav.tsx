import "./Navbar.scss";
import MenuIcon from "@icons/menu.svg?react";
import SearchIcon from "@icons/search.svg?react";
import ShoppingBagIcon from "@icons/shopping-bag.svg?react";
import BrandIcon from "@icons/s.svg?react";
import Button from "../Button/Button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import CrossIcon from "@icons/cross.svg?react";
import Search from "../Search/Search";
import UserIcon from "@icons/user.svg?react";
import { useAuth } from "@/hooks/useAuth";
import { useLogout } from "@/hooks/useLogout";
import { useCartContext } from "@/context/CartContext";
import Cart from "../Cart";

const PhoneNav = () => {
  const [isMenuOpen, setMenuOpen] = useState<boolean>(false);
  const [isSearchOpen, setSearchOpen] = useState<boolean>(false);
  const { data: user, isLoading } = useAuth();
  const logoutMutation = useLogout();
  const navigate = useNavigate();
  const { cart } = useCartContext();
  const [isCartOpen, setCartOpen] = useState<boolean>(false);

  return (
    <>
      <div className="navbar w-full flex justify-between items-center p-4 relative">
        <Link to="/home">
          <BrandIcon />
        </Link>
        {isSearchOpen && (
          <div className="absolute backdrop-blur-xl bg-primary/30 p-12 inset-x-0 top-3/2 z-10 rounded-3xl m-4">
            <Search className="p-4" />
          </div>
        )}
        <div className="flex gap-4">
          <div className="flex gap-2 ">
            <Button
              className="p-2"
              style={isSearchOpen ? "white" : "transparent"}
              action={() => setSearchOpen(!isSearchOpen)}
            >
              <SearchIcon />
            </Button>

            <Button
              className="p-2"
              style="transparent"
              action={() => setMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <CrossIcon /> : <MenuIcon />}
            </Button>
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
              {cart.cartItems.length ? (
                <span className="w-2.5 h-2.5 border-2 border-primary rounded-full bg-white absolute top-2.5 right-1.5"></span>
              ) : (
                <></>
              )}
            </Button>
          )}
        </div>
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full navbar px-4 z-50">
            <nav className="flex flex-col gap-2 text-text-2">
              <Link
                to="/store/devices"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <DeviceIcon />
                Devices
              </Link>
              <Link
                to="/store/apparels"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <ApparelIcon />
                Apparels
              </Link>
              <Link
                to="/store/products"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <CubeIcon />
                Products
              </Link>
            </nav>
          </div>
        )}
      </div>
      {isCartOpen && (
        <Cart open={isCartOpen} onClose={() => setCartOpen(false)} />
      )}
    </>
  );
};

export default PhoneNav;
