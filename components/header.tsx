"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Search, ShoppingCart, User, Menu, X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { SearchDialog } from "@/components/search-dialog"
import { AuthDialog } from "@/components/auth-dialog"
import { CartSheet } from "@/components/cart-sheet"
import { WishlistSheet } from "@/components/wishlist-sheet"
import { useStore } from "@/lib/store"

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)

  const { getCartItemsCount, wishlistItems, isCartOpen, setCartOpen, isWishlistOpen, setWishlistOpen } = useStore()

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Custom cursor effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${cursorPosition.x}px, ${cursorPosition.y}px)`
    }
  }, [cursorPosition])

  return (
    <>
      {/* Custom cursor */}
      <div ref={cursorRef} className={`custom-cursor ${isHovering ? "cursor-hover" : ""} hidden md:block`} />

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm border-b border-mono-200 dark:border-mono-800"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="container flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 z-10"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ rotate: 90 }}
            >
              <div className="relative h-10 w-10 rounded-full bg-black dark:bg-white">
                <div className="absolute inset-2 rounded-full bg-white dark:bg-black"></div>
              </div>
            </motion.div>
            <motion.span
              className="text-xl font-bold font-heading"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              MONO
            </motion.span>
          </Link>

          {/* Centered Navigation */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block">
            <nav className="flex items-center gap-10">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative text-sm uppercase tracking-wider font-medium transition-colors hover:text-black dark:hover:text-white ${
                    pathname === item.href ? "text-black dark:text-white" : "text-mono-500 dark:text-mono-400"
                  } px-1 py-2 hover-line`}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  <span className="relative z-10">{item.name}</span>
                  {pathname === item.href && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 h-0.5 w-full bg-black dark:bg-white"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              className="text-mono-500 hover:text-black dark:text-mono-400 dark:hover:text-white rounded-full"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAuthOpen(true)}
              className="text-mono-500 hover:text-black dark:text-mono-400 dark:hover:text-white rounded-full"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setWishlistOpen(true)}
              className="relative text-mono-500 hover:text-black dark:text-mono-400 dark:hover:text-white rounded-full"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Heart className="h-5 w-5" />
              <span className="sr-only">Wishlist</span>
              {wishlistItems.length > 0 && (
                <motion.span
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white dark:bg-white dark:text-black"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {wishlistItems.length}
                </motion.span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCartOpen(true)}
              className="relative text-mono-500 hover:text-black dark:text-mono-400 dark:hover:text-white rounded-full"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Cart</span>
              {getCartItemsCount() > 0 && (
                <motion.span
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white dark:bg-white dark:text-black"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {getCartItemsCount()}
                </motion.span>
              )}
            </Button>

            <ThemeToggle />

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-mono-500 hover:text-black dark:text-mono-400 dark:hover:text-white rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="lg:hidden fixed inset-0 z-40 bg-white/95 dark:bg-black/95 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="container py-20">
                <nav className="flex flex-col items-center gap-8 text-center">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.05 * index, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <Link
                        href={item.href}
                        className={`text-4xl uppercase tracking-wider font-heading font-medium transition-colors hover:text-black dark:hover:text-white ${
                          pathname === item.href ? "text-black dark:text-white" : "text-mono-500 dark:text-mono-400"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                <motion.div
                  className="mt-16 flex justify-center gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-none border-black dark:border-white"
                    onClick={() => {
                      setAuthOpen(true)
                      setMobileMenuOpen(false)
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    size="lg"
                    className="rounded-none"
                    onClick={() => {
                      setCartOpen(true)
                      setMobileMenuOpen(false)
                    }}
                  >
                    View Cart
                  </Button>
                </motion.div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-5 right-5 text-black dark:text-white hover:text-mono-700 dark:hover:text-mono-300 rounded-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
                <span className="sr-only">Close</span>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
        <CartSheet open={isCartOpen} onOpenChange={setCartOpen} />
        <WishlistSheet open={isWishlistOpen} onOpenChange={setWishlistOpen} />
      </header>
    </>
  )
}
