import { cn } from "@/utils/common";
import ChevronRight from "@icons/chevron-right.svg?react";
import { Link } from "react-router-dom";
interface BannerProps {
  text: string;
  link: string;
  className?: string;
}

const Banner = ({ text, link, className }: BannerProps) => {
  return (
    <div
      className={cn(
        "w-full flex gap-2 bg-[#A529E3] text-white items-center justify-center py-2 font-semibold",
        className
      )}
    >
      <Link to={link}>{text}</Link>
      <ChevronRight className="w-4 h-4 " />
    </div>
  );
};

export default Banner;
