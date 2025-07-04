"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  CreditCard,
  ShoppingCartIcon as Paypal,
  Landmark,
  ChevronRight,
  ShieldCheck,
  Lock,
  Truck,
  ArrowLeft,
  Check,
} from "lucide-react"
import { useStore } from "@/lib/store"
import { toast } from "sonner"

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const { cartItems, getCartTotal, getCartItemsCount, clearCart } = useStore()

  const subtotal = getCartTotal()
  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const handlePlaceOrder = () => {
    setIsProcessing(true)

    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false)
      setIsComplete(true)
      toast.success("Order placed successfully!")
      clearCart()
    }, 2000)
  }

  if (cartItems.length === 0 && !isComplete) {
    return (
      <div className="container py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="text-3xl font-bold mb-6">Your cart is empty</h1>
          <p className="text-mono-600 dark:text-mono-400 mb-8">Add some products to proceed to checkout.</p>
          <Button asChild className="rounded-none">
            <Link href="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Link>
          </Button>
        </motion.div>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="container py-20">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-black dark:bg-white text-white dark:text-black mb-8">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-bold mb-6">Order Complete!</h1>
          <p className="text-mono-600 dark:text-mono-400 mb-8 text-lg">
            Thank you for your purchase. Your order has been received and is being processed. You will receive a
            confirmation email shortly.
          </p>
          <div className="bg-mono-100 dark:bg-mono-900 p-8 mb-8 text-left">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Order Number:</span>
                <span className="font-medium">MONO-{Math.floor(Math.random() * 10000)}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-medium">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="font-medium">
                  {paymentMethod === "credit-card"
                    ? "Credit Card"
                    : paymentMethod === "paypal"
                      ? "PayPal"
                      : "Bank Transfer"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="rounded-none">
              <Link href="/products">Continue Shopping</Link>
            </Button>
            <Button variant="outline" asChild className="rounded-none border-black dark:border-white">
              <Link href="/account/orders">View Order History</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="min-h-screen">
      <div className="container py-12">
        <motion.div
          className="flex justify-between items-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tighter">Checkout</h1>
          <Link
            href="/products"
            className="text-mono-600 dark:text-mono-400 hover:text-black dark:hover:text-white transition-colors flex items-center"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <motion.div
            className="w-full lg:w-2/3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="space-y-12">
              {/* Step 1: Shipping Information */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`flex items-center justify-center h-10 w-10 rounded-full text-sm font-medium ${
                      step >= 1
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "bg-mono-200 text-mono-600 dark:bg-mono-800 dark:text-mono-400"
                    }`}
                  >
                    1
                  </div>
                  <h2 className="text-xl font-medium">Shipping Information</h2>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      className="bg-white dark:bg-black border border-mono-200 dark:border-mono-800 p-8 space-y-8"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="first-name">First Name</Label>
                          <Input id="first-name" className="rounded-none border-mono-300 dark:border-mono-700 h-12" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="last-name">Last Name</Label>
                          <Input id="last-name" className="rounded-none border-mono-300 dark:border-mono-700 h-12" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          className="rounded-none border-mono-300 dark:border-mono-700 h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" className="rounded-none border-mono-300 dark:border-mono-700 h-12" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input id="city" className="rounded-none border-mono-300 dark:border-mono-700 h-12" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state">State</Label>
                          <Input id="state" className="rounded-none border-mono-300 dark:border-mono-700 h-12" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="zip">ZIP Code</Label>
                          <Input id="zip" className="rounded-none border-mono-300 dark:border-mono-700 h-12" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          className="rounded-none border-mono-300 dark:border-mono-700 h-12"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <Checkbox id="save-info" />
                        <Label htmlFor="save-info">Save this information for next time</Label>
                      </div>

                      <Button onClick={() => setStep(2)} className="w-full sm:w-auto rounded-none h-12">
                        Continue to Payment
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Step 2: Payment Method */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`flex items-center justify-center h-10 w-10 rounded-full text-sm font-medium ${
                      step >= 2
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "bg-mono-200 text-mono-600 dark:bg-mono-800 dark:text-mono-400"
                    }`}
                  >
                    2
                  </div>
                  <h2 className="text-xl font-medium">Payment Method</h2>
                </div>

                <AnimatePresence mode="wait">
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      className="bg-white dark:bg-black border border-mono-200 dark:border-mono-800 p-8 space-y-8"
                    >
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="space-y-6">
                          <motion.div
                            className={`flex items-center gap-4 p-6 border cursor-pointer ${
                              paymentMethod === "credit-card"
                                ? "border-black dark:border-white bg-mono-50 dark:bg-mono-900"
                                : "border-mono-200 dark:border-mono-800"
                            }`}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <RadioGroupItem value="credit-card" id="credit-card" />
                            <Label htmlFor="credit-card" className="flex items-center gap-3 cursor-pointer">
                              <CreditCard className="h-5 w-5" />
                              Credit / Debit Card
                            </Label>
                          </motion.div>

                          <motion.div
                            className={`flex items-center gap-4 p-6 border cursor-pointer ${
                              paymentMethod === "paypal"
                                ? "border-black dark:border-white bg-mono-50 dark:bg-mono-900"
                                : "border-mono-200 dark:border-mono-800"
                            }`}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <RadioGroupItem value="paypal" id="paypal" />
                            <Label htmlFor="paypal" className="flex items-center gap-3 cursor-pointer">
                              <Paypal className="h-5 w-5" />
                              PayPal
                            </Label>
                          </motion.div>

                          <motion.div
                            className={`flex items-center gap-4 p-6 border cursor-pointer ${
                              paymentMethod === "bank-transfer"
                                ? "border-black dark:border-white bg-mono-50 dark:bg-mono-900"
                                : "border-mono-200 dark:border-mono-800"
                            }`}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                            <Label htmlFor="bank-transfer" className="flex items-center gap-3 cursor-pointer">
                              <Landmark className="h-5 w-5" />
                              Bank Transfer
                            </Label>
                          </motion.div>
                        </div>
                      </RadioGroup>

                      <AnimatePresence>
                        {paymentMethod === "credit-card" && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-6 overflow-hidden"
                          >
                            <div className="space-y-2">
                              <Label htmlFor="card-number">Card Number</Label>
                              <Input
                                id="card-number"
                                placeholder="1234 5678 9012 3456"
                                className="rounded-none border-mono-300 dark:border-mono-700 h-12"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <Label htmlFor="expiry-date">Expiry Date</Label>
                                <Input
                                  id="expiry-date"
                                  placeholder="MM/YY"
                                  className="rounded-none border-mono-300 dark:border-mono-700 h-12"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="cvv">CVV</Label>
                                <Input
                                  id="cvv"
                                  placeholder="123"
                                  className="rounded-none border-mono-300 dark:border-mono-700 h-12"
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="card-name">Name on Card</Label>
                              <Input
                                id="card-name"
                                className="rounded-none border-mono-300 dark:border-mono-700 h-12"
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                          variant="outline"
                          onClick={() => setStep(1)}
                          className="rounded-none border-black dark:border-white h-12"
                        >
                          Back to Shipping
                        </Button>
                        <Button onClick={() => setStep(3)} className="rounded-none h-12">
                          Continue to Review
                          <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Step 3: Review Order */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`flex items-center justify-center h-10 w-10 rounded-full text-sm font-medium ${
                      step >= 3
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "bg-mono-200 text-mono-600 dark:bg-mono-800 dark:text-mono-400"
                    }`}
                  >
                    3
                  </div>
                  <h2 className="text-xl font-medium">Review Order</h2>
                </div>

                <AnimatePresence mode="wait">
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      className="bg-white dark:bg-black border border-mono-200 dark:border-mono-800 p-8 space-y-8"
                    >
                      <div className="space-y-6">
                        <h3 className="font-medium text-lg">Order Summary</h3>

                        <div className="space-y-6">
                          {cartItems.map((item, index) => (
                            <motion.div
                              key={`${item.id}-${item.selectedColor}`}
                              className="flex gap-6"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <div className="relative h-24 w-24 overflow-hidden flex-shrink-0">
                                <Image
                                  src={item.image || "/placeholder.svg"}
                                  alt={item.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>

                              <div className="flex-1">
                                <h4 className="font-medium">{item.name}</h4>
                                <div className="flex justify-between items-start mt-1">
                                  <div>
                                    <p className="text-sm text-mono-600 dark:text-mono-400">Qty: {item.quantity}</p>
                                    {item.selectedColor && (
                                      <p className="text-xs text-mono-600 dark:text-mono-400">
                                        Color: {item.selectedColor}
                                      </p>
                                    )}
                                  </div>
                                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tax</span>
                          <span>${tax.toFixed(2)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                        {subtotal < 100 && (
                          <p className="text-xs text-mono-600 dark:text-mono-400">
                            Add ${(100 - subtotal).toFixed(2)} more for free shipping
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Checkbox id="terms" />
                        <Label htmlFor="terms">
                          I agree to the{" "}
                          <Link href="#" className="text-black dark:text-white underline hover:no-underline">
                            Terms and Conditions
                          </Link>
                        </Label>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                          variant="outline"
                          onClick={() => setStep(2)}
                          className="rounded-none border-black dark:border-white h-12"
                        >
                          Back to Payment
                        </Button>
                        <Button
                          className="rounded-none h-12 bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700"
                          onClick={handlePlaceOrder}
                          disabled={isProcessing}
                        >
                          {isProcessing ? (
                            <span className="flex items-center">
                              <svg
                                className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                              Processing...
                            </span>
                          ) : (
                            <span>Place Order</span>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            className="w-full lg:w-1/3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="bg-mono-100 dark:bg-mono-900 p-8 sticky top-24">
              <h2 className="text-xl font-medium mb-6">Order Summary</h2>

              <div className="space-y-6 mb-6">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.selectedColor}`} className="flex gap-4">
                    <div className="relative h-16 w-16 overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-mono-600 dark:text-mono-400">Qty: {item.quantity}</p>
                      {item.selectedColor && (
                        <p className="text-xs text-mono-600 dark:text-mono-400">Color: {item.selectedColor}</p>
                      )}
                    </div>

                    <div className="font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <Separator className="mb-6" />

              <div className="space-y-3 mb-8">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="h-4 w-4 text-mono-600 dark:text-mono-400" />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Lock className="h-4 w-4 text-mono-600 dark:text-mono-400" />
                  <span>SSL Encrypted Payment</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="h-4 w-4 text-mono-600 dark:text-mono-400" />
                  <span>Free Shipping on Orders Over $100</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
