import { Link } from "react-router-dom";
import Button from "./Button/Button";
import { cn } from "@/utils/common";

interface FooterProps {
  className?: string;
}

const Footer = ({ className }: FooterProps) => {
  return (
    <footer
      className={cn(
        "bg-primary-bg flex flex-col p-6 gap-10 md:flex-row md:justify-between w-full md:p-16 mt-20 self-end",
        className
      )}
      aria-label="Footer navigation"
    >
      <div className="flex flex-col gap-5 flex-1">
        <h3>Subscribe to Our Newsletter</h3>
        <p className="text-text-2">
          Join our newsletter to receive exclusive discounts, early access to
          new arrivals, and the latest store. Everything delivered straight to
          your inbox.
        </p>
        <Button className="w-fit" style="white" action={() => {}}>
          Subscribe
        </Button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-start gap-10 md:justify-end flex-1">
        <nav className="flex flex-col gap-6 lg:px-8">
          <p className="text-white font-semibold">Product</p>
          <Link to="/store/devices" className="text-text-2 text-sm">
            Devices
          </Link>
          <Link to="/store/apparels" className="text-text-2 text-sm">
            Apparels
          </Link>
          <Link to="/store/products" className="text-text-2 text-sm">
            Products
          </Link>
          <Link to="/reviews/new" className="text-text-2 text-sm">
            Customer Reviews
          </Link>
        </nav>
        <nav className="flex flex-col gap-6 lg:px-8">
          <p className="text-white font-semibold">Information</p>
          <Link to="/home" className="text-text-2 text-sm">
            About Us
          </Link>
          <Link to="/home" className="text-text-2 text-sm">
            Meet the Team
          </Link>
          <Link to="/home" className="text-text-2 text-sm">
            Gift Cards
          </Link>
          <Link to="/home" className="text-text-2 text-sm">
            Follow us on X
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
