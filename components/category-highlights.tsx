"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "Wearables",
    description: "Smart devices with minimalist design",
    image: "/wiraeable.png?height=600&width=400",
    icon: "01",
  },
  {
    id: 2,
    name: "Audio",
    description: "Pure sound experience",
    image: "/audio.png?height=600&width=400",
    icon: "02",
  },
  {
    id: 3,
    name: "Smart Home",
    description: "Elegant control for modern living",
    image: "/smarthome.png?height=600&width=400",
    icon: "03",
  },
]

export function CategoryHighlights() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100])

  return (
    <section ref={containerRef} className="py-24 overflow-hidden">
      <motion.div className="container" style={{ opacity, y }}>
        <motion.div
          className="flex flex-col items-center text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3">
            Curated Selection
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tighter leading-[0.9] mb-6">
            Shop by Category
          </h2>
          <p className="text-mono-600 dark:text-mono-400 max-w-2xl text-lg">
            Browse our carefully selected collections of premium minimalist products
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
            >
              <Link href={`/categories/${category.id}`} className="block group">
                <div className="h-full border border-mono-200 dark:border-mono-800 hover:border-black dark:hover:border-white transition-all duration-500">
                  <div className="p-8 flex flex-col h-full">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-8">
                        <span className="text-6xl font-heading font-bold text-mono-300 dark:text-mono-700">
                          {category.icon}
                        </span>
                        <span className="w-12 h-12 flex items-center justify-center border border-mono-200 dark:border-mono-800 group-hover:border-black dark:group-hover:border-white group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all duration-500">
                          <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatType: "loop",
                              ease: "easeInOut",
                              delay: 0.2 * index,
                            }}
                          >
                            <ArrowRight className="h-5 w-5" />
                          </motion.div>
                        </span>
                      </div>
                      <h3 className="text-3xl font-heading font-bold mb-3">{category.name}</h3>
                      <p className="text-mono-600 dark:text-mono-400 mb-8">{category.description}</p>
                    </div>

                    <div className="relative h-80 mb-6 overflow-hidden img-zoom">
                      <Image
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        fill
                        className="object-cover monochrome"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    <div className="flex items-center text-sm uppercase tracking-wider font-medium group-hover:text-black dark:group-hover:text-white transition-colors duration-500">
                      Explore {category.name}
                      <motion.div
                        className="ml-2 transition-transform duration-500 group-hover:translate-x-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          repeatType: "loop",
                          ease: "easeInOut",
                          delay: 0.2 * index,
                        }}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
