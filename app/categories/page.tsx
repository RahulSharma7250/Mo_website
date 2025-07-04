"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useTheme } from "next-themes"

// Mock categories data
const categories = [
  {
    id: 1,
    name: "Wearables",
    description: "Smart devices for your everyday life",
    image: "/wiraeable.png?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 24,
    featured: true,
  },
  {
    id: 2,
    name: "Audio",
    description: "Immersive sound experiences",
    image: "/audio.png?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 18,
    featured: true,
  },
  {
    id: 3,
    name: "Smart Home",
    description: "Transform your living space",
    image: "/smarthome.png?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 15,
    featured: true,
  },
  {
    id: 4,
    name: "Accessories",
    description: "Essential add-ons for your devices",
    image: "/placeholder.svg?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 32,
    featured: false,
  },
  {
    id: 5,
    name: "Laptops",
    description: "Powerful computing on the go",
    image: "/placeholder.svg?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 12,
    featured: false,
  },
  {
    id: 6,
    name: "Smartphones",
    description: "Stay connected with cutting-edge technology",
    image: "/placeholder.svg?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 20,
    featured: false,
  },
  {
    id: 7,
    name: "Gaming",
    description: "Elevate your gaming experience",
    image: "/placeholder.svg?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 16,
    featured: false,
  },
  {
    id: 8,
    name: "Cameras",
    description: "Capture moments with precision",
    image: "/placeholder.svg?height=600&width=400",
    lightColor: "bg-mono-100",
    darkColor: "dark:bg-mono-900",
    productCount: 9,
    featured: false,
  },
]

export default function CategoriesPage() {
  const [filter, setFilter] = useState("all")
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.1], [0, -50])

  const filteredCategories =
    filter === "all" ? categories : filter === "featured" ? categories.filter((cat) => cat.featured) : categories

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero header */}
      <motion.div
        className="bg-white dark:bg-black relative h-[50vh] flex items-center justify-center overflow-hidden"
        style={{ opacity: headerOpacity, y: headerY }}
      >
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.05 }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-8 gap-4 p-8">
            {categories.map((category, i) => (
              <div key={i} className="aspect-square relative overflow-hidden">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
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
              Browse
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter mb-6">Categories</h1>
            <p className="text-mono-600 dark:text-mono-400 max-w-lg mx-auto">
              Explore our wide range of product categories to find exactly what you're looking for
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="container py-16">
        <motion.div
          className="flex justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="rounded-none min-w-[120px]"
          >
            All Categories
          </Button>
          <Button
            variant={filter === "featured" ? "default" : "outline"}
            onClick={() => setFilter("featured")}
            className="rounded-none min-w-[120px]"
          >
            Featured
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 * (index % 3), ease: [0.23, 1, 0.32, 1] }}
            >
              <Link href={`/products?category=${category.name}`}>
                <motion.div
                  className={`rounded-none overflow-hidden ${category.lightColor} ${category.darkColor} h-full group`}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="p-8 flex flex-col h-full">
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl md:text-3xl font-bold">{category.name}</h3>
                        {category.featured && (
                          <span className="bg-black/10 dark:bg-white/10 text-black dark:text-white text-xs px-3 py-1">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-mono-600 dark:text-mono-400 mb-3">{category.description}</p>
                      <p className="text-sm font-medium mb-6">{category.productCount} products</p>
                    </div>

                    <div className="relative h-80 mb-6 overflow-hidden">
                      <Image
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110 monochrome"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    <div className="flex items-center text-sm uppercase tracking-wider font-medium group-hover:text-black dark:group-hover:text-white transition-colors">
                      Browse {category.name}
                      <motion.div
                        className="ml-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          repeatType: "loop",
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-24 text-center bg-mono-100 dark:bg-mono-900 p-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Can't find what you're looking for?</h2>
          <p className="text-mono-600 dark:text-mono-400 mb-8 max-w-2xl mx-auto">
            Our product range is constantly expanding. If you can't find the category you're looking for, please contact
            our customer support team and we'll be happy to help.
          </p>
          <Link href="/contact" className="btn-elegant group">
            <span className="relative z-10 flex items-center">
              Contact Us
              <motion.span
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "loop", ease: "easeInOut" }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
