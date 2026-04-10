"use client";

import React, { useState } from "react";
import { Phone, ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import useAuth from "../isLoggedin/isLoggedin";   
import axios from "axios";

export default function Header() {
  const pathname = usePathname();
  const { loggedIn } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/user/logout",
        null,
        {
          withCredentials: true,
        }
      );
      if (res.status === 200) {
        alert("Logged out successfully");
        window.location.href = "/";
      } else {
        alert("Logout failed");
      }
    } catch (error) {
      console.error(error);
      alert("Logout failed");
    }
  };

  const navLinkClass = (path) =>
    `relative text-gray-900 hover:text-[#3a7d44] transition-colors
     ${
       pathname === path
         ? "text-[#3a7d44] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-[#3a7d44]"
         : ""
     }`;
  
  return (
    <nav 
    className="fixed top-0 left-0 w-full z-50 border-b border-gray-200 bg-white font-sans text-sm font-medium">
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-800">
              Est
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className={navLinkClass("/")}>Home</Link>
            <Link href="/About" className={navLinkClass("/About")}>About</Link>
            <Link href="/Contact" className={navLinkClass("/Contact")}>Contact</Link>
            <Link href="/Users" className={navLinkClass("/Users")}>Users</Link>
          </div>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-4">

            <Link
              href="/signup-login"
              className="flex items-center gap-2 bg-[#3a7d44] text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors duration-200 font-medium"
            >
              Login
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-[#3a7d44] text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors duration-200 font-medium"
            >
              Logout
            </button>
          </div>
          
        </div>
      </div>

    </nav>
  );
}