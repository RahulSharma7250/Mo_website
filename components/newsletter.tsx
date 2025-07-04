"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, ArrowRight } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.9, 1, 1, 0.9])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
      // In a real app, you would send this to your API
    }
  }

  return (
    <section ref={containerRef} className="py-24 overflow-hidden">
      <motion.div className="container" style={{ opacity, scale }}>
        <motion.div
          className="relative overflow-hidden border border-mono-200 dark:border-mono-800"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="p-10 md:p-16 relative z-10">
            <div className="mx-auto max-w-2xl text-center">
              <motion.span
                className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3 block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Stay Connected
              </motion.span>

              <div className="overflow-hidden mb-4">
                <motion.h2
                  className="text-5xl md:text-6xl font-heading font-bold tracking-tighter"
                  initial={{ y: 100 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                >
                  Join Our Newsletter
                </motion.h2>
              </div>

              <motion.p
                className="text-mono-600 dark:text-mono-400 mb-10 text-lg max-w-xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Subscribe to receive updates on new products, exclusive offers, and design inspiration.
              </motion.p>

              {submitted ? (
                <motion.div
                  className="flex items-center justify-center gap-2 text-black dark:text-white text-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Check className="h-6 w-6" />
                  <span>Thank you for subscribing!</span>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 h-14 rounded-none border-mono-300 dark:border-mono-700 focus:border-black dark:focus:border-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Button type="submit" size="lg" className="h-14 rounded-none px-8">
                    Subscribe
                    <motion.span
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
                    </motion.span>
                  </Button>
                </motion.form>
              )}
            </div>
          </div>

          {/* Decorative elements */}
          <motion.div
            className="absolute top-10 left-10 w-40 h-40 border border-mono-200 dark:border-mono-800 rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-60 h-60 border border-mono-200 dark:border-mono-800 rounded-full"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.1, 0.2] }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
