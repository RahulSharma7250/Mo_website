"use client"

import type React from "react"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Heart, Eye, Plus } from "lucide-react"
import { useStore } from "@/lib/store"
import { products } from "@/lib/products"
import { toast } from "sonner"

const categories = ["All", "Electronics", "Wearables", "Accessories", "Audio"]

export function TrendingProducts() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [100, 0, 0, 100])

  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()

  const filteredProducts =
    activeCategory === "All"
      ? products.slice(0, 8)
      : products.filter((product) => product.category === activeCategory).slice(0, 8)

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

  return (
    <section ref={containerRef} className="py-24 overflow-hidden">
      <motion.div className="container" style={{ opacity, y }}>
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Featured Selection
          </motion.span>

          <div className="overflow-hidden mb-4">
            <motion.h2
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tighter"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              Trending Products
            </motion.h2>
          </div>

          <motion.p
            className="text-mono-600 dark:text-mono-400 max-w-2xl text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Discover our most popular minimalist designs that everyone is talking about
          </motion.p>
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {categories.map((category, index) => (
            <motion.div key={category} whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
              <Button
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="rounded-none border-mono-300 dark:border-mono-700 hover:border-black dark:hover:border-white"
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
            >
              <Link href={`/products/${product.id}`}>
                <Card
                  className="overflow-hidden group product-card-hover border-mono-200 dark:border-mono-800 hover:border-black dark:hover:border-white rounded-none"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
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
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium font-heading">{product.name}</h3>
                        <p className="text-sm text-mono-500 dark:text-mono-400">{product.category}</p>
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
                                : "text-mono-300 fill-mono-300 dark:text-mono-700 dark:fill-mono-700"
                            }`}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-mono-500 dark:text-mono-400">({product.reviews})</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/products" className="btn-elegant group">
            <span className="relative z-10 flex items-center">
              View All Products
              <motion.span
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "loop", ease: "easeInOut" }}
              >
                <Plus className="h-4 w-4" />
              </motion.span>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
