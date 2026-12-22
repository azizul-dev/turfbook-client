"use client"; // needs the browser: current URL and open/close state

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { LogOut, Menu, X } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import Logo from "./Logo";
import UserMenu, { Avatar, useLogout, userLinks } from "./UserMenu";

// All menu links in one place. Add a link here and it shows on desktop and mobile.
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Find Turfs", href: "/turfs" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "For Owners", href: "/#for-owners" },
];

export default function Navbar() {
  const pathname = usePathname(); // current page, e.g. "/turfs"
  const [isOpen, setIsOpen] = useState(false); // mobile menu open or closed
  const { user, isReady } = useAuth(); // logged-in user, or null
  const handleLogout = useLogout();

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop links (hidden on mobile) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-primary" : "text-base-content/70 hover:text-base-content"
                  }`}
                >
                  {link.label}
                </Link>
                {/* Green pill behind the active link. layoutId makes it slide between links. */}
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-full bg-primary/10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right side (desktop): grey circle while loading, user menu when logged in, else buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          {!isReady ? (
            <div className="skeleton size-9 rounded-full" />
          ) : user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link href="/register" className="btn btn-primary btn-sm px-5">
                  Get Started
                </Link>
              </motion.div>
            </>
          )}
        </div>

        {/* Menu button (mobile and tablet only) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="btn btn-ghost btn-square lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu: slides down when open */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-base-300 bg-base-100 px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-xl px-4 py-3 font-medium ${
                    pathname === link.href ? "bg-primary/10 text-primary" : "hover:bg-base-200"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {user ? (
            <div className="mt-4 border-t border-base-300 pt-4">
              <div className="flex items-center gap-3 px-4">
                <Avatar user={user} size={40} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{user.name}</p>
                  <p className="text-xs capitalize text-base-content/60">{user.role}</p>
                </div>
              </div>
              <ul className="mt-3 flex flex-col gap-1">
                {userLinks(user).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium hover:bg-base-200"
                    >
                      <link.icon size={18} /> {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="btn btn-outline btn-error mt-3 w-full"
              >
                <LogOut size={18} /> Log out
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link href="/login" onClick={() => setIsOpen(false)} className="btn btn-outline">
                Log in
              </Link>
              <Link href="/register" onClick={() => setIsOpen(false)} className="btn btn-primary">
                Get Started
              </Link>
            </div>
          )}
        </motion.div>
      )}
    </header>
  );
}
