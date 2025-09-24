import { Link } from "react-router-dom";

import ChevronRightIcon from "@icons/chevron-right.svg?react";
import ChevronLeftIcon from "@icons/chevron-left.svg?react";
import { cn } from "@/utils/common";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

const Pagination = ({ totalPages, currentPage }: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <ul className="flex items-center space-x-1 font-light px-8">
      <li
        className={cn(
          "border border-line rounded-full",
          currentPage === 1
            ? "hidden"
            : "text-white bg-primary-bg border-primary"
        )}
      >
        <Link
          to={`?page=${Math.max(currentPage - 1, 1)}`}
          className="w-9 h-9 flex items-center justify-center"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Link>
      </li>

      {pages.map((page) => (
        <li
          key={page}
          className={cn(
            "border rounded-full",
            page === currentPage
              ? "bg-primary border-primary text-white font-semibold"
              : "border-line text-text-2 bg-primary-bg hover:opacity-70"
          )}
        >
          <Link
            to={`?page=${page}`}
            className="w-7 h-7 flex items-center justify-center"
          >
            {page}
          </Link>
        </li>
      ))}

      <li
        className={cn(
          "border border-line rounded-full",
          currentPage === totalPages
            ? "hidden"
            : "text-white bg-primary-bg border-primary"
        )}
      >
        <Link
          to={`?page=${Math.min(currentPage + 1, totalPages)}`}
          className="w-9 h-9 flex items-center justify-center"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Link>
      </li>
    </ul>
  );
};

export default Pagination;
