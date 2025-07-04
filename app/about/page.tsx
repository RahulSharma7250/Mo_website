"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Award, Users, Globe, Zap, ShieldCheck, Sparkles, ChevronRight } from "lucide-react"

// Team members data
const teamMembers = [
  {
    name: "Alex Johnson",
    role: "CEO & Founder",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Alex founded MONO with a vision to make cutting-edge technology accessible to everyone.",
  },
  {
    name: "Sarah Chen",
    role: "CTO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "With over 15 years in tech, Sarah leads our product development and technology strategy.",
  },
  {
    name: "Marcus Williams",
    role: "Head of Design",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Marcus ensures all our products meet the highest standards of design and usability.",
  },
  {
    name: "Priya Patel",
    role: "Customer Experience",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Priya is dedicated to creating exceptional experiences for all our customers.",
  },
]

// Company values
const values = [
  {
    icon: Zap,
    title: "Innovation",
    description: "We're constantly pushing boundaries and exploring new technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "We never compromise on the quality of our products and services.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We build and nurture a community of tech enthusiasts and innovators.",
  },
  {
    icon: Sparkles,
    title: "Sustainability",
    description: "We're committed to environmentally responsible practices in everything we do.",
  },
]

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.1], [0, -50])

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero header */}
      <motion.div
        className="bg-white dark:bg-black relative h-[70vh] flex items-center justify-center overflow-hidden"
        style={{ opacity: headerOpacity, y: headerY }}
      >
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.05 }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 gap-4 p-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="aspect-square relative overflow-hidden">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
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
              Our Story
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tighter mb-6">About MONO</h1>
            <p className="text-mono-600 dark:text-mono-400 max-w-lg mx-auto">
              Founded with a passion for minimalist design and cutting-edge technology
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="container py-24">
        {/* Mission Section */}
        <motion.div
          className="flex flex-col md:flex-row gap-16 items-center mb-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            className="w-full md:w-1/2 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.span
              className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              Our Mission
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold tracking-tighter"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              Bringing Tomorrow's Technology to You Today
            </motion.h2>
            <motion.p
              className="text-mono-600 dark:text-mono-400 text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              Founded in 2018, MONO has grown from a small startup to a leading provider of cutting-edge technology
              products. Our mission is to bring tomorrow's technology to you today, making innovative tech accessible to
              everyone while maintaining a focus on minimalist design and exceptional quality.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-black dark:text-white" />
                <span className="font-medium">Award-winning products</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-black dark:text-white" />
                <span className="font-medium">50,000+ happy customers</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-black dark:text-white" />
                <span className="font-medium">Shipping to 30+ countries</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="w-full md:w-1/2 relative h-[500px] overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <Image
              src="/about.png?height=800&width=1200"
              alt="MONO Team"
              fill
              className="object-cover monochrome"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>
        </motion.div>

        {/* Our Story */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3 block">
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter mb-6">The MONO Story</h2>
            <p className="text-mono-600 dark:text-mono-400 max-w-2xl mx-auto text-lg">
              From humble beginnings to industry recognition, our journey has been defined by innovation and dedication
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-5xl font-heading font-bold text-mono-300 dark:text-mono-700 mb-4">01</div>
              <h3 className="text-2xl font-bold">The Beginning</h3>
              <p className="text-mono-600 dark:text-mono-400">
                MONO started in a small garage in Silicon Valley, with just three people and a shared vision. Our
                founders, Alex, Sarah, and Marcus, wanted to create a company that would bring the latest technology to
                consumers in a way that was accessible and user-friendly.
              </p>
            </motion.div>
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-5xl font-heading font-bold text-mono-300 dark:text-mono-700 mb-4">02</div>
              <h3 className="text-2xl font-bold">Growth & Innovation</h3>
              <p className="text-mono-600 dark:text-mono-400">
                Within two years, we had expanded to a team of 30 and launched our first line of products. Our
                commitment to innovation and quality quickly earned us recognition in the tech industry, and we began to
                build a loyal customer base.
              </p>
            </motion.div>
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-5xl font-heading font-bold text-mono-300 dark:text-mono-700 mb-4">03</div>
              <h3 className="text-2xl font-bold">Today & Beyond</h3>
              <p className="text-mono-600 dark:text-mono-400">
                Today, MONO is a global company with over 200 employees and customers in more than 30 countries. We
                continue to push the boundaries of what's possible, always with our original mission in mind: to bring
                tomorrow's technology to you today.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3 block">
              What We Stand For
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter mb-6">Our Values</h2>
            <p className="text-mono-600 dark:text-mono-400 max-w-2xl mx-auto text-lg">
              These core principles guide everything we do, from product development to customer service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-mono-100 dark:bg-mono-900 p-8 text-center h-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-black/10 dark:bg-white/10 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-black dark:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-mono-600 dark:text-mono-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Meet the Team */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="text-xs uppercase tracking-widest font-medium text-mono-500 dark:text-mono-400 mb-3 block">
              The People Behind MONO
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter mb-6">Meet the Team</h2>
            <p className="text-mono-600 dark:text-mono-400 max-w-2xl mx-auto text-lg">
              Our talented team of innovators, designers, and technology enthusiasts
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="relative h-[400px] overflow-hidden mb-6">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 monochrome"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="text-white">
                      <p className="text-sm mb-2">{member.bio}</p>
                      <div className="flex gap-4 mt-4">
                        <Link href="#" className="text-white hover:text-mono-300 transition-colors">
                          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                          </svg>
                        </Link>
                        <Link href="#" className="text-white hover:text-mono-300 transition-colors">
                          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </Link>
                        <Link href="#" className="text-white hover:text-mono-300 transition-colors">
                          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-black dark:text-white font-medium mb-2">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Join Our Team */}
        <motion.div
          className="bg-black text-white dark:bg-white dark:text-black p-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <motion.h2
                className="text-4xl md:text-5xl font-heading font-bold tracking-tighter mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                Join Our Team
              </motion.h2>
              <motion.p
                className="mb-8 text-white/80 dark:text-black/80 text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              >
                We're always looking for talented individuals to join our team. If you're passionate about technology
                and innovation, we'd love to hear from you.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link
                  href="/careers"
                  className="btn-elegant border-white dark:border-black text-white dark:text-black group"
                >
                  <span className="relative z-10 flex items-center">
                    View Open Positions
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
                      <ChevronRight className="h-4 w-4" />
                    </motion.span>
                  </span>
                </Link>
              </motion.div>
            </div>
            <motion.div
              className="relative h-[400px] overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <Image
                src="/join.png?height=600&width=800"
                alt="Join Our Team"
                fill
                className="object-cover monochrome"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent dark:from-white/40 dark:to-transparent" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
