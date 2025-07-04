"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0])

  return (
    <footer ref={containerRef} className="border-t border-mono-200 dark:border-mono-800 overflow-hidden">
      <motion.div className="container py-20" style={{ opacity, y }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="relative h-8 w-8 rounded-full bg-black dark:bg-white">
                <div className="absolute inset-1 rounded-full bg-white dark:bg-black"></div>
              </div>
              <span className="text-xl font-bold font-heading">MONO</span>
            </div>
            <p className="text-mono-600 dark:text-mono-400 mb-6">
              Minimalist design meets cutting-edge technology. Experience the perfect balance of form and function.
            </p>
            <div className="flex gap-4">
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                <Link
                  href="#"
                  className="w-10 h-10 border border-mono-200 dark:border-mono-800 flex items-center justify-center text-mono-500 dark:text-mono-400 hover:border-black hover:text-black dark:hover:border-white dark:hover:text-white transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                <Link
                  href="#"
                  className="w-10 h-10 border border-mono-200 dark:border-mono-800 flex items-center justify-center text-mono-500 dark:text-mono-400 hover:border-black hover:text-black dark:hover:border-white dark:hover:text-white transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                <Link
                  href="#"
                  className="w-10 h-10 border border-mono-200 dark:border-mono-800 flex items-center justify-center text-mono-500 dark:text-mono-400 hover:border-black hover:text-black dark:hover:border-white dark:hover:text-white transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                  <span className="sr-only">Twitter</span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                <Link
                  href="#"
                  className="w-10 h-10 border border-mono-200 dark:border-mono-800 flex items-center justify-center text-mono-500 dark:text-mono-400 hover:border-black hover:text-black dark:hover:border-white dark:hover:text-white transition-colors"
                >
                  <Youtube className="h-5 w-5" />
                  <span className="sr-only">YouTube</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            <h3 className="text-lg font-semibold mb-6 font-heading uppercase tracking-wider">Shop</h3>
            <ul className="space-y-4">
              {["All Products", "Featured", "New Arrivals", "Best Sellers", "Special Offers"].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                >
                  <Link
                    href="#"
                    className="text-mono-600 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors hover-line"
                  >
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <h3 className="text-lg font-semibold mb-6 font-heading uppercase tracking-wider">Support</h3>
            <ul className="space-y-4">
              {["Contact Us", "FAQs", "Shipping & Returns", "Warranty", "Track Order"].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                >
                  <Link
                    href="#"
                    className="text-mono-600 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors hover-line"
                  >
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <h3 className="text-lg font-semibold mb-6 font-heading uppercase tracking-wider">Company</h3>
            <ul className="space-y-4">
              {["About Us", "Blog", "Careers", "Press", "Privacy Policy"].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <Link
                    href="#"
                    className="text-mono-600 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors hover-line"
                  >
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-mono-200 dark:border-mono-800 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-sm text-mono-500 dark:text-mono-400">
            &copy; {new Date().getFullYear()} MONO. All rights reserved.
          </p>
          <div className="flex gap-6 mt-6 md:mt-0">
            <Link
              href="#"
              className="text-sm text-mono-500 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors hover-line"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-sm text-mono-500 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors hover-line"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-sm text-mono-500 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors hover-line"
            >
              Cookie Policy
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}
