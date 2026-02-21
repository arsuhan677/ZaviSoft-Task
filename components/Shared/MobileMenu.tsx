"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function MobileMenu() {
  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger>
          <Menu className="w-6 h-6 text-black" />
        </SheetTrigger>

        <SheetContent side="left" className="w-65 p-10">
          <nav className="flex flex-col space-y-4 mt-10 font-primary">

            <Link href="/" className="font-semibold">New Drops</Link>

            <details className="group">
              <summary className="cursor-pointer font-semibold">Men</summary>
              <div className="ml-4 mt-2 flex flex-col space-y-2 text-sm">
                <Link href="/">Shoes</Link>
                <Link href="/">T-Shirts</Link>
                <Link href="/">Accessories</Link>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer font-semibold">Women</summary>
              <div className="ml-4 mt-2 flex flex-col space-y-2 text-sm">
                <Link href="/">Dresses</Link>
                <Link href="/">Bags</Link>
                <Link href="/">Jewelry</Link>
              </div>
            </details>

          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}