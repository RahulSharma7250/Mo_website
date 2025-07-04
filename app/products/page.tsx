"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ShoppingCart, Heart, Eye, X, Plus, Filter } from "lucide-react"
import { useStore } from "@/lib/store"
import { products } from "@/lib/products"
import { toast } from "sonner"
import { useTheme } from "next-themes"

const categories = ["All", "Audio", "Wearables", "Electronics", "Accessories", "Smart Home"]

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("featured")
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.1], [0, -50])

  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()

  // Filter products based on category and price range
  const filteredProducts = products.filter(
    (product) =>
      (activeCategory === "All" || product.category === activeCategory) &&
      product.price >= priceRange[0] &&
      product.price <= priceRange[1],
  )

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "rating") return b.rating - a.rating
    return 0 // featured - no sorting
  })

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    toast.success(`Added ${product.name} to cart!`)
  }

  const handleWishlistToggle = (product: any, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      toast.success("Removed from wishlist")
    } else {
      addToWishlist(product)
      toast.success("Added to wishlist!")
    }
  }

  // Staggered animation for products
  const [isInView, setIsInView] = useState(false)
  useEffect(() => {
    setIsInView(true)
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero header */}
      <motion.div
        className="bg-white dark:bg-black relative h-[40vh] flex items-center justify-center overflow-hidden"
        style={{ opacity: headerOpacity, y: headerY }}
      >
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.05 }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 p-8">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="aspect-square relative overflow-hidden">
                <Image
                  src={products[i % products.length].image || "/placeholder.svg"}
                  alt="Background"
                  fill
                  className="object-cover opacity-20 grayscale"
                />
              </div>
            ))}
          </div>
        </motion.div>

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3 block">
              Discover
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter mb-6">Our Products</h1>
            <p className="text-mono-600 dark:text-mono-400 max-w-lg mx-auto">
              Explore our collection of minimalist designs that blend form and function in perfect harmony
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="container py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Mobile filter button */}
          <div className="w-full flex justify-between items-center md:hidden mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-sm text-muted-foreground">Showing {sortedProducts.length} products</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-none border-black dark:border-white"
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? <X className="h-4 w-4" /> : <Filter className="h-4 w-4" />}
                {showFilters ? "Close" : "Filters"}
              </Button>
            </motion.div>
          </div>

          {/* Filters sidebar */}
          <AnimatePresence>
            {(showFilters || !window.matchMedia("(max-width: 768px)").matches) && (
              <motion.aside
                className="w-full md:w-64 md:sticky md:top-24 space-y-8"
                initial={{ opacity: 0, height: 0, x: -20 }}
                animate={{ opacity: 1, height: "auto", x: 0 }}
                exit={{ opacity: 0, height: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="hidden md:block">
                  <motion.h2
                    className="text-2xl font-bold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                  >
                    Filters
                  </motion.h2>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                  <h3 className="font-medium mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category, index) => (
                      <motion.button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`w-full text-left px-3 py-2 transition-colors ${
                          activeCategory === category
                            ? "bg-black text-white dark:bg-white dark:text-black"
                            : "hover:bg-muted"
                        }`}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        custom={index}
                        transition={{ duration: 0.3, delay: 0.1 + index * 0.05, ease: [0.23, 1, 0.32, 1] }}
                      >
                        {category}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                  <h3 className="font-medium mb-4">Price Range</h3>
                  <Slider
                    defaultValue={[0, 500]}
                    max={500}
                    step={10}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="mb-6"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm">${priceRange[0]}</span>
                    <span className="text-sm">${priceRange[1]}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                >
                  <h3 className="font-medium mb-4">Rating</h3>
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((rating, index) => (
                      <motion.div
                        key={rating}
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 + index * 0.05, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <Checkbox id={`rating-${rating}`} />
                        <Label htmlFor={`rating-${rating}`} className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg
                              key={i}
                              className={`h-4 w-4 ${
                                i < rating
                                  ? "text-black fill-black dark:text-white dark:fill-white"
                                  : "text-gray-300 fill-gray-300 dark:text-gray-600 dark:fill-gray-600"
                              }`}
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                          <span className="text-sm">& Up</span>
                        </Label>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <div className="md:hidden pt-4">
                  <Button className="w-full" onClick={() => setShowFilters(false)}>
                    Apply Filters
                  </Button>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products grid */}
          <div className="flex-1">
            <motion.div
              className="flex justify-between items-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-sm text-muted-foreground hidden md:block">Showing {sortedProducts.length} products</p>
              <select
                className="text-sm border rounded-none px-3 py-2 bg-background theme-transition"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className="stagger-item"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.1 * (index % 3),
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <Link href={`/products/${product.id}`}>
                    <Card className="overflow-hidden group product-card-hover border-mono-200 dark:border-mono-800 hover:border-black dark:hover:border-white rounded-none">
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                        >
                          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                              <Button
                                size="icon"
                                variant="secondary"
                                className="rounded-none bg-white hover:bg-white dark:bg-black dark:hover:bg-black text-black dark:text-white"
                                onClick={(e) => handleAddToCart(product, e)}
                              >
                                <ShoppingCart className="h-4 w-4" />
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                              <Button
                                size="icon"
                                variant="secondary"
                                className="rounded-none bg-white hover:bg-white dark:bg-black dark:hover:bg-black text-black dark:text-white"
                                onClick={(e) => handleWishlistToggle(product, e)}
                              >
                                <Heart
                                  className={`h-4 w-4 ${isInWishlist(product.id) ? "fill-current text-black dark:text-white" : ""}`}
                                />
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                              <Button
                                size="icon"
                                variant="secondary"
                                className="rounded-none bg-white hover:bg-white dark:bg-black dark:hover:bg-black text-black dark:text-white"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </motion.div>
                          </div>
                        </motion.div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-medium">{product.name}</h3>
                            <p className="text-sm text-muted-foreground">{product.category}</p>
                          </div>
                          <p className="font-bold">${product.price}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <svg
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(product.rating)
                                    ? "text-black fill-black dark:text-white dark:fill-white"
                                    : "text-gray-300 fill-gray-300 dark:text-gray-600 dark:fill-gray-600"
                                }`}
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">({product.reviews})</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <motion.div
                className="flex flex-col items-center justify-center py-20 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <p className="text-muted-foreground mb-6">No products match your filters</p>
                <Button
                  onClick={() => {
                    setActiveCategory("All")
                    setPriceRange([0, 500])
                  }}
                  className="rounded-none"
                >
                  Reset Filters
                </Button>
              </motion.div>
            )}

            {sortedProducts.length > 0 && (
              <motion.div
                className="flex justify-center mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link href="/products" className="btn-elegant group">
                  <span className="relative z-10 flex items-center">
                    Load More
                    <motion.span
                      className="ml-2"
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                        ease: "easeInOut",
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </span>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
