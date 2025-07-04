"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Heart, Share2, ShoppingCart, Truck, Shield, RotateCcw, Star, ArrowLeft, ArrowRight } from "lucide-react"
import { useStore } from "@/lib/store"
import { getProductById, getRelatedProducts } from "@/lib/products"
import { toast } from "sonner"
import { useTheme } from "next-themes"

export default function ProductDetailPage() {
  const params = useParams()
  const productId = Number.parseInt(params.id as string)
  const product = getProductById(productId)
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const [mainImage, setMainImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")
  const [isInView, setIsInView] = useState(false)

  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const headerScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9])
  const contentOpacity = useTransform(scrollYProgress, [0.2, 0.3], [0, 1])
  const contentY = useTransform(scrollYProgress, [0.2, 0.3], [100, 0])

  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()

  useEffect(() => {
    setIsInView(true)
  }, [])

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="text-3xl font-bold mb-6">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Button asChild className="rounded-none">
            <Link href="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Link>
          </Button>
        </motion.div>
      </div>
    )
  }

  // Initialize selected color with first available color
  if (!selectedColor && product.colors && product.colors.length > 0) {
    setSelectedColor(product.colors[0].name)
  }

  const relatedProducts = getRelatedProducts(product.id, product.category)
  const isWishlisted = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor || undefined)
    toast.success(`Added ${product.name} to cart!`)
  }

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id)
      toast.success("Removed from wishlist")
    } else {
      addToWishlist(product)
      toast.success("Added to wishlist!")
    }
  }

  // Create multiple images for the gallery (using the same image for demo)
  const productImages = Array(4).fill(product.image)

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero header with product image */}
      <motion.div
        className="h-[70vh] relative flex items-center justify-center overflow-hidden"
        style={{ opacity: headerOpacity, scale: headerScale }}
      >
        <div className="absolute inset-0 bg-white dark:bg-black z-0" />

        <motion.div
          className="container relative z-10 flex items-center justify-center h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="relative h-[80%] w-[80%] max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={mainImage}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="h-full w-full"
              >
                <Image
                  src={productImages[mainImage] || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Back to products link */}
        <motion.div
          className="absolute top-8 left-8 z-20"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <Link
            href="/products"
            className="flex items-center text-sm text-mono-600 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </motion.div>
      </motion.div>

      {/* Product details */}
      <motion.div className="container py-16" style={{ opacity: contentOpacity, y: contentY }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="relative aspect-square overflow-hidden border border-mono-200 dark:border-mono-800">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mainImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="h-full w-full"
                >
                  <Image
                    src={productImages[mainImage] || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {productImages.map((image, index) => (
                <motion.button
                  key={index}
                  onClick={() => setMainImage(index)}
                  className={`relative h-24 w-24 flex-shrink-0 overflow-hidden ${
                    mainImage === index
                      ? "border-2 border-black dark:border-white"
                      : "border border-mono-200 dark:border-mono-800"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  custom={index}
                  transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} - Image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div>
              <motion.div
                className="flex items-center gap-2 text-sm text-mono-500 dark:text-mono-400 mb-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link href="/products" className="hover:text-black dark:hover:text-white transition-colors">
                  Products
                </Link>
                <span>/</span>
                <Link
                  href={`/products?category=${product.category}`}
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  {product.category}
                </Link>
              </motion.div>

              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tighter mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              >
                {product.name}
              </motion.h1>

              <motion.div
                className="flex items-center gap-4 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "text-black fill-black dark:text-white dark:fill-white"
                          : "text-gray-300 fill-gray-300 dark:text-gray-600 dark:fill-gray-600"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-mono-500 dark:text-mono-400">({product.reviews} reviews)</span>
                </div>
              </motion.div>

              <motion.p
                className="text-3xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              >
                ${product.price}
              </motion.p>

              <motion.p
                className="text-mono-600 dark:text-mono-400 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                {product.description}
              </motion.p>
            </div>

            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="font-medium mb-4">Color</h3>
                  <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="flex gap-4">
                    {product.colors.map((color) => (
                      <motion.div
                        key={color.name}
                        className="flex flex-col items-center gap-1"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <RadioGroupItem id={`color-${color.name}`} value={color.name} className="sr-only" />
                        <Label htmlFor={`color-${color.name}`} className="cursor-pointer">
                          <div
                            className={`h-10 w-10 rounded-full border-2 transition-all duration-300 ${
                              selectedColor === color.name ? "border-black dark:border-white" : "border-transparent"
                            }`}
                          >
                            <div className="h-full w-full rounded-full" style={{ backgroundColor: color.value }} />
                          </div>
                          <span className="text-xs mt-1 text-center block">{color.name}</span>
                        </Label>
                      </motion.div>
                    ))}
                  </RadioGroup>
                </div>
              )}

              <div>
                <h3 className="font-medium mb-4">Quantity</h3>
                <div className="flex items-center">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="rounded-none h-12 w-12 border-black dark:border-white"
                  >
                    -
                  </Button>
                  <span className="w-16 text-center text-lg">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-none h-12 w-12 border-black dark:border-white"
                  >
                    +
                  </Button>
                </div>
              </div>

              {product.stock !== undefined && (
                <div>
                  <p
                    className={`text-sm ${product.stock > 10 ? "text-green-600 dark:text-green-400" : product.stock > 0 ? "text-amber-600 dark:text-amber-400" : "text-red-600 dark:text-red-400"}`}
                  >
                    {product.stock > 10
                      ? `In Stock (${product.stock} available)`
                      : product.stock > 0
                        ? `Low Stock (Only ${product.stock} left)`
                        : "Out of stock"}
                  </p>
                </div>
              )}
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <Button
                size="lg"
                className="flex-1 gap-2 rounded-none h-14 text-base"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 gap-2 rounded-none h-14 text-base border-black dark:border-white"
                onClick={handleWishlistToggle}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current text-red-500" : ""}`} />
                {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              </Button>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center gap-3 text-sm">
                <Truck className="h-5 w-5 text-mono-500 dark:text-mono-400" />
                <span>Free shipping</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-5 w-5 text-mono-500 dark:text-mono-400" />
                <span>2-year warranty</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw className="h-5 w-5 text-mono-500 dark:text-mono-400" />
                <span>30-day returns</span>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <Button variant="ghost" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Product Information Tabs */}
      <div className="container py-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <Tabs defaultValue="description" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
              <TabsTrigger
                value="description"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black dark:data-[state=active]:border-white"
              >
                Description
              </TabsTrigger>
              {product.features && (
                <TabsTrigger
                  value="features"
                  className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black dark:data-[state=active]:border-white"
                >
                  Features
                </TabsTrigger>
              )}
              {product.specifications && (
                <TabsTrigger
                  value="specifications"
                  className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black dark:data-[state=active]:border-white"
                >
                  Specifications
                </TabsTrigger>
              )}
              <TabsTrigger
                value="reviews"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black dark:data-[state=active]:border-white"
              >
                Reviews
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <TabsContent value="description" className="pt-8">
                  <p className="text-mono-600 dark:text-mono-400 leading-relaxed text-lg max-w-3xl">
                    {product.description || "No description available."}
                  </p>
                </TabsContent>

                {product.features && (
                  <TabsContent value="features" className="pt-8">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {product.features.map((feature, index) => (
                        <motion.li
                          key={index}
                          className="flex items-center gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                        >
                          <div className="h-2 w-2 rounded-full bg-black dark:bg-white" />
                          <span className="text-lg">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </TabsContent>
                )}

                {product.specifications && (
                  <TabsContent value="specifications" className="pt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(product.specifications).map(([key, value], index) => (
                        <motion.div
                          key={key}
                          className="flex justify-between border-b pb-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                        >
                          <span className="font-medium text-lg">{key}</span>
                          <span className="text-mono-600 dark:text-mono-400 text-lg">{value}</span>
                        </motion.div>
                      ))}
                    </div>
                  </TabsContent>
                )}

                <TabsContent value="reviews" className="pt-8">
                  <div className="flex items-center gap-8 mb-8">
                    <div className="text-6xl font-bold">{product.rating}</div>
                    <div>
                      <div className="flex mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-6 w-6 ${
                              i < Math.floor(product.rating)
                                ? "text-black fill-black dark:text-white dark:fill-white"
                                : "text-gray-300 fill-gray-300 dark:text-gray-600 dark:fill-gray-600"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-mono-600 dark:text-mono-400">Based on {product.reviews} reviews</p>
                    </div>
                  </div>

                  <Button className="rounded-none">Write a Review</Button>
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="container py-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tighter">You May Also Like</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full border-black dark:border-white">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-black dark:border-white">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Link href={`/products/${relatedProduct.id}`} className="block group">
                    <div className="relative aspect-square overflow-hidden mb-4">
                      <Image
                        src={relatedProduct.image || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="font-medium group-hover:text-black dark:group-hover:text-white transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <p className="font-bold mt-1">${relatedProduct.price}</p>
                    <div className="flex items-center mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(relatedProduct.rating)
                              ? "text-black fill-black dark:text-white dark:fill-white"
                              : "text-gray-300 fill-gray-300 dark:text-gray-600 dark:fill-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
