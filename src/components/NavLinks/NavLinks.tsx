"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-3">
      <li>
        {" "}
        <Link
          href={"/products"}
          className={`${pathname === "/products" && "bg-black text-white"} py-1 px-3 rounded-md`}
        >
          Products
        </Link>{" "}
      </li>
      <li>
        {" "}
        <Link
          href={"/categories"}
          className={`${pathname === "/categories" && "bg-black text-white"} py-1 px-3 rounded-md`}
        >
          Categories
        </Link>{" "}
      </li>
      <li>
        {" "}
        <Link
          href={"/brands"}
          className={`${pathname === "/brands" && "bg-black text-white"} py-1 px-3 rounded-md`}
        >
          Brands
        </Link>{" "}
      </li>
    </ul>
  );
}

export default NavLinks;
