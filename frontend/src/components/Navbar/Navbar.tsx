import { Link } from "react-router-dom";
import Button from "../Button/Button";
import Search from "../Search/Search";
import "./Navbar.scss";
import BrandIcon from "@icons/s.svg?react";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import CartIcon from "@icons/cart.svg?react";

import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className=" flex justify-between py-2.5 px-12 items-center gap-2 w-full navbar">
      <Link to="/home">
        <BrandIcon className="w-12 h-12" />
      </Link>
      <div className="flex gap-4">
        <nav className="flex gap-2 items-center">
          <Link to="/devices" className="nav-link">
            <DeviceIcon />
            Devices
          </Link>
          <Link to="/apparels" className="nav-link">
            <ApparelIcon />
            Apparels
          </Link>
          <Link to="/products" className="nav-link">
            <CubeIcon />
            Products
          </Link>
        </nav>
        <Search selected="all" />
        <Button
          style="white"
          className="p-3"
          action={() => console.log("open cart")}
        >
          <CartIcon />
        </Button>
      </div>

      <Button
        style="dark"
        action={() => navigate("/sign-in")}
        className="bg-line border border-line-2 text-text! whitespace-nowrap"
      >
        Sign in
      </Button>
    </div>
  );
};

export default Navbar;
