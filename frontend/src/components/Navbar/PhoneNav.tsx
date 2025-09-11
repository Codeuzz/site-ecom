import "./Navbar.scss";
import MenuIcon from "@icons/menu.svg?react";
import SearchIcon from "@icons/search.svg?react";
import LoginIcon from "@icons/login.svg?react";
import BrandIcon from "@icons/s.svg?react";
import Button from "../Button/Button";
import { Link } from "react-router-dom";

const PhoneNav = () => {
  return (
    <div className="navbar w-full flex justify-between items-center p-4">
      <Link to="/home">
        <BrandIcon />
      </Link>

      <div className="flex gap-4">
        <div className="flex gap-2">
          <Button
            className="p-2"
            style="transparent"
            action={() => console.log("")}
          >
            <SearchIcon />
          </Button>
          <Button
            className="p-2"
            style="transparent"
            action={() => console.log("")}
          >
            <MenuIcon />
          </Button>
        </div>
        <Button
          className="p-2"
          style="transparent"
          action={() => console.log("")}
        >
          <LoginIcon />
        </Button>
      </div>
    </div>
  );
};

export default PhoneNav;
