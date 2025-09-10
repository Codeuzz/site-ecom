import Button from "../Button/Button";
import Search from "../Search/Search";
import "./Navbar.scss";

const Navbar = () => {
  return (
    <div className="w-full flex justify-between navbar py-2.5 px-4">
      <div className="flex gap-4">
        <nav></nav>
        <Search selected="all" />
        <Button action={() => console.log("hello")}>Search</Button>
      </div>

      <Button action={() => console.log("hello")}>Sign in</Button>
    </div>
  );
};

export default Navbar;
