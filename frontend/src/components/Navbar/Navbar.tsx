import { Link } from "react-router-dom";
import Button from "../Button/Button";
import Search from "../Search/Search";
import "./Navbar.scss";
import BrandIcon from "@icons/s.svg?react";
import CubeIcon from "@icons/cube.svg?react";
import ApparelIcon from "@icons/apparel.svg?react";
import DeviceIcon from "@icons/device.svg?react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className=" flex justify-between py-2.5 px-12 items-center gap-2 w-full navbar">
      <div className="flex gap-4 items-center ">
        <Link to="/home">
          <BrandIcon className="w-12 h-12" />
        </Link>

        <nav className="flex gap-2">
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
        <Button style="white" action={() => console.log("hello")}>
          Search
        </Button>
      </div>

      <Button
        style="dark"
        action={() => navigate("/sign-in")}
        className="bg-line border border-line-2 text-text!"
      >
        Sign in
      </Button>
    </div>
  );
};

export default Navbar;
