"use client";

import Image from "next/image";
import Link from "next/link";
import arrow from "@/src/assets/caret_down.png";

export function DesktopMenu() {
  return (
    <div className="hidden lg:flex items-center space-x-10 text-black">

      <Link href="/" className="font-primary font-semibold">
        New Drops
      </Link>

      {/* Men Dropdown */}
      <div className="relative group">
        <div className="flex items-center gap-1 cursor-pointer">
          <span className="font-primary font-semibold">Men</span>
          <Image src={arrow} height={12} width={12} alt="arrow" />
        </div>

        <div className="absolute top-full left-0 mt-3 w-48 rounded-xl bg-white shadow-lg 
          opacity-0 invisible group-hover:opacity-100 group-hover:visible
          transition-all duration-300 translate-y-2 group-hover:translate-y-0">

          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">Shoes</Link>
          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">T-Shirts</Link>
          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">Accessories</Link>
        </div>
      </div>

      {/* Women Dropdown */}
      <div className="relative group">
        <div className="flex items-center gap-1 cursor-pointer">
          <span className="font-primary font-semibold">Women</span>
          <Image src={arrow} height={12} width={12} alt="arrow" />
        </div>

        <div className="absolute top-full left-0 mt-3 w-48 rounded-xl bg-white shadow-lg 
          opacity-0 invisible group-hover:opacity-100 group-hover:visible
          transition-all duration-300 translate-y-2 group-hover:translate-y-0">

          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">Dresses</Link>
          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">Bags</Link>
          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">Jewelry</Link>
        </div>
      </div>

    </div>
  );
}