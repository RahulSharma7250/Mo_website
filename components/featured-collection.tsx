"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function FeaturedCollection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])
  const x1 = useTransform(scrollYProgress, [0, 1], ["-100px", "100px"])
  const x2 = useTransform(scrollYProgress, [0, 1], ["100px", "-100px"])

  return (
    <section ref={containerRef} className="py-24 overflow-hidden">
      <motion.div className="container" style={{ opacity, scale }}>
        <motion.div
          className="relative overflow-hidden noise"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-black dark:bg-white" />

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            <motion.div
              className="p-10 md:p-16 flex flex-col justify-center text-white dark:text-black"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <motion.span
                className="text-xs uppercase tracking-widest font-medium text-mono-300 dark:text-mono-700 mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Premium Collection
              </motion.span>

              <div className="overflow-hidden mb-6">
                <motion.h2
                  className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tighter leading-[0.9]"
                  initial={{ y: 100 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                  The Monochrome Series
                </motion.h2>
              </div>

              <motion.p
                className="mb-8 text-mono-300 dark:text-mono-700 max-w-md text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Discover our exclusive collection of minimalist designs. Timeless aesthetics meet modern functionality
                in perfect harmony.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Link
                  href="/products"
                  className="btn-elegant border-white dark:border-black text-white dark:text-black group"
                >
                  <span className="relative z-10 flex items-center">Shop Collection</span>
                </Link>
                <Link
                  href="/categories"
                  className="btn-elegant border-white dark:border-black text-white dark:text-black group"
                >
                  <span className="relative z-10 flex items-center">
                    Explore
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
                      <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative h-[500px] md:h-[600px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="relative w-[90%] h-[90%]"
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Image
                    src="/mono.png?height=800&width=600"
                    alt="Featured Collection"
                    fill
                    className="object-contain"
                  />
                </motion.div>
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute top-1/4 left-1/4 w-16 h-16 bg-white/10 dark:bg-black/10 rounded-full"
                style={{ x: x1 }}
              />
              <motion.div
                className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-white/10 dark:bg-black/10 rounded-full"
                style={{ x: x2 }}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
