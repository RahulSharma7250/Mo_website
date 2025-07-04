"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { ChevronRight, ArrowDown } from "lucide-react"

const heroProducts = [
  {
    id: 1,
    name: "Minimalist Smartwatch",
    description: "Elegant design meets cutting-edge technology",
    image: "smartwatch.png/?height=600&width=600",
  },
  {
    id: 2,
    name: "Wireless Earbuds",
    description: "Pure sound with noise cancellation technology",
    image: "/earphobne.png?height=600&width=600",
  },
  {
    id: 3,
    name: "Smart Home Hub",
    description: "Control your entire home with sophisticated simplicity",
    image: "/smarthub.png?height=600&width=600",
  },
]

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const currentProduct = heroProducts[currentIndex]
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroProducts.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const titleWords = currentProduct.name.split(" ")

  return (
    <section ref={containerRef} className="relative overflow-hidden min-h-[70vh] flex items-center noise">
      {/* Background elements */}
      <div className="absolute inset-0 bg-white dark:bg-black z-0" />

      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-mono-100 dark:bg-mono-900 rounded-full blur-3xl"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -50, 20, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-mono-200 dark:bg-mono-800 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 30, -40, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
      </div>

      <motion.div className="container py-20 relative z-10" style={{ opacity, y }}>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-none border border-black dark:border-white px-4 py-1.5 text-xs uppercase tracking-widest font-medium"
            >
              New Collection
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter leading-[0.9] mb-4">
                  {titleWords.map((word, i) => (
                    <motion.span
                      key={i}
                      className="block overflow-hidden"
                      initial={{ y: 100, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.23, 1, 0.32, 1] }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>
                <motion.p
                  className="mt-6 text-xl text-mono-600 dark:text-mono-300 max-w-md"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {currentProduct.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap gap-6"
            >
              <Link href="/products" className="btn-elegant group">
                <span className="relative z-10 flex items-center">
                  Shop Now
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{
                      duration: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "loop",
                      ease: "easeInOut",
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.span>
                </span>
              </Link>
              <Link href="/about" className="btn-elegant">
                <span className="relative z-10">Discover</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex gap-3 pt-4"
            >
              {heroProducts.map((_, index) => (
                <button
                  key={index}
                  className={`h-[2px] transition-all duration-500 ${
                    index === currentIndex ? "w-12 bg-black dark:bg-white" : "w-6 bg-mono-300 dark:bg-mono-700"
                  }`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </motion.div>
          </div>

          <div className="relative h-[300px] md:h-[450px] lg:h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="relative h-full w-full"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="relative w-[90%] h-[90%]"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <Image
                      src={currentProduct.image || "/placeholder.svg"}
                      alt={currentProduct.name}
                      fill
                      className="object-contain"
                      priority
                    />
                  </motion.div>
                </div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute top-1/4 left-1/4 w-20 h-20 border border-mono-300 dark:border-mono-700 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute bottom-1/4 right-1/4 w-32 h-32 border border-mono-300 dark:border-mono-700 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 4, delay: 1, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
