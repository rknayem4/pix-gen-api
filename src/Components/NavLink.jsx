"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ href, children }) => {
  const path = usePathname();
  const isActive = path == href;
  return (
    <div>
      <Link
        className={`${isActive ? "border-b-2 border-purple-700" : ""}`}
        href={href}
      >
        {" "}
        {children}
      </Link>
    </div>
  );
};

export default NavLink;
