import { cn } from "@/utils/common";
import ChevronRight from "@icons/chevron-right.svg?react";
import { Link } from "react-router-dom";
interface BannerProps {
  className?: string;
}

const Banner = ({ className }: BannerProps) => {
  return (
    <div
      className={cn(
        "w-full flex gap-2 bg-primary text-black items-center justify-center py-2 font-semibold",
        className
      )}
    >
      <Link to="/store/all">Enjoy the full shopping experience.</Link>
      <ChevronRight className="w-4 h-4 " />
    </div>
  );
};

export default Banner;
