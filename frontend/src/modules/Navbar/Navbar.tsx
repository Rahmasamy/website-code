"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/shared/components/common/BrandLogo/BrandLogo";
import { Button } from "@/shared/components/common/Buttons/Button";
import { useCurrentUser } from "@/modules/User/hooks/useCurrentUser";
import {
  CartIcon,
  HeartIcon,
  SearchIcon,
  UserIcon,
  MenuIcon,
  CloseIcon,
} from "@/shared/components/icons/Icons";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isSignedIn } = useCurrentUser();
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { label: "الرئيسية", href: "/" },
    { label: "تسوقي البوكسات", href: "/shop" },
    { label: "بوكسات مختارة", href: "/#special-boxes" },
    { label: "حسب ميزانيتك", href: "/#budget" },
    { label: "ليه دفا؟", href: "/#why-dafa" },
    { label: "كيف تطلبين؟", href: "/#how-to-order" },
    { label: "اكتبي رسالتك", href: "/#custom-message" },
    { label: "آراء العميلات", href: "/#testimonials" },
    { label: "أسئلة شائعة", href: "/#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-md border-b border-border transition-all">
      {/* Announcement Bar */}
      <div className="bg-taupe-dark text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <span>✨ الشحن مجاناً للطلبات فوق 1,000 ج.م في جميع أنحاء مصر</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span className="hidden sm:inline">تغليف فاخر وكارت إهداء مجاني مع كل بوكس 🎁</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Right: Brand Logo (Arabic RTL first item) */}
          <div className="flex-shrink-0">
            <Link href="/" className="inline-flex items-center group">
              <BrandLogo size="md" />
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-small font-medium text-charcoal">
            {navLinks.slice(0, 7).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-taupe-dark transition-colors duration-200 py-1 relative after:absolute after:bottom-0 after:right-0 after:left-0 after:h-0.5 after:bg-taupe-dark after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-right"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Left: User Actions / Icons (Cart, Wishlist, Search, User, Mobile Menu) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 rounded-full text-charcoal hover:text-taupe-dark hover:bg-white/80 transition-colors duration-200"
              aria-label="بحث"
              title="بحث"
            >
              <SearchIcon size={20} />
            </button>

            {/* Wishlist Link */}
            <Link
              href="/favorites"
              className="relative p-2.5 rounded-full text-charcoal hover:text-taupe-dark hover:bg-white/80 transition-colors duration-200"
              aria-label="قائمة الرغبات"
              title="المفضلة"
            >
              <HeartIcon size={20} />
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose text-[10px] font-bold text-white flex items-center justify-center">
                3
              </span>
            </Link>

            {/* Shopping Cart Link */}
            <Link
              href="/cart"
              className="relative p-2.5 rounded-full text-charcoal hover:text-taupe-dark hover:bg-white/80 transition-colors duration-200"
              aria-label="سلة المشتريات"
              title="السلة"
            >
              <CartIcon size={20} />
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-taupe-dark text-[10px] font-bold text-white flex items-center justify-center">
                1
              </span>
            </Link>

            {/* User Account / Profile */}
            <div className="hidden sm:flex items-center gap-2">
              {isSignedIn ? (
              <Link href="/profile">
                <Button
                  variant="outline"
                  size="sm"
                  icon={<UserIcon size={16} />}
                  iconPosition="right"
                  className="text-small border-border hover:border-taupe-dark"
                >
                  حسابي
                </Button>
              </Link>
              ) : (
              <Link href="/login">
                <Button variant="primary" size="sm" className="text-small">
                  دخول
                </Button>
              </Link>
              )}
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-charcoal hover:bg-white transition-colors"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* Expandable Search Input Bar */}
        {searchOpen && (
          <div className="py-3 px-2 border-t border-border animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="relative max-w-xl mx-auto">
              <input
                type="text"
                placeholder="ابحثي عن بوكس، مناسبة، أو هدية مميزة..."
                className="w-full h-11 pr-11 pl-4 rounded-full bg-white border border-border focus:outline-none focus:ring-2 focus:ring-taupe-dark text-body text-charcoal placeholder:text-text-muted/60"
                autoFocus
              />
              <div className="absolute right-3.5 top-3 text-text-muted pointer-events-none">
                <SearchIcon size={18} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream border-t border-border px-6 py-6 shadow-floating animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-4 text-body font-medium text-charcoal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-border flex flex-col gap-2">
              <Link href="/favorites" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" size="md" fullWidth>
                  قائمة المفضلة (3)
                </Button>
              </Link>
              {isSignedIn ? (
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" size="md" fullWidth>
                  حسابي الشخصي
                </Button>
              </Link>
              ) : (
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="md" fullWidth>
                  تسجيل الدخول / حساب جديد
                </Button>
              </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
