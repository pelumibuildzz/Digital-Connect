"use client";
import Image from "next/image";
import Link from "next/link";
import { Roboto } from "next/font/google";
import { useState } from "react";
import { usePathname } from "next/navigation";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
});

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const pathname = usePathname();

  const getLinkClassName = (href) => {
    return pathname === href
      ? "border-b-[1px] border-accent text-accent p-[.6rem]"
      : "text-secondary/60 hover:text-secondary/80 transition-colors p-[.6rem]";
  };

  return (
    <nav
      className={`px-4 md:px-16 py-8 text-white w-screen bg-primary fixed top-0 z-50 ${roboto.variable}`}
    >
      {/* Desktop Layout */}
      <div className="hidden md:flex justify-center space-x-16 text-[.6rem] lg:text-[.8rem]">
        <div className="cursor-pointer">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Digital Connect"
              width={200}
              height={100}
            />
          </Link>
        </div>

        <ul className="flex justify-center space-x-10 text-[.8rem] lg:text-[1rem]">
          <li>
            <Link href="/plans" className={getLinkClassName("/plans")}>
              Plans & Pricing
            </Link>
          </li>
          <li>
            <Link href="/support" className={getLinkClassName("/support")}>
              Customer Support
            </Link>
          </li>
          <li>
            <Link href="/about" className={getLinkClassName("/about")}>
              About Us
            </Link>
          </li>
          <li>
            <Link href="/contact" className={getLinkClassName("/contact")}>
              Contact Us
            </Link>
          </li>
        </ul>

        <div className="rounded-full bg-accent text-secondary border-0 p-2 font-medium hover:bg-accent/90 transition-colors">
          <Link href="/login" className="">
            My Account
          </Link>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex justify-between items-center">
        <div className="cursor-pointer">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Digital Connect"
              width={150}
              height={75}
            />
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="flex flex-col space-y-1 p-2 z-60 relative"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleMenu}
      ></div>

      {/* Mobile Slide-in Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-80 bg-primary transform transition-transform duration-300 ease-in-out z-40 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-8 pt-24 space-y-8">
          <ul className="flex flex-col space-y-6 text-[1.1rem]">
            <li>
              <Link
                href="/plans"
                className="block hover:text-accent transition-colors"
                onClick={toggleMenu}
              >
                Plans & Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/support"
                className="block hover:text-accent transition-colors"
                onClick={toggleMenu}
              >
                Customer Support
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="block hover:text-accent transition-colors"
                onClick={toggleMenu}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="block hover:text-accent transition-colors"
                onClick={toggleMenu}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="pt-4">
            <Link
              href="/login"
              className="block text-center rounded-full bg-accent text-secondary border-0 p-3 font-medium hover:bg-accent/90 transition-colors"
              onClick={toggleMenu}
            >
              My Account
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
